(() => {
  const deck = document.querySelector('[data-story]');
  if (!deck) return;
  const scenes = [...deck.querySelectorAll('[data-scene]')];
  const steps = [...deck.querySelectorAll('.story-steps button')];
  const play = deck.querySelector('.story-play');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let current = 0, elapsed = 0, started = 0, raf = 0, running = false, ended = false;
  const duration = 6500;
  function show(index, animate) {
    current = index;
    scenes.forEach((scene,i) => {
      scene.classList.remove('story-enter');
      scene.hidden = current !== i;
      steps[i].setAttribute('aria-pressed', String(current === i));
    });
    if (animate && !reduced.matches) scenes[index].classList.add('story-enter');
    progress(index / scenes.length);
  }
  function progress(value) { deck.style.setProperty('--story-progress',value); }
  function label() {
    play.textContent = reduced.matches ? 'Next scene' : running ? 'Pause' : ended ? 'Replay walkthrough' : elapsed ? 'Resume' : 'Play walkthrough';
  }
  function pause() { running = false; cancelAnimationFrame(raf); label(); }
  function tick(now) {
    if (!running) return;
    elapsed = now - started;
    const fraction = Math.min(elapsed/(duration*scenes.length),1);
    const index = Math.min(Math.floor(elapsed/duration),scenes.length-1);
    if (index !== current) show(index,true);
    progress(fraction);
    if (fraction >= 1) {ended = true; pause(); return;}
    raf = requestAnimationFrame(tick);
  }
  steps.forEach((step,i) => step.addEventListener('click',() => {
    elapsed = i*duration; ended = false; pause(); show(i,true);
  }));
  play.addEventListener('click',() => {
    if (reduced.matches) {show((current+1)%scenes.length,false);return;}
    if (running) {pause();return;}
    if (ended) {elapsed=0;ended=false;}
    if (elapsed%duration===0) {
      scenes[current].classList.remove('story-enter');
      void scenes[current].offsetWidth;
      show(Math.floor(elapsed/duration),true);
    }
    started = performance.now()-elapsed; running=true; label();
    raf = requestAnimationFrame(tick);
  });
  reduced.addEventListener?.('change',() => {pause();elapsed=0;ended=false;show(0,false);label();});
  document.addEventListener('visibilitychange',() => {if(document.hidden&&running)pause();});
  show(0,false);label();deck.querySelector('.story-controls').hidden=false;
})();
