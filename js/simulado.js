(function () {
  var Q = QUESTOES, T = TEMAS, L = 'ABCD', CH = 'inv2-simulado';
  var NIV = { 1: ['Aquecimento', '1 a 9'], 2: ['Avançado', '10 a 22'], 3: ['Difícil', '23 a 36'], 4: ['Muito difícil', '37 a 50'] };
  var $ = function (i) { return document.getElementById(i); };
  var S = guarda.ler(CH, null) || { modo: 'treino', fim: false, n: 1, r: {} };
  var tema = new URLSearchParams(location.search).get('tema') || '';
  if (!T[tema]) tema = '';
  function salva() { guarda.gravar(CH, S); }
  function resp(n) { return S.r[n] || (S.r[n] = { esc: null, txt: '', crit: [], feita: false, vista: false }); }
  function lista() { return Q.filter(function (q) { return !tema || q.tema === tema; }); }
  function pontos(q) {
    var r = S.r[q.n]; if (!r) return 0;
    if (q.tipo === 'm') return r.esc === q.certa ? 1 : 0;
    return r.crit.filter(Boolean).length / q.crit.length;
  }
  function aberta(r) { return S.modo === 'treino' ? r.vista : S.fim; }
  function num(x) { return x.toLocaleString('pt-BR', { maximumFractionDigits: 1 }); }

  // filtros
  var sel = $('tema');
  sel.innerHTML = '<option value="">Todos os temas</option>' + Object.keys(T).map(function (k) { return '<option value="' + k + '">' + T[k] + '</option>'; }).join('');
  sel.value = tema;
  sel.addEventListener('change', function () { tema = sel.value; if (lista().indexOf(Q[S.n - 1]) < 0) S.n = lista()[0].n; tudo(); });
  if (tema && Q[S.n - 1].tema !== tema) S.n = lista()[0].n;
  document.querySelectorAll('[name=modo]').forEach(function (i) {
    i.checked = i.value === S.modo;
    i.addEventListener('change', function () { S.modo = i.value; S.fim = false; $('placar').hidden = true; salva(); tudo(); });
  });

  function bicho() {
    var h = '';
    [1, 2, 3, 4].forEach(function (v) {
      h += '<div class="nivel n' + v + '"><div class="nome">' + NIV[v][0] + ' <small>questões ' + NIV[v][1] + '</small></div><div class="segs">';
      Q.forEach(function (q) {
        if (q.nivel !== v) return;
        var r = S.r[q.n], f = r && r.feita, fora = tema && q.tema !== tema;
        h += '<button type="button" class="seg' + (f ? ' feita' : '') + (q.n === S.n ? ' agora' : '') + (fora ? ' fora' : '') + '" data-n="' + q.n + '" aria-label="Questão ' + q.n + (f ? ', respondida' : '') + '"' + (q.n === S.n ? ' aria-current="true"' : '') + '>' + q.n + '</button>';
      });
      h += '</div></div>';
    });
    $('bicho').innerHTML = h;
    var t = Q.filter(function (q) { return S.r[q.n] && S.r[q.n].feita; }).length;
    $('conta').textContent = t === 0 ? 'Nenhuma questão respondida ainda. Cada resposta dá um par de pernas ao segmento.' : t === 50 ? 'Todas as 50 respondidas. O bicho está completo.' : t + ' de 50 respondidas.';
  }

  function questao() {
    var q = Q[S.n - 1], r = resp(q.n), ver = aberta(r), h = '';
    h += '<div class="meta"><b>Questão ' + q.n + '</b><span>' + NIV[q.nivel][0] + ', ' + (q.tipo === 'm' ? 'de marcar' : 'aberta') + '</span><span>' + T[q.tema] + '</span>' + (q.selo ? '<span class="selo">' + q.selo + '</span>' : '') + '</div>';
    h += '<div class="enun" id="enun">' + q.enun + '</div>';
    if (q.img) h += '<figure><button class="zoom" type="button" aria-label="Ampliar a figura"><img src="img/' + q.img + '.svg" alt="Figura da questão ' + q.n + '"></button></figure>';
    if (q.tipo === 'm') {
      h += '<fieldset class="ops" aria-labelledby="enun">' + q.ops.map(function (o, i) {
        var c = '', e = '';
        if (ver && i === q.certa) { c = 'certa'; e = '<em>Certa</em>'; } else if (ver && i === r.esc) { c = 'errada'; e = '<em>Sua resposta</em>'; }
        return '<label class="' + c + '"><input type="radio" name="op" value="' + i + '"' + (r.esc === i ? ' checked' : '') + (ver ? ' disabled' : '') + '><span><b>' + L[i] + ')</b> ' + o + '</span>' + e + '</label>';
      }).join('') + '</fieldset>';
      if (S.modo === 'treino' && !ver) h += '<button type="button" class="botao cheio" id="ver"' + (r.esc === null ? ' disabled' : '') + '>Conferir resposta</button>';
      if (ver) h += '<div class="gab" tabindex="-1" id="gab"><h3>' + (r.esc === q.certa ? 'Você acertou' : r.esc === null ? 'Sem resposta. A certa é ' + L[q.certa] : 'A certa é ' + L[q.certa]) + '</h3><p>' + q.exp + '</p></div>';
    } else {
      h += '<label for="txt"><b>Sua resposta</b></label><textarea id="txt" placeholder="Escreva como escreveria na prova"></textarea>';
      if (S.modo === 'treino' && !ver) h += '<button type="button" class="botao cheio" id="ver">Ver resposta esperada</button>';
      if (ver) h += '<div class="gab" tabindex="-1" id="gab"><h3>Resposta esperada</h3><p>' + q.modelo + '</p><fieldset class="crit"><legend>O que a sua resposta tem? Marque para pontuar.</legend>' + q.crit.map(function (c, i) { return '<label><input type="checkbox" data-c="' + i + '"' + (r.crit[i] ? ' checked' : '') + '><span>' + c + '</span></label>'; }).join('') + '</fieldset></div>';
    }
    if (ver) h += '<p><a href="resumos.html#' + q.tema + '">Rever o resumo: ' + T[q.tema] + '</a></p>';
    var li = lista(), k = li.indexOf(q);
    h += '<div class="passos"><button type="button" class="botao" id="ant"' + (k <= 0 ? ' disabled' : '') + '>Anterior</button><button type="button" class="botao" id="prox"' + (k === li.length - 1 ? ' disabled' : '') + '>Próxima</button><button type="button" class="botao direita" id="fim">' + (S.modo === 'prova' && !S.fim ? 'Finalizar prova' : 'Ver resultado') + '</button></div>';
    $('questao').innerHTML = h;
    var t = $('txt'); if (t) { t.value = r.txt; t.addEventListener('input', function () { r.txt = t.value; var f = !!t.value.trim() || r.vista; if (f !== r.feita) { r.feita = f; bicho(); } salva(); }); }
    document.querySelectorAll('[name=op]').forEach(function (i) { i.addEventListener('change', function () { r.esc = +i.value; if (S.modo === 'prova') r.feita = true; else $('ver').disabled = false; salva(); bicho(); }); });
    document.querySelectorAll('[data-c]').forEach(function (i) { i.addEventListener('change', function () { r.crit[+i.dataset.c] = i.checked; salva(); if (!$('placar').hidden) placar(); }); });
    if ($('ver')) $('ver').addEventListener('click', function () { r.vista = r.feita = true; salva(); bicho(); questao(); $('gab').focus({ preventScroll: true }); $('gab').scrollIntoView({ block: 'nearest' }); });
    $('ant').addEventListener('click', function () { vai(li[k - 1].n); });
    $('prox').addEventListener('click', function () { vai(li[k + 1].n); });
    $('fim').addEventListener('click', function () {
      if (S.modo === 'prova' && !S.fim) {
        var f = li.filter(function (x) { return !(S.r[x.n] && S.r[x.n].feita); }).length;
        if (!confirm((f ? 'Faltam ' + f + ' questões sem resposta. ' : '') + 'Finalizar a prova e abrir o gabarito?')) return;
        S.fim = true; salva(); questao();
      }
      placar(); $('placar').scrollIntoView();
    });
  }
  function vai(n) { S.n = n; salva(); bicho(); questao(); $('questao').scrollIntoView(); }

  function placar() {
    var li = lista(), p = 0, feitas = 0, ab = 0, N = {}, M = {};
    li.forEach(function (q) {
      var x = pontos(q), r = S.r[q.n], f = r && r.feita; p += x;
      if (f) { feitas++; M[q.tema] = M[q.tema] || [0, 0]; M[q.tema][0] += x; M[q.tema][1]++; if (q.tipo === 'a' && !r.crit.some(Boolean)) ab++; }
      N[q.nivel] = N[q.nivel] || [0, 0]; N[q.nivel][0] += x; N[q.nivel][1]++;
    });
    var h = '<h2>Resultado</h2><p class="nota">' + num(p) + ' de ' + li.length + '</p><p>' + feitas + ' de ' + li.length + ' questões respondidas. Cada questão vale 1 ponto. Nas abertas, vale a fração dos itens que você marcou.</p>';
    if (ab) h += '<p class="cuidado"><strong>' + ab + (ab === 1 ? ' questão aberta sem itens marcados.' : ' questões abertas sem itens marcados.') + '</strong> Volte a ' + (ab === 1 ? 'ela' : 'elas') + ', compare com a resposta esperada e marque o que acertou.</p>';
    h += '<table><caption>Por nível</caption><tbody>' + Object.keys(N).map(function (v) { var a = N[v]; return '<tr><th scope="row">' + NIV[v][0] + '</th><td>' + num(a[0]) + ' de ' + a[1] + '</td><td><div class="barra"><i style="width:' + (100 * a[0] / a[1]) + '%"></i></div></td></tr>'; }).join('') + '</tbody></table>';
    var fr = Object.keys(M).filter(function (t) { return M[t][0] / M[t][1] < 0.7; }).sort(function (a, b) { return M[a][0] / M[a][1] - M[b][0] / M[b][1]; });
    if (fr.length) h += '<h3>Reveja primeiro</h3><ul>' + fr.map(function (t) { return '<li><a href="resumos.html#' + t + '">' + T[t] + '</a>: ' + num(M[t][0]) + ' de ' + M[t][1] + ' nas questões respondidas</li>'; }).join('') + '</ul>';
    else if (feitas) h += '<p>Você fez pelo menos 70% em todos os temas que respondeu.</p>';
    $('placar').innerHTML = h; $('placar').hidden = false;
  }
  $('bicho').addEventListener('click', function (e) { var b = e.target.closest('.seg'); if (b) { var n = +b.dataset.n; if (tema && Q[n - 1].tema !== tema) { tema = ''; sel.value = ''; } vai(n); } });
  $('zerar').addEventListener('click', function () { if (confirm('Apagar todas as respostas e recomeçar?')) { S = { modo: S.modo, fim: false, n: 1, r: {} }; tema = ''; sel.value = ''; $('placar').hidden = true; salva(); tudo(); } });
  function tudo() { bicho(); questao(); }
  tudo();
  if (S.fim) placar();
})();
