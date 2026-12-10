(function () {
  var C = window.CONFIG || {};
  var get = function (o, p) { return p.split('.').reduce(function (a, k) { return a ? a[k] : ''; }, o) || ''; };

  // Textos vindos do config.js
  document.querySelectorAll('[data-c]').forEach(function (el) { el.textContent = get(C, el.getAttribute('data-c')); });

  // Menu do celular
  var btn = document.querySelector('.menu-btn'), menu = document.getElementById('menu');
  btn.addEventListener('click', function () {
    var aberto = menu.classList.toggle('aberto');
    btn.setAttribute('aria-expanded', aberto);
  });
  menu.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { menu.classList.remove('aberto'); btn.setAttribute('aria-expanded', false); }); });

  // Galeria
  var gal = document.getElementById('galeria-lista');
  (C.obras || []).forEach(function (o) {
    var f = document.createElement('figure');
    var img = document.createElement('img'); img.src = o.arquivo; img.alt = o.titulo + ' – ' + o.material;
    var cap = document.createElement('figcaption');
    var t = document.createElement('b'); t.textContent = o.titulo;
    var m = document.createElement('span'); m.textContent = o.material;
    cap.appendChild(t); cap.appendChild(m); f.appendChild(img); f.appendChild(cap); gal.appendChild(f);
  });

  // Formulário
  var bf = document.getElementById('btn-form');
  if (C.linkFormulario) {
    bf.href = C.linkFormulario;
    document.querySelectorAll('a[href="#doar"]').forEach(function (a) { a.href = '#doar'; });
    var url = C.linkFormulario.split('?')[0];
    if (/docs\.google\.com\/forms/.test(url)) {
      document.getElementById('form-iframe').src = url + '?embedded=true';
      document.getElementById('form-box').hidden = false;
    }
  } else {
    bf.addEventListener('click', function (e) { e.preventDefault(); document.getElementById('aviso-form').hidden = false; });
  }

  // Mapa e contatos
  var pc = C.pontoColeta || {};
  if (pc.mapaEmbed) {
    var mapa = document.getElementById('mapa'); mapa.innerHTML = '';
    var fr = document.createElement('iframe'); fr.src = pc.mapaEmbed; fr.title = 'Mapa do ponto de coleta'; fr.loading = 'lazy'; fr.referrerPolicy = 'no-referrer-when-downgrade';
    mapa.appendChild(fr);
  }
  var ct = C.contato || {}, box = document.getElementById('contatos');
  var add = function (href, txt) { var a = document.createElement('a'); a.href = href; a.textContent = txt; a.className = 'btn btn-sm btn-claro'; a.target = '_blank'; a.rel = 'noopener'; box.appendChild(a); };
  [].concat(ct.whatsapp || []).forEach(function (w) {
    var d = String(w).replace(/\D/g, ''); if (!d) return;
    var loc = d.replace(/^55/, ''), vis = '(' + loc.slice(0, 2) + ') ' + loc.slice(2, -4) + '-' + loc.slice(-4);
    add('https://wa.me/' + d + '?text=' + encodeURIComponent('Olá! Vim pelo site do projeto Lixo Eletrônico vira Arte.'), 'WhatsApp ' + vis);
  });
  if (ct.instagram) add(ct.instagram, 'Instagram');
  if (ct.email) add('mailto:' + ct.email, 'E-mail');

  // Painel: lê a aba "Site" publicada como CSV (linhas: chave,valor)
  function mostrar(d) {
    var n = function (v) { v = parseFloat(String(v).replace(',', '.')); return isNaN(v) ? 0 : v; };
    var fmt = function (v) { return n(v).toLocaleString('pt-BR', { maximumFractionDigits: 1 }); };
    document.getElementById('n-doacoes').textContent = fmt(d.doacoes);
    document.getElementById('n-itens').textContent = fmt(d.itens);
    document.getElementById('n-kg').textContent = fmt(d.kg);
    document.getElementById('n-pessoas').textContent = fmt(d.pessoas);
    var mk = n(d.metaKg) || 100, mp = n(d.metaPessoas) || 50;
    document.getElementById('m-kg').style.width = Math.min(100, n(d.kg) / mk * 100) + '%';
    document.getElementById('m-p').style.width = Math.min(100, n(d.pessoas) / mp * 100) + '%';
    document.getElementById('m-kg-txt').textContent = fmt(d.kg) + ' de ' + fmt(mk) + ' kg';
    document.getElementById('m-p-txt').textContent = fmt(d.pessoas) + ' de ' + fmt(mp) + ' pessoas';
  }
  mostrar(C.painelExemplo || {});
  if (C.linkPainelCSV) {
    fetch(C.linkPainelCSV, { cache: 'no-store' }).then(function (r) { return r.text(); }).then(function (txt) {
      var d = {};
      txt.split(/\r?\n/).forEach(function (l) {
        var m = l.match(/^"?([^",]+)"?,"?([^"]*)"?/); if (m) d[m[1].trim()] = m[2].trim();
      });
      mostrar(d);
      var f = document.getElementById('painel-fonte');
      f.textContent = 'Números atualizados automaticamente pela planilha do projeto' + (d.atualizado ? ' (' + d.atualizado + ').' : '.');
    }).catch(function () { document.getElementById('painel-fonte').textContent = 'Não foi possível carregar a planilha agora.'; });
  } else {
    document.getElementById('painel-fonte').textContent = 'Os números aparecem aqui quando a planilha for ligada ao site.';
  }
})();
