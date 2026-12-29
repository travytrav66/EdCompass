// Comparison page only (brand-options.html). The homepage doesn't load this.
(function () {
  var group = document.getElementById('brands');
  var opts = Array.prototype.slice.call(group.querySelectorAll('[data-opt]'));
  var bar = document.getElementById('picker-opts');

  var choose = function (letter, move) {
    opts.forEach(function (el) { el.hidden = el.dataset.opt !== letter; });
    Array.prototype.forEach.call(bar.children, function (b) { b.setAttribute('aria-pressed', String(b.dataset.for === letter)); });
    if (move) group.scrollIntoView({ block: 'center' });
  };

  opts.forEach(function (el) {
    var b = document.createElement('button');
    var letter = document.createElement('b');
    letter.textContent = el.dataset.opt.toUpperCase();
    b.type = 'button';
    b.dataset.for = el.dataset.opt;
    b.append(letter, el.dataset.name);
    b.addEventListener('click', function () {
      history.replaceState(null, '', '#' + el.dataset.opt);
      choose(el.dataset.opt, true);
    });
    bar.append(b);
  });

  var asked = location.hash.slice(1).toLowerCase();
  choose(/^[abcd]$/.test(asked) ? asked : 'a', false);
  // Open on the section being compared
  window.addEventListener('load', function () { group.scrollIntoView({ block: 'center', behavior: 'instant' }); });
})();
