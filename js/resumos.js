(function () {
  var links = {}, menu = document.querySelector('.temas');
  document.querySelectorAll('.temas a').forEach(function (a) {
    links[a.getAttribute('href').slice(1)] = a;
    a.addEventListener('click', function () { if (innerWidth <= 900) menu.open = false; });
  });
  if (innerWidth <= 900) menu.open = false;
  addEventListener('resize', function () { if (innerWidth > 900) menu.open = true; });
  var secs = [].slice.call(document.querySelectorAll('.topico'));
  function marca() {
    var atual = secs[0];
    secs.forEach(function (s) { if (s.getBoundingClientRect().top < 160) atual = s; });
    for (var k in links) { links[k].classList.toggle('aqui', k === atual.id); if (k === atual.id) links[k].setAttribute('aria-current', 'true'); else links[k].removeAttribute('aria-current'); }
  }
  addEventListener('scroll', marca, { passive: true }); marca();
  var feitos = guarda.ler('inv2-estudados', {});
  document.querySelectorAll('[data-estudado]').forEach(function (c) {
    var t = c.dataset.estudado;
    function pinta() { links[t].textContent = links[t].dataset.nome + (c.checked ? ' ✓' : ''); }
    c.checked = !!feitos[t]; pinta();
    c.addEventListener('change', function () { feitos[t] = c.checked; guarda.gravar('inv2-estudados', feitos); pinta(); });
  });
  addEventListener('beforeprint', function () { document.querySelectorAll('details').forEach(function (d) { d.open = true; }); });
})();
