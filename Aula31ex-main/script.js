const containerProdutos = document.getElementById('lista-produtos');
const contadorProdutos = document.getElementById('contador-produtos');

const produtos = [
  {
    selo: '4K 120FPS',
    imagem: './imagens/Xbox series X.jpg',
    alt: 'Imagem do Xbox Series X',
    nome: 'Xbox Series X 1TB - Preto',
    descricao: 'O Xbox Series X 1TB é um console de última geração que oferece gráficos incríveis em 4K, carregamento ultrarrápido e desempenho poderoso. Ideal para quem busca uma experiência de jogo imersiva, fluida e de alta qualidade.',
    preco: 'R$ 7.019,55'
  },
  {
    selo: 'Edição Slim',
    imagem: './imagens/ps5.webp',
    alt: 'Imagem do PlayStation 5',
    nome: 'PlayStation 5 Edição Slim Disk 1TB Branco',
    descricao: 'PlayStation 5 Slim de 1TB na cor branca, com design compacto, gráficos incríveis e carregamento rápido. Compatível com jogos físicos e digitais para uma experiência imersiva.',
    preco: 'R$ 5.664,00'
  },
  {
    selo: 'Híbrido',
    imagem: './imagens/Nintendo switch.webp',
    alt: 'Imagem do Nintendo Switch 2',
    nome: 'Nintendo Switch 2',
    descricao: 'O Nintendo Switch 2 é um console moderno e versátil, com gráficos aprimorados e tela maior. Permite jogar na TV ou no modo portátil, oferecendo diversão em qualquer lugar.',
    preco: 'R$ 3.990,02'
  }
];


contadorProdutos.textContent = `${produtos.length} consoles em destaque`;

produtos.forEach((item) => {
  containerProdutos.insertAdjacentHTML('beforeend', `
        <div class="col-12 col-md-6 col-lg-4">
            <article class="card cartao-produto h-100">
                <div>
                    <div class="caixa-imagem-produto">
                        <span class="selo-produto">${item.selo}</span>
                        <img src="${item.imagem}" alt="${item.alt}">
                    </div>
                    <div class="info-produto">
                        <h3>${item.nome}</h3>
                        <p class="descricao-produto">${item.descricao}</p>
                    </div>
                </div>
                <div class="rodape-produto">
                    <div class="bloco-preco">
                        <span class="texto-preco">À vista</span>
                        <span class="valor-preco">${item.preco}</span>
                    </div>
                    <button type="button" class="btn botao-principal">Compre agora!</button>
                </div>
            </article>
        </div>
    `);
});