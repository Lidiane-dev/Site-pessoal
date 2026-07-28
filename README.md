# Site pessoal — Lidiane Silva

Site pessoal estático em **HTML**, **CSS** e **JavaScript** puro.
Sem build, sem dependências, sem framework.

## Estrutura

```
├── index.html     estrutura semântica (pt-BR)
├── styles.css     design, animações, responsividade
├── script.js      cursor glow, reveal on scroll, menu mobile, contadores, parallax
└── README.md
```

## Como rodar localmente

```bash
python3 -m http.server 8000
```

Abra http://localhost:8000 no navegador.

## Como publicar no GitHub Pages

1. Crie um repositório novo em https://github.com/new (ex.: `lidiane-me`).
   - Visibilidade: **public** (obrigatório para GitHub Pages gratuito).
2. Adicione o remote com seu usuário:
   ```
   git remote add origin https://github.com/SEU-USUARIO/lidiane-me.git
   ```
3. Faça o primeiro commit e push:
   ```
   git add .
   git commit -m "feat: site pessoal da Lidiane Silva"
   git push -u origin main
   ```
4. Em GitHub → **Settings → Pages**:
   - **Source**: `Deploy from a branch`
   - **Branch**: `main`
   - **Folder**: `/ (root)`
5. Em poucos minutos o site estará disponível em
   `https://SEU-USUARIO.github.io/lidiane-me/`.

## Personalizar

- Texto das seções: edite direto em `index.html`.
- Cores e tipografia: variáveis CSS no topo de `styles.css`
  (`--accent`, `--gradient-warm`, `--gradient-text`, `--serif`, `--sans`).
- Projetos placeholder (`Flora Studio`, `Pulso App`, etc.) em
  `index.html` → `<section id="projects">`.

## Licença

Conteúdo pessoal — uso apenas para o site da autora.
