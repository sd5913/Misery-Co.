#!/usr/bin/env python3
"""Reproduce the original, sample-free Misery & Co. sound effects.

AI-assisted procedural synthesis, directed for this game. No third-party audio
samples or recordings are used. This script and the audio it generates are
dedicated to the public domain under CC0 1.0 Universal:
https://creativecommons.org/publicdomain/zero/1.0/

Usage: python3 make_sound_effects.py --output-dir /tmp/misery-sfx-build
Outputs: UI.wav (90 ms) and bottle.wav (6 seconds), mono 44.1 kHz/16-bit PCM.
The latter is a quiet, circular water texture with sparse synthetic bubbles;
it is not a field recording or a pure electronic tone.
"""

import argparse
from array import array
import math
from pathlib import Path
import random
import sys
import wave


SAMPLE_RATE = 44_100
SEED = 59_132_026
TAU = 2.0 * math.pi


def circular_lowpass(samples, cutoff_hz):
    """A one-pole lowpass with its periodic initial state solved explicitly."""
    a = 1.0 - math.exp(-TAU * cutoff_hz / SAMPLE_RATE)
    b = 1.0 - a
    state = 0.0
    for sample in samples:
        state = a * sample + b * state
    # After a complete cycle y_end = b**N * y_initial + state.
    state /= 1.0 - b ** len(samples)
    result = []
    for sample in samples:
        state = a * sample + b * state
        result.append(state)
    return result


def limit_peak(samples, target):
    peak = max(abs(value) for value in samples) or 1.0
    factor = target / peak
    return [value * factor for value in samples]


def make_click():
    """A soft, damped wooden tap: inharmonic modes plus a noisy brush."""
    rng = random.Random(SEED)
    count = round(0.090 * SAMPLE_RATE)
    filtered = 0.0
    result = []
    modes = ((327.0, 1.0, 0.020), (593.0, 0.48, 0.015),
             (1_047.0, 0.20, 0.011), (1_699.0, 0.08, 0.008))
    for i in range(count):
        t = i / SAMPLE_RATE
        filtered += 0.17 * (rng.uniform(-1.0, 1.0) - filtered)
        attack = min(1.0, t / 0.0028)
        attack = math.sin(attack * math.pi / 2.0) ** 2
        tail = min(1.0, (count - 1 - i) / (0.012 * SAMPLE_RATE))
        tail = math.sin(max(0.0, tail) * math.pi / 2.0) ** 2
        resonances = sum(weight * math.sin(TAU * frequency * t)
                         * math.exp(-t / decay)
                         for frequency, weight, decay in modes)
        brush = 1.35 * filtered * math.exp(-t / 0.010)
        result.append((resonances + brush) * attack * tail)
    return limit_peak(result, 0.48)


def make_stir():
    """Circular filtered water noise and nine small, nonuniform bubbles."""
    rng = random.Random(SEED + 1)
    duration = 6.0
    count = round(duration * SAMPLE_RATE)
    white = [rng.uniform(-1.0, 1.0) for _ in range(count)]
    soft = circular_lowpass(white, 630.0)
    body = circular_lowpass(white, 115.0)
    result = []
    for i in range(count):
        phase = TAU * i / count
        # Integer cycle counts keep the slowly changing texture periodic.
        movement = 0.79 + 0.13 * math.sin(2.0 * phase + 0.6)
        movement += 0.08 * math.sin(5.0 * phase + 1.4)
        result.append((soft[i] - 0.56 * body[i]) * movement * 0.32)

    for bubble in range(9):
        # Include one event across the boundary; add it with wrapped indices.
        start = (count - round(0.035 * SAMPLE_RATE)) if bubble == 0 else rng.randrange(count)
        seconds = rng.uniform(0.070, 0.125)
        length = round(seconds * SAMPLE_RATE)
        frequency = rng.uniform(195.0, 420.0)
        drift = rng.uniform(-0.50, -0.22)
        amplitude = rng.uniform(0.020, 0.045)
        previous_noise = 0.0
        for j in range(length):
            t = j / SAMPLE_RATE
            u = j / max(1, length - 1)
            attack = math.sin(min(1.0, t / 0.008) * math.pi / 2.0) ** 2
            envelope = attack * math.exp(-5.0 * u) * (1.0 - u) ** 2
            phase = TAU * frequency * (t + 0.5 * drift * t * u)
            previous_noise += 0.23 * (rng.uniform(-1.0, 1.0) - previous_noise)
            resonance = math.sin(phase) + 0.18 * math.sin(1.79 * phase + 0.3)
            result[(start + j) % count] += amplitude * envelope * (resonance + previous_noise)

    # Remove DC while retaining the periodic, non-fading loop texture.
    mean = sum(result) / len(result)
    result = [sample - mean for sample in result]
    result = limit_peak(result, 0.34)

    # Locate a gentle join, so a loop starts away from a water-bubble attack.
    # Rotate only; no start/end fade that would create recurring silence.
    boundary = min(range(2, count - 2),
                   key=lambda i: abs(result[i] - result[i - 1])
                   + 0.25 * abs(result[i + 1] - result[i])
                   + 0.10 * abs(result[i]))
    return result[boundary:] + result[:boundary]


def write_pcm(path, samples):
    pcm = array('h', (round(max(-0.999, min(0.999, x)) * 32_767)
                      for x in samples))
    if sys.byteorder != 'little':
        pcm.byteswap()
    with wave.open(str(path), 'wb') as audio:
        audio.setnchannels(1)
        audio.setsampwidth(2)
        audio.setframerate(SAMPLE_RATE)
        audio.writeframes(pcm.tobytes())
    rms = math.sqrt(sum(x * x for x in samples) / len(samples))
    peak = max(abs(x) for x in samples)
    print(f'{path.name}: {len(samples) / SAMPLE_RATE:.3f}s, '
          f'{SAMPLE_RATE}Hz mono PCM16, peak={peak:.5f}, rms={rms:.5f}, '
          f'wrap_delta={abs(samples[0] - samples[-1]):.8f}')


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    parser.add_argument('--output-dir', type=Path, required=True,
                        help='Directory for generated UI.wav and bottle.wav')
    args = parser.parse_args()
    args.output_dir.mkdir(parents=True, exist_ok=True)
    write_pcm(args.output_dir / 'UI.wav', make_click())
    write_pcm(args.output_dir / 'bottle.wav', make_stir())


if __name__ == '__main__':
    main()
