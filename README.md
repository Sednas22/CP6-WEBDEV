# CP6-WEBDEV
<p>Checkpoint desenvolvido para a disciplina de <b>Web Development</b> da FIAP 2026. Projeto apresentado ao curso de Engenharia de Software. Desenvolvido por Cainã Sandes Batista, RM: 568571.</p><hr>

<h3>Descrição do projeto:</h3>
<p>
Uma aplicação React que consome uma API pública para listar livros sobre desenvolvimento Front-end. A aplicação conta com duas páginas: uma de <b>Pesquisa</b>, onde é possível filtrar livros pelo título em tempo real, e uma de <b>Últimos Lançamentos</b>, que exibe os 5 livros mais recentes do acervo com destaque visual.
</p>

<h3>Estrutura do projeto:</h3>
<p>
<ul>
  <li>cp6-webdev (folder)</li>
  <ul>
    <b><li>index.html</b> – Arquivo de entrada da aplicação. Define o ponto de montagem do React (<code>div#root</code>) e importa o <code>main.jsx</code>;</li>
    <b><li>package.json</b> – Configuração do projeto com as dependências (React, React Router DOM) e scripts de desenvolvimento e build via Vite;</li>
    <li>README.md.</li>
    <li>src</li>
    <ul>
      <li>components</li>
      <ul>
        <b><li>Navbar.jsx</b> – Barra de navegação superior com links para as duas páginas da aplicação. Usa <code>NavLink</code> do React Router para destacar a rota ativa;</li>
        <b><li>BookCard.jsx</b> – Card reutilizável que exibe capa, título e resumo de um livro. Aceita a prop <code>destaque</code> para aplicar o estilo de lançamento.</li>
      </ul>
      <li>hooks</li>
      <ul>
        <b><li>useLivros.js</b> – Custom hook que gerencia o fetch da API, controlando os estados de carregamento, erro e dados dos livros.</li>
      </ul>
      <li>pages</li>
      <ul>
        <b><li>Pesquisa.jsx</b> – Página principal com hero section, barra de busca funcional e grid de cards com todos os livros do acervo;</li>
        <b><li>Lancamentos.jsx</b> – Página que exibe os 5 livros mais recentes com badge "Novo Lançamento" e destaque visual.</li>
      </ul>
      <li>services</li>
      <ul>
        <b><li>booksApi.js</b> – Função responsável pelo fetch da API pública de livros, com tratamento de erros.</li>
      </ul>
      <li>styles</li>
      <ul>
        <li>Arquivos <code>.module.css</code> por componente/página para estilização escopada, além do <code>index.css</code> global com os design tokens da aplicação.</li>
      </ul>
      <b><li>App.jsx</b> – Define as rotas da aplicação usando React Router DOM;</b>
      <b><li>main.jsx</b> – Entry point que monta a aplicação no DOM dentro do <code>StrictMode</code>.</b>
    </ul>
  </ul>
</ul>
</p>

<h3>Objetivo:</h3>
<p>
Desenvolver uma aplicação React que consome uma API pública para listar livros de Front-end, com páginas separadas para <b>Pesquisa</b> e <b>Últimos Lançamentos</b>, aplicando roteamento com React Router, componentização, tratamento de estados de carregamento e erro, e responsividade.
</p>

<h3>Desenvolvimento:</h3>
<p>
A aplicação foi desenvolvida seguindo os requisitos do Checkpoint de Web Development, utilizando React, Vite e React Router DOM, com foco em boas práticas de organização de código e desenvolvimento front-end moderno.
Foram aplicados:
</p>

<ul>
  <li><b>React + Vite</b></li>
  <ul>
    <li><code>App.jsx</code> – Estruturação das rotas com <code>BrowserRouter</code>, <code>Routes</code> e <code>Route</code>;</li>
    <li>Componentes funcionais em toda a aplicação, com uso de <code>useState</code>, <code>useEffect</code> e <code>useLocation</code>;</li>
    <li>Imports modulares de estilos e componentes, seguindo estrutura de pastas organizada por responsabilidade.</li>
  </ul>

  <li><b>Consumo de API</b></li>
  <ul>
    <li><code>booksApi.js</code> – Fetch do endpoint público com tratamento de erros via <code>try/catch</code>;</li>
    <li><code>useLivros.js</code> – Custom hook que encapsula a lógica de busca, expondo <code>livros</code>, <code>carregando</code> e <code>erro</code> para os componentes;</li>
    <li>Exibição de spinner de carregamento e mensagem amigável em caso de falha na requisição.</li>
  </ul>

  <li><b>Componentes Reutilizáveis</b></li>
  <ul>
    <li><code>BookCard</code> – Card polimórfico com comportamento padrão e modo destaque ativado via prop <code>destaque</code>, exibindo badge de "Novo Lançamento";</li>
    <li><code>Navbar</code> – Navegação reutilizada em todas as páginas com indicação visual da rota ativa.</li>
  </ul>

  <li><b>Estilização</b></li>
  <ul>
    <li>CSS Modules (<code>.module.css</code>) para estilos escopados por componente, evitando conflitos;</li>
    <li>Design tokens centralizados no <code>index.css</code> via variáveis CSS;</li>
    <li>Layout responsivo com grid adaptável e animações de hover e entrada nos cards.</li>
  </ul>
</ul>

<h3>Como executar:</h3>
<p>
É necessário ter o <a href="https://nodejs.org/">Node.js</a> instalado (versão 18 ou superior).
</p>

```bash
# Clone o repositório
git clone https://github.com/Sednas22/CP6-WEBDEV

# Entre na pasta do projeto
cd CP6-WEBDEV

# Instale as dependências
npm install

# Inicie o servidor de desenvolvimento
npm run dev
```

<p>Acesse no navegador: <b>http://localhost:porta</b></p>

<h3>Publicação:</h3>
<p>
🔗 Link repositório: https://github.com/Sednas22/CP6-WEBDEV <br>
🔗 Link deploy: https://cp6-webdev-silk.vercel.app
</p>
