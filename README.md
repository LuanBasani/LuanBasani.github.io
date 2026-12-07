# Portfólio · Enzo Luan Basani

Site pessoal bilíngue (português e inglês) com apresentação, projetos, formação e contato.

🔗 **Online:** https://luanbasani.github.io/

## Páginas

| Página | Arquivo | Conteúdo |
|---|---|---|
| Início | `index.html` | Apresentação, números do GitHub e projetos recentes |
| Sobre | `sobre.html` | Perfil, tecnologias e formação |
| Projetos | `projetos.html` | Todos os projetos, com filtro por categoria |
| Contato | `contato.html` | E-mail e redes |

## Tecnologias

HTML, CSS e JavaScript puros, sem dependências nem etapa de build. Fontes Inter e JetBrains Mono (Google Fonts).

- Troca PT/EN com dicionário em `script.js`, lembrando a escolha em `localStorage`
- Menu e rodapé compartilhados, injetados por `script.js`
- Número de repositórios e linguagens buscados na API pública do GitHub
- Layout responsivo e respeito a `prefers-reduced-motion`

## Como rodar localmente

```bash
git clone https://github.com/LuanBasani/LuanBasani.github.io.git
cd LuanBasani.github.io
python -m http.server 8000
```

Depois abra http://localhost:8000.

## Como editar

- **Projetos:** edite o array `projects` em `script.js`.
- **Textos:** edite os objetos `i18n.pt` e `i18n.en` em `script.js`.
- **Cores:** variáveis no início de `style.css`.

## Publicação

Hospedado no GitHub Pages a partir da branch `main`. Cada `git push` atualiza o site em cerca de 1 a 2 minutos.
