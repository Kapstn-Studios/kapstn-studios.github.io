// The gameplay clip on each app page: plays while it is on screen, and stops for people who ask for less motion or data.
(function () {
  var v = document.querySelector('.clip video');
  if (!v) return;
  var net = navigator.connection || {};
  var calm = matchMedia('(prefers-reduced-motion:reduce)').matches || net.saveData;
  var on = !calm, seen = false;
  var b = document.createElement('button');
  b.type = 'button'; b.className = 'motion';
  v.parentNode.appendChild(b);
  function sync() {
    b.textContent = on ? 'Pause clip' : 'Play clip';
    if (on && seen) {
      if (!v.src) v.src = v.dataset.src;
      var p = v.play();
      if (p) p.catch(function () {});
    } else v.pause();
  }
  b.addEventListener('click', function () { on = !on; sync(); });
  new IntersectionObserver(function (e) { seen = e[e.length - 1].isIntersecting; sync(); }, { threshold: .2 }).observe(v);
  sync();
})();
