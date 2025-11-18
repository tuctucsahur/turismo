// Script principal para mapa, favoritos, avaliações e imagens
(() => {
  const defaultCenter = [-14.235004, -51.92528];
  const map = L.map('map').setView(defaultCenter, 4);
  L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 19,
    attribution: '&copy; OpenStreetMap'
  }).addTo(map);

  const elems = {
    cardsTurismo: document.getElementById('cards-turismo'),
    cardsComidinhas: document.getElementById('cards-comidinhas'),
    cardsRestaurantes: document.getElementById('cards-restaurantes'),
    campoPesquisa: document.getElementById('campoPesquisa'),
    btnBuscar: document.getElementById('btnBuscar'),
    btnReset: document.getElementById('btnReset'),
    btnMinhaPos: document.getElementById('btnMinhaPos'),
    btnGerarRoteiro: document.getElementById('btnGerarRoteiro'),
    listaRoteiro: document.getElementById('listaRoteiro')
  };

  // exemplo de dados com imagens públicas
const pontos = [
  // --- TURISMO ---
  { id: 'p1', nome: 'Cristo Redentor', lat: -22.9519, lng: -43.2105, categoria: 'turismo',
    descricao: 'Ícone do Rio de Janeiro e uma das sete maravilhas do mundo moderno.',
    imagens: ['https://rederiohoteis.com/wp-content/uploads/2017/09/2017-10-29-cristo-redentor-conheca-a-historia-dessa-maravilha-do-mundo-moderno2-768x401.jpg.webp'], avaliacao: 4.9 },

  { id: 'p2', nome: 'Praia de Copacabana', lat: -22.9711, lng: -43.1822, categoria: 'turismo',
    descricao: 'Famosa praia carioca com calçadão em ondas pretas e brancas.',
    imagens: ['https://copacabanariohotel.com.br/wp-content/uploads/2024/02/imagem-da-praia-de-copacabana-1024x577.png'], avaliacao: 4.7 },

  { id: 'p3', nome: 'Cataratas do Iguaçu', lat: -25.6953, lng: -54.4367, categoria: 'turismo',
    descricao: 'Conjunto impressionante de quedas d’água na fronteira entre Brasil e Argentina.',
    imagens: ['https://viagem.cnnbrasil.com.br/wp-content/uploads/sites/5/2021/05/cataratas.jpg?w=1200&h=900&crop=0'], avaliacao: 4.9 },

  { id: 'p4', nome: 'Pelourinho', lat: -12.9718, lng: -38.5108, categoria: 'turismo',
    descricao: 'Centro histórico de Salvador, com casarões coloridos e muita música.',
    imagens: ['https://dynamic-media.tacdn.com/media/photo-o/2f/0e/b5/94/caption.jpg?w=700&h=500&s=1'], avaliacao: 4.6 },

  { id: 'p5', nome: 'Lençóis Maranhenses', lat: -2.4859, lng: -43.1216, categoria: 'turismo',
    descricao: 'Paisagem única com dunas e lagoas cristalinas no Maranhão.',
    imagens: ['https://www.vamostrilhar.com.br//wp-content/uploads/2023/03/Sobre-os-Lencois-Maranhenses-Circuito-Lagoa-Bonita-Lencois-Maranhenses-Vamos-Trilhar.webp'], avaliacao: 4.8 },

  { id: 'p21', nome: 'Porto de Galinhas', lat: -8.5079, lng: -35.0003, categoria: 'turismo',
    descricao: 'Praias de águas claras e piscinas naturais no litoral de Pernambuco.',
    imagens: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/01/09/cf/1a/maragogi.jpg?w=1200&h=-1&s=1'],
    avaliacao: 4.8 },

  { id: 'p22', nome: 'Ouro Preto', lat: -20.3855, lng: -43.5036, categoria: 'turismo',
    descricao: 'Cidade histórica de Minas Gerais com igrejas barrocas e ladeiras de pedra.',
    imagens: ['https://soubh.uai.com.br/wp-content/uploads/2025/04/ouro-preto-conheca-a-cidade-historica-mais-famosa-de-minas-gerais-860x573.jpg'],
    avaliacao: 4.7 },

  { id: 'p23', nome: 'Chapada Diamantina', lat: -12.5124, lng: -41.3925, categoria: 'turismo',
    descricao: 'Parque nacional na Bahia com cachoeiras e trilhas incríveis.',
    imagens: ['https://www.melhoresdestinos.com.br/wp-content/uploads/2019/10/chapada-diamantina-capa2019-02.jpg'],
    avaliacao: 4.8 },


   { id: 'p24', nome: 'Gramado', lat: -29.3796, lng: -50.8740, categoria: 'turismo',
    descricao: 'Charmosa cidade da Serra Gaúcha, conhecida pelo Natal Luz e clima europeu.',
    imagens: ['https://bonitour.com.br/wp-content/uploads/2023/11/Natal-Luz.webp'],
    avaliacao: 4.8 },

  // --- COMIDINHAS ---
  { id: 'p6', nome: 'Feijoada Tradicional', lat: -23.5505, lng: -46.6333, categoria: 'comidinhas',
    descricao: 'Prato típico brasileiro servido em diversos restaurantes paulistanos.',
    imagens: ['https://i.panelinha.com.br/i1/64-bk-9097-39-panelinha-12-02-200635.webp'], avaliacao: 4.8 },

  { id: 'p7', nome: 'Acarajé da Dinha', lat: -13.0102, lng: -38.5327, categoria: 'comidinhas',
    descricao: 'Um dos acarajés mais famosos de Salvador, no bairro do Rio Vermelho.',
    imagens: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/1c/f6/ed/1e/tabuleiro-da-dinha.jpg?w=900&h=500&s=1'], avaliacao: 4.9 },

  { id: 'p8', nome: 'Pastel da Feira da Liberdade', lat: -23.5563, lng: -46.6357, categoria: 'comidinhas',
    descricao: 'Pastéis crocantes e suco de garapa na tradicional feira japonesa de São Paulo.',
    imagens: ['https://conteudo.imguol.com.br/c/entretenimento/ac/2023/07/07/pastel-de-feira-1688754557375_v2_1170x540.jpg'], avaliacao: 4.5 },

  { id: 'p9', nome: 'Pão de Queijo Mineiro', lat: -19.9173, lng: -43.9346, categoria: 'comidinhas',
    descricao: 'Clássico lanche mineiro, servido quente em cafeterias e padarias de Belo Horizonte.',
    imagens: ['https://receitadaboa.com.br/wp-content/uploads/2024/07/Imagem-ilustrativa-de-pao-de-queijo-1.webp'], avaliacao: 4.9 },

  { id: 'p10', nome: 'Tapioca de Olinda', lat: -8.0089, lng: -34.8553, categoria: 'comidinhas',
    descricao: 'Tapiocas doces e salgadas nas ladeiras de Olinda, com vista para o mar.',
    imagens: ['https://www.terra.com.br/culinaria/infograficos/comidas-tradicionais/img/comidas-tradicionais-08.jpg'], avaliacao: 4.7 },

  
  // --- RESTAURANTES ---
  { id: 'p11', nome: 'Restaurante D.O.M.', lat: -23.5631, lng: -46.6689, categoria: 'restaurantes',
    descricao: 'Alta gastronomia brasileira comandada pelo chef Alex Atala.',
    imagens: ['https://s2-g1.glbimg.com/74N_EXWKvF2l7tX3jPTrF_u7Wqg=/0x0:1700x1065/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_59edd422c0c84a879bd37670ae4f538a/internal_photos/bs/2017/0/N/pd15PoS1aP2lQrJOLWUg/atala-cred.-rubens-kato.jpg'], avaliacao: 4.9 },

  { id: 'p12', nome: 'Maní', lat: -23.5687, lng: -46.6873, categoria: 'restaurantes',
    descricao: 'Restaurante da chef Helena Rizzo, premiado por reinterpretar pratos brasileiros.',
    imagens: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/6d/31/7f/photo0jpg.jpg?w=900&h=500&s=1'], avaliacao: 4.8 },

  { id: 'p13', nome: 'Olympe', lat: -22.9583, lng: -43.2227, categoria: 'restaurantes',
    descricao: 'Culinária franco-brasileira refinada, fundada pelo chef Claude Troisgros no Rio.',
    imagens: ['https://aloalobahia.com/images/p/restauranteolymperiodejaneiro_menuexecutivo_alo_alo_bahia.jpg'], avaliacao: 4.7 },

  { id: 'p14', nome: 'Coco Bambu', lat: -15.7942, lng: -47.8822, categoria: 'restaurantes',
    descricao: 'Rede famosa por pratos com frutos do mar e ambiente aconchegante em Brasília.',
    imagens: ['https://cocobambu.com.br/web/image/1959-19237048/COCO%20BAMBU%20NORTE%20SHOPPING%20RJ_7.webp'], avaliacao: 4.6 },

  { id: 'p15', nome: 'Mocotó', lat: -23.4647, lng: -46.6008, categoria: 'restaurantes',
    descricao: 'Cozinha sertaneja contemporânea no bairro da Vila Medeiros, São Paulo.',
    imagens: ['https://dynamic-media-cdn.tripadvisor.com/media/photo-o/0c/25/2b/95/photo3jpg.jpg?w=900&h=500&s=1'], avaliacao: 4.9 },

    // novas adições
{ id: 'p16', nome: 'Circuito Lagoa Bonita', lat: -29.48791, lng: -53.021637, categoria: 'turismo',
  descricao: ' neste passeio você vai passar por diversas lagoas paradisíacas — Lagoa do Clone, onde foram gravadas cenas da famosa novela; e Lagoa Bonita, com suas dunas incríveis e uma água cristalina muito convidativa.', 
  imagens: [
    'https://www.vamostrilhar.com.br//wp-content/uploads/2023/03/Vista-das-lagoas-com-por-do-sol-Circuito-Lagoa-Bonita-Lencois-Maranhenses-Vamos-Trilhar.webp'
  ], avaliacao: 4.8 },

{ id: 'p17', nome: 'Fernando de Noronha', lat: -3.8550, lng: -32.4233, categoria: 'turismo',
  descricao: ' arquipélago no Atlântico, formado por 21 ilhas e ilhotas, com foco em ecoturismo, praias paradisíacas, rica vida marinha e paisagens deslumbrantes.', 
  imagens: [
    'https://encrypted-tbn0.gstatic.com/licensed-image?q=tbn:ANd9GcTjNd6dGTPXFGUVeryVKOe04vf3hDgBknwiIKT_g9gWS6pIr8gYJCYJ3AasmevLdGEESPSJrXQJAXgHEXE5FPbAycE&s=19'
  ], avaliacao: 4.9 },

{ id: 'p18', nome: 'Praia de Ipanema', lat: -22.9837, lng: -43.2046, categoria: 'turismo',
  descricao: 'Praia famosa do Rio de Janeiro, cenário de samba, pôr-do-sol e “Garota de Ipanema”.',
  imagens: [
    'https://novabrasilfm.com.br/app/uploads/2024/04/naom_65f987076c86f-1.jpeg'
  ], avaliacao: 4.7 },

{ id: 'p19', nome: 'Arroz Carreteiro', lat: -30.0346, lng: -51.2177, categoria: 'comidinhas',
  descricao: 'Um dos mais tradicionais do Rio Grande do Sul, uma  mistura de arroz e charque  – semelhante à carne seca .',
  imagens: [
    'https://www.receitasnestle.com.br/sites/default/files/srh_recipes/f4322f4b99edd0f839d72ddf8908df79.jpg'
  ], avaliacao: 4.9 },

{ id: 'p20', nome: 'Baião de Dois', lat: -8.5000, lng: -37.8000, categoria: 'comidinhas',
  descricao: 'Esse é um clássico. Muito consumido em vários estados do Nordeste, o baião de dois sempre aparece nas refeições do dia a dia. É uma mistura saborosíssima de arroz com feijão-verde que ganha novos ingredientes de acordo com a região, mas a base é sempre a mesma.',
  imagens: [
    'https://s2-receitas.glbimg.com/j9VHALGI-kNeqxc2N-cWI64ZkAs=/0x0:1920x1080/984x0/smart/filters:strip_icc()/i.s3.glbimg.com/v1/AUTH_1f540e0b94d8437dbbc39d567a1dee68/internal_photos/bs/2023/e/u/sLrrMpTeCPVyFpzu2nYw/baiao-de-dois.jpg'
  ], avaliacao: 4.8 },




];


  // variáveis auxiliares
  let userPos = null;
  let userMarker = null;
  let markers = {};

  function distanciaKm(lat1, lon1, lat2, lon2) {
    const R = 6371;
    const dLat = (lat2 - lat1) * Math.PI / 180;
    const dLon = (lon2 - lon1) * Math.PI / 180;
    const a = Math.sin(dLat/2)**2 +
              Math.cos(lat1*Math.PI/180)*Math.cos(lat2*Math.PI/180)*
              Math.sin(dLon/2)**2;
    return R * 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  }

  function obterFavoritos() {
    return JSON.parse(localStorage.getItem('favoritos') || '[]');
  }

  function salvarFavoritos(favs) {
    localStorage.setItem('favoritos', JSON.stringify(favs));
  }

  // cria popup html
  function criarPopupHTML(item) {
    const dist = userPos ? `<p>Distância: ${distanciaKm(userPos.lat, userPos.lng, item.lat, item.lng).toFixed(1)} km</p>` : '';
    const img = item.imagens?.[0] ? `<img src="${item.imagens[0]}" alt="${item.nome}" style="max-width:150px;border-radius:6px;margin-bottom:6px;">` : '';
    return `<div style="min-width:180px">
      <strong>${item.nome}</strong>
      ${img}
      <p>${item.descricao || ''}</p>
      <p>Avaliação: ${item.avaliacao?.toFixed(1) ?? '—'} ★</p>
      ${dist}
      <button data-id="${item.id}" class="remover-fav">Remover favorito</button>
      <button data-id="${item.id}" class="ir-para">Encontrar</button>
    </div>`;
  }

  function adicionarMarker(item) {
    if (markers[item.id]) return;
    const m = L.marker([item.lat, item.lng], { title: item.nome }).addTo(map);
    m.bindPopup(criarPopupHTML(item));
    m.on('popupopen', () => {
      const container = m.getPopup().getElement();
      const btnRem = container?.querySelector('.remover-fav');
      const btnIr = container?.querySelector('.ir-para');
      if (btnRem) btnRem.onclick = () => { toggleFavorito(item.id, false); m.closePopup(); };
      if (btnIr) btnIr.onclick = () => { map.setView([item.lat, item.lng], 13, { animate: true }); m.openPopup(); };
    });
    markers[item.id] = m;
  }

  function removerMarker(id) {
    if (!markers[id]) return;
    map.removeLayer(markers[id]);
    delete markers[id];
  }

  function toggleFavorito(id, add = null) {
    const favs = obterFavoritos();
    const has = favs.includes(id);
    const shouldAdd = add === null ? !has : add;
    if (shouldAdd && !has) favs.push(id);
    if (!shouldAdd && has) favs.splice(favs.indexOf(id), 1);
    salvarFavoritos(favs);
    atualizarUI();
  }

  function renderStars(v) {
    v = Math.round(v);
    return Array.from({length: 5}, (_, i) => `<span class="star" data-value="${i+1}">${i+1 <= v ? '★' : '☆'}</span>`).join('');
  }

  function criarCard(item) {
    const div = document.createElement('div');
    div.className = 'card';
    div.innerHTML = `
      <h3>${item.nome}</h3>
      ${item.imagens?.[0] ? `<a href="${item.imagens[0]}" target="_blank"><img src="${item.imagens[0]}"></a>` : ''}
      <p>${item.descricao}</p>
      <div class="meta">
        <div class="avaliacao" data-id="${item.id}">${renderStars(item.avaliacao || 0)}</div>
        <button class="fav-btn" data-id="${item.id}">♡ Favoritar</button>
        <button class="ir-btn" data-id="${item.id}">Encontrar no mapa</button>
      </div>`;
    return div;
  }

  function popularCards(lista) {
    elems.cardsTurismo.innerHTML = '';
    elems.cardsComidinhas.innerHTML = '';
    elems.cardsRestaurantes.innerHTML = '';
    lista.forEach(item => {
      const card = criarCard(item);
      if (item.categoria === 'turismo') elems.cardsTurismo.appendChild(card);
      if (item.categoria === 'comidinhas') elems.cardsComidinhas.appendChild(card);
      if (item.categoria === 'restaurantes') elems.cardsRestaurantes.appendChild(card);
    });
  }

  function atualizarUI() {
    const favs = obterFavoritos();

    document.querySelectorAll('.fav-btn').forEach(btn => {
      const id = btn.dataset.id;
      const fav = favs.includes(id);
      btn.textContent = fav ? '♥ Favorito' : '♡ Favoritar';
      btn.onclick = () => toggleFavorito(id, !fav);
    });

    document.querySelectorAll('.avaliacao').forEach(el => {
      const id = el.dataset.id;
      const item = pontos.find(p => p.id === id);
      el.innerHTML = renderStars(item.avaliacao || 0);
      el.querySelectorAll('.star').forEach(star => {
        star.onclick = () => {
          const v = Number(star.dataset.value);
          item.avaliacao = v;
          const ratings = JSON.parse(localStorage.getItem('ratings') || '{}');
          ratings[id] = v;
          localStorage.setItem('ratings', JSON.stringify(ratings));
          atualizarUI();
          if (markers[id]) markers[id].setPopupContent(criarPopupHTML(item));
        };
      });
    });

    Object.keys(markers).forEach(removerMarker);
    favs.forEach(id => {
      const item = pontos.find(p => p.id === id);
      if (item) adicionarMarker(item);
    });
  }

  function attachCardActions() {
    document.querySelectorAll('.ir-btn').forEach(btn => {
      btn.onclick = () => {
        const id = btn.dataset.id;
        const item = pontos.find(p => p.id === id);
        if (!item) return;
        map.setView([item.lat, item.lng], 13);
        if (markers[id]) markers[id].openPopup();
        else {
          const tmp = L.marker([item.lat, item.lng]).addTo(map);
          tmp.bindPopup(criarPopupHTML(item)).openPopup();
          setTimeout(() => map.removeLayer(tmp), 5000);
        }
      };
    });
  }

  function buscar(q) {
    q = (q || '').toLowerCase().trim();
    const filtered = pontos.filter(p =>
      p.nome.toLowerCase().includes(q) ||
      (p.descricao || '').toLowerCase().includes(q) ||
      p.categoria.toLowerCase().includes(q)
    );
    popularCards(filtered);
    atualizarUI();
    attachCardActions();
  }

  function usarMinhaPosicao() {
    if (!navigator.geolocation) { alert('Geolocalização não suportada'); return; }
    navigator.geolocation.getCurrentPosition(pos => {
      userPos = { lat: pos.coords.latitude, lng: pos.coords.longitude };
      if (userMarker) map.removeLayer(userMarker);
      userMarker = L.circleMarker([userPos.lat, userPos.lng], { radius: 8, color: '#007bff' })
        .addTo(map).bindPopup('Você está aqui');
      map.setView([userPos.lat, userPos.lng], 10);
      Object.keys(markers).forEach(id => {
        const item = pontos.find(p => p.id === id);
        if (item) markers[id].setPopupContent(criarPopupHTML(item));
      });
    }, () => alert('Não foi possível obter localização.'));
  }

  function gerarRoteiro() {
    const favs = obterFavoritos().map(id => pontos.find(p => p.id === id)).filter(Boolean);
    if (!favs.length) {
      elems.listaRoteiro.innerHTML = '<li>Nenhum favorito para gerar roteiro.</li>';
      return;
    }

    let ordem = [];
    let origem = userPos ? { ...userPos } : null;
    let rest = [...favs];
    if (!origem) ordem.push(rest.shift());

    while (rest.length) {
      let base = origem || ordem[ordem.length - 1];
      let [bestIdx, bestDist] = [0, Infinity];
      rest.forEach((r, i) => {
        const d = distanciaKm(base.lat, base.lng, r.lat, r.lng);
        if (d < bestDist) [bestIdx, bestDist] = [i, d];
      });
      ordem.push(rest.splice(bestIdx, 1)[0]);
      origem = null;
    }

    elems.listaRoteiro.innerHTML = '';
    let prev = userPos ? { ...userPos } : null;
    ordem.forEach(p => {
      const d = prev ? distanciaKm(prev.lat, prev.lng, p.lat, p.lng) : 0;
      const tempoH = d / 60;
      const li = document.createElement('li');
      li.innerHTML = `<strong>${p.nome}</strong> — ${d.toFixed(1)} km — ${Math.round(tempoH*60)} min`;
      li.onclick = () => {
        map.setView([p.lat, p.lng], 13);
        if (markers[p.id]) markers[p.id].openPopup();
      };
      elems.listaRoteiro.appendChild(li);
      prev = { lat: p.lat, lng: p.lng };
    });
  }

  // Inicialização
  (function init() {
    const ratings = JSON.parse(localStorage.getItem('ratings') || '{}');
    pontos.forEach(p => { if (ratings[p.id]) p.avaliacao = ratings[p.id]; });
    popularCards(pontos);
    atualizarUI();
    attachCardActions();

    elems.btnBuscar.onclick = () => buscar(elems.campoPesquisa.value);
    elems.btnReset.onclick = () => { elems.campoPesquisa.value = ''; popularCards(pontos); atualizarUI(); attachCardActions(); };
    elems.btnMinhaPos.onclick = usarMinhaPosicao;
    elems.btnGerarRoteiro.onclick = gerarRoteiro;
    elems.campoPesquisa.addEventListener('keyup', e => { if (e.key === 'Enter') buscar(e.target.value); });

    const favs = obterFavoritos();
    favs.forEach(id => {
      const item = pontos.find(p => p.id === id);
      if (item) adicionarMarker(item);
    });
  })();
})();
