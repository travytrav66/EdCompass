// Brand switcher (option C): one field open at a time. Points and clicks on desktop, an accordion on phones.
(function () {
  var root = document.querySelector('.brand-tabs');
  if (!root) return;
  var buttons = Array.prototype.slice.call(root.querySelectorAll('button'));
  var timer;
  var open = function (button) {
    buttons.forEach(function (b) {
      var on = b === button;
      b.setAttribute('aria-expanded', String(on));
      document.getElementById(b.getAttribute('aria-controls')).classList.toggle('is-open', on);
    });
  };
  buttons.forEach(function (b) {
    b.addEventListener('click', function () { open(b); });
    // A short pause first, so crossing a name on the way to the brands doesn't switch fields
    b.addEventListener('pointerenter', function (e) {
      if (e.pointerType !== 'mouse' || !window.matchMedia('(min-width: 64em)').matches) return;
      timer = setTimeout(function () { open(b); }, 140);
    });
    b.addEventListener('pointerleave', function () { clearTimeout(timer); });
  });
  open(buttons[0]);
})();
