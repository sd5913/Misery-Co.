/* First-day workbench hints follow recipe progress, including drag and keyboard input. */
(() => {
  const delay = 6000;
  const cabinet = '.cabinet-link';
  const workbench = '.pantry-intro [data-action="craft"]';
  const putBack = '[data-action="putBack"]';
  const clearBatch = '[data-action="clear"]';
  let previous = null;
  let dueAt = 0;
  let glowing = null;

  function highlight(element) {
    if (element === glowing) return;
    if (glowing) glowing.classList.remove('next-step-glow');
    glowing = element;
    if (glowing) glowing.classList.add('next-step-glow');
  }

  function step() {
    const batch = s.batch;
    const wanted = recipes[game.customer().want].items;
    const inKettle = new Set(batch.items.map(item => item.id));
    const available = new Set([...inKettle, ...s.tray.map(item => item.id)]);
    const needed = id => wanted.includes(id) && !inKettle.has(id);
    const chosen = s.tray.find(item => item.uid === selected && needed(item.id));
    const progress = {
      scene, order: s.customer, collected: wanted.filter(id => available.has(id)).length,
      added: wanted.filter(id => inKettle.has(id)).length, chosen: chosen?.id,
      heat: batch.heat, stir: batch.stir, volume: batch.volume, finished
    };
    let target;
    if (scene === 'pantry') {
      const missing = wanted.filter(id => !available.has(id));
      const stocked = missing.find(id => s.stock[id] > 0);
      if (!missing.length) target = workbench;
      else if (s.tray.length >= 8) {
        const extra = s.tray.find(item => item.form === 'raw' && (!needed(item.id) ||
          s.tray.some(other => other.id === item.id && other.uid !== item.uid)));
        if (extra) target = selected === extra.uid ? putBack : `#pantryTray [data-uid="${extra.uid}"]`;
        else target = workbench;
      } else target = stocked ? `#shelf [data-take="${stocked}"]` : '.pantry-intro [data-action="gather"]';
    } else if (finished) target = '#benchHint';
    else if (batch.volume >= 1) target = '#cork';
    else if (batch.stir >= 1) target = '#pourButton';
    else if (batch.heat >= 1) target = '#stir';
    else if (batch.items.length > inKettle.size || batch.items.some(item => !wanted.includes(item.id))) target = clearBatch;
    else if (wanted.every(id => inKettle.has(id))) target = '#heatButton';
    else if (chosen) target = '[data-action="add"]';
    else {
      const item = s.tray.find(item => needed(item.id));
      target = item ? `#tray [data-uid="${item.uid}"]` : cabinet;
    }
    return { ...progress, target };
  }

  function update() {
    if (s.day !== 1 || dayEnded || (scene !== 'craft' && scene !== 'pantry') || document.hidden) {
      previous = null;
      highlight(null);
      return;
    }
    const now = performance.now();
    const next = step();
    const enteredCorrectScene = previous && previous.scene !== scene &&
      ((scene === 'pantry' && previous.target === cabinet) || (scene === 'craft' && previous.target === workbench));
    if (!previous || previous.order !== next.order || enteredCorrectScene ||
        next.collected > previous.collected || next.added > previous.added ||
        (next.chosen && next.chosen !== previous.chosen && scene === 'craft') ||
        next.heat > previous.heat || next.stir > previous.stir || next.volume > previous.volume ||
        (next.finished && next.finished !== previous.finished) ||
        (previous.target === clearBatch && next.target !== clearBatch && !s.batch.items.length) ||
        (next.target === putBack && previous.target !== putBack) ||
        (previous.target === putBack && next.target !== putBack && s.tray.length < 8)) {
      dueAt = now + delay;
    }
    previous = next;

    if (now < dueAt || heating || activeHold || document.querySelector('#modal').open ||
        !document.querySelector('#gardenOverlay').hidden) {
      highlight(null);
      return;
    }
    const element = document.querySelector(next.target);
    highlight(element && !element.disabled && element.getClientRects().length ? element : null);
  }

  // Game handlers run first. Irrelevant clicks leave the deadline untouched.
  for (const event of ['click', 'pointerdown', 'pointerup', 'keydown', 'keyup', 'visibilitychange']) {
    document.addEventListener(event, update);
  }
  update();
  setInterval(update, 100);
})();
