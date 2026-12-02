# Herbário Medicinal

Portal botânico educativo, estático e responsivo, preparado para hospedagem gratuita no GitHub Pages.

## O que já funciona

- Página inicial com identidade visual botânica.
- Catálogo com seis entradas e busca por nome/conteúdo.
- Filtro por grupo botânico ou seção regulatória.
- Cinco fichas botânicas educativas completas, com taxonomia, origem, tradição, evidências e alertas.
- Seção regulatória de Cannabis limitada a informação legal e sanitária; não inclui identificação botânica, imagem, orientação de uso, cultivo ou acesso a produtos.
- Galeria ampliável com créditos fotográficos.
- Menu mobile, animações leves, indicador de leitura e respeito a `prefers-reduced-motion`.
- SEO básico, estrutura semântica e navegação por teclado.

## Tecnologias

HTML5, CSS3 e JavaScript puro. Não há dependências, compilação ou servidor obrigatório. Essa escolha facilita a edição pelo navegador do celular e a publicação no GitHub Pages.

## Testar

1. Extraia o ZIP.
2. Abra `index.html` no navegador para uma visualização local. Algumas funções e imagens externas exigem conexão com a internet.
3. Para publicar, envie `index.html`, `styles.css`, `app.js` e `README.md` para a raiz de um repositório GitHub.

## Publicar com GitHub Pages pelo navegador

1. Entre no GitHub e abra seu repositório.
2. Selecione **Add file → Upload files**.
3. Envie os quatro arquivos para a raiz do repositório e confirme em **Commit changes**.
4. Abra **Settings → Pages**.
5. Em **Build and deployment**, escolha **Deploy from a branch**.
6. Selecione `main` e `/ (root)` e salve.
7. Aguarde a publicação indicada na própria tela do GitHub Pages. O endereço será mostrado ali.

## Como editar o conteúdo

- Textos das plantas e referências: arrays `plants` e `references` no começo de `app.js`.
- Cores, tipografia e espaçamentos: variáveis no início de `styles.css`.
- Estrutura e metadados: `index.html`.

Para adicionar uma espécie, crie um novo objeto em `plants`, atribua um `id` único, acrescente referências em `references` e mantenha os créditos da imagem/licença. O catálogo, o detalhe e a busca são gerados a partir desses dados.

## Créditos e licenças das fotografias

As fotografias das cinco fichas ilustradas são de Wikimedia Commons. Confira a licença e as condições específicas em cada página original antes de redistribuir ou modificar:

- Erva-doce — Euryops, [Foeniculum vulgare.jpg](https://commons.wikimedia.org/wiki/File:Foeniculum_vulgare.jpg), CC BY-SA 3.0 / GFDL.
- Mastruz — Mark Marathon, [Dysphania ambrosioides habit.jpg](https://commons.wikimedia.org/wiki/File:Dysphania_ambrosioides_habit.jpg), CC BY-SA 4.0.
- Capim-santo — Nativeplants garden, [Cymbopogon citratus.jpg](https://commons.wikimedia.org/wiki/File:Cymbopogon_citratus.jpg), CC BY-SA 4.0.
- Louro — Wo st 01, [2010-08-01 Laurus nobilis.jpg](https://commons.wikimedia.org/wiki/File:2010-08-01_Laurus_nobilis.jpg), CC BY-SA 3.0 DE.
- Alecrim — Assianir, [Rosmarinus officinalis 0943.jpg](https://commons.wikimedia.org/wiki/File:Rosmarinus_officinalis_0943.jpg), CC BY-SA 4.0.

As imagens são carregadas de fontes externas; por isso, sua disponibilidade depende desses serviços e de conexão com a internet.

## Limites editoriais importantes

- Conteúdo de caráter educativo, não consulta médica.
- Não há dosagens, receitas, instruções de consumo ou recomendações de automedicação.
- Nomes populares podem designar espécies diferentes; use a taxonomia como referência e não identifique plantas apenas por fotografia.
- A seção regulatória de Cannabis é intencionalmente restrita a informações sanitárias gerais e fontes oficiais.
- As informações regulatórias foram conferidas em 2 de dezembro de 2026 e precisam ser revistas antes de futuras republicações.
