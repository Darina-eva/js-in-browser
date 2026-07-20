(() => {
  let playing = true,
    activeHole = 1,
    timer = null,
    dead = 0,
    lost = 0;

  const getHole = index => document.getElementById(`hole${index}`),
    deadCounter = document.getElementById('dead'),
    lostCounter = document.getElementById('lost'),
    deactivateHole = index => getHole(index).className = 'hole',
    activateHole = index => getHole(index).className = 'hole hole_has-mole',
    render = () => {
      deadCounter.textContent = dead;
      lostCounter.textContent = lost;
    },
    reset = () => {
      dead = 0;
      lost = 0;
      render();
    },
    finish = message => {
      playing = false;
      clearTimeout(timer);
      alert(message);
      reset();
      playing = true;
      next();
    },
    hit = hole => {
      if (!playing) {
        return;
      }
      if (hole.classList.contains('hole_has-mole')) {
        dead += 1;
      } else {
        lost += 1;
      }
      render();
      if (dead === 10) {
        finish('Вы победили!');
      } else if (lost === 5) {
        finish('Вы проиграли!');
      }
    },
    next = () => timer = setTimeout(() => {
      if (!playing) {
        return;
      }
      deactivateHole(activeHole);
      activeHole = Math.floor(1 + Math.random() * 9);
      activateHole(activeHole);
      next();
    }, 500);

  for (let index = 1; index <= 9; index += 1) {
    getHole(index).onclick = event => hit(event.currentTarget);
  }

  next();
})();
