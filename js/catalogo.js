const lista = document.getElementById('lista-catalogo');
const popup = document.getElementById('popup');

// Gera os cards (ajuste os nomes conforme o seu data.js)
lista.innerHTML = acervo.map(item => `
  <article class="item">
    <div class="item-imagem">
      <img src="${item.imagem}" alt="${item.titulo}">
    </div>
    <div class="item-corpo">
      <h3>${item.titulo}</h3>
      <p>${item.descricao}</p>
    </div>
  </article>
`).join('');

// Abre o pop-up ao clicar no card
lista.addEventListener('click', (e) => {
  const card = e.target.closest('.item');
  if (!card) return;

  document.getElementById('popup-img').src = card.querySelector('img').src;
  document.getElementById('popup-titulo').textContent = card.querySelector('h3').textContent;
  document.getElementById('popup-descricao').textContent = card.querySelector('p').textContent;

  popup.showModal();
});

popup.querySelector('.popup-fechar').addEventListener('click', () => popup.close());

popup.addEventListener('click', (e) => {
  if (e.target === popup) popup.close();
});