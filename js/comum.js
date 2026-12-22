// Memória do navegador (falha em silêncio se estiver bloqueada)
var guarda = {
  ler: function (k, p) { try { return JSON.parse(localStorage.getItem(k)) || p; } catch (e) { return p; } },
  gravar: function (k, v) { try { localStorage.setItem(k, JSON.stringify(v)); } catch (e) {} }
};
// Ampliar figuras
(function () {
  var d = document.createElement('dialog');
  d.className = 'lupa';
  d.innerHTML = '<form method="dialog"><button class="botao">Fechar</button></form><div><img alt=""></div>';
  document.body.appendChild(d);
  document.addEventListener('click', function (e) {
    var z = e.target.closest && e.target.closest('.zoom');
    if (z && d.showModal) {
      var o = z.querySelector('img'), i = d.querySelector('img');
      i.src = o.src; i.alt = o.alt; d.setAttribute('aria-label', o.alt); d.showModal();
    } else if (e.target === d) d.close();
  });
})();
