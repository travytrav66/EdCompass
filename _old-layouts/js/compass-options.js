// Comparison page only (compass-options.html). The homepage doesn't load this.
(function () {
  var section = document.querySelector('.doors');
  var buttons = document.querySelectorAll('[data-pick]');
  var pick = function (letter) {
    section.dataset.compass = letter;
    buttons.forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.pick === letter)); });
  };
  buttons.forEach(function (b) {
    b.addEventListener('click', function () {
      history.replaceState(null, '', '#' + b.dataset.pick);
      pick(b.dataset.pick);
      section.scrollIntoView({ block: 'center' });
    });
  });
  var asked = location.hash.slice(1);
  pick(/^[abcd]$/.test(asked) ? asked : 'a');
  window.addEventListener('load', function () { section.scrollIntoView({ block: 'center', behavior: 'instant' }); });
})();
