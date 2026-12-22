# Site pessoal — Emanoel Luiz

Meu site pessoal: quem sou, o que faço, meus projetos e minha trajetória
como desenvolvedor web. Feito à mão com HTML, CSS e JavaScript puro,
sem frameworks, e publicado no GitHub Pages.

## Estrutura

```
site/
├── index.html        → a página (textos e projetos)
├── css/styles.css    → o visual (tema escuro e claro)
└── js/app.js         → tema claro/escuro e animações
```

## Como publicar no GitHub Pages

1. Crie um repositório público chamado **`EmanoelLuiz01.github.io`**
   (com esse nome, o endereço do site fica `https://emanoelluiz01.github.io`).
2. Envie todos os arquivos desta pasta para o repositório
   (incluindo as pastas `css` e `js`).
3. No repositório, vá em **Settings → Pages** e, em *Build and deployment*,
   escolha **Deploy from a branch**, branch `main`, pasta `/ (root)`. Salve.
4. Aguarde 1–2 minutos e acesse `https://emanoelluiz01.github.io`.

Se preferir outro nome de repositório (ex.: `portfolio`), o endereço fica
`https://emanoelluiz01.github.io/portfolio/`.

## Como atualizar

- **Textos e projetos:** edite direto no `index.html`.
- **Foto:** vem automaticamente do avatar do GitHub; para trocar, mude o
  endereço da imagem no `index.html`.
- **Cores:** ficam no começo do `css/styles.css`, nas variáveis `--verde` etc.
