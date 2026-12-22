(function () {
  var dados = {
    crustaceo: ['Crustáceo', 'Dois pares de antenas e apêndices que podem ter dois ramos. No lagostim, a carapaça une cabeça e tórax em um cefalotórax.'],
    hexapode: ['Hexápode', 'Três tagmas e seis pernas, todas no tórax. As asas também saem dali, do segundo e do terceiro segmentos.'],
    miriapode: ['Miriápode', 'Só dois tagmas. O tronco é uma fila de segmentos parecidos, cada um com suas pernas.'],
    quelicerado: ['Quelicerado', 'Sem antenas e sem cabeça separada. Quelíceras, pedipalpos e pernas ficam todos no prossomo.']
  };
  var bs = document.querySelectorAll('.escolha button'), img = document.getElementById('corpo-img');
  bs.forEach(function (b) {
    b.addEventListener('click', function () {
      bs.forEach(function (x) { x.setAttribute('aria-pressed', x === b); });
      var d = dados[b.dataset.corpo];
      img.src = 'img/' + b.dataset.corpo + '.svg'; img.alt = d[0] + ' visto de cima, com os tagmas indicados';
      document.getElementById('corpo-nome').textContent = d[0];
      document.getElementById('corpo-texto').textContent = d[1];
    });
  });
  var r = guarda.ler('inv2-simulado', null), n = r && r.r ? Object.keys(r.r).filter(function (k) { return r.r[k].feita; }).length : 0;
  if (n) document.getElementById('ir-simulado').textContent = 'Continuar o simulado (' + n + ' de 50)';
})();
