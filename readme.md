# 📄 Swiss Design Resume — Currículo Online Minimalista

Currículo online de página única com design inspirado no Swiss Design (tipografia rigorosa, espaços em branco, paleta neutra). Construído com HTML5 semântico, CSS3 puro e JavaScript Vanilla — sem dependências externas.

---

## 📂 Estrutura de Pastas

```
resume/
├── index.html          ← Página principal (estrutura semântica)
├── css/
│   ├── styles.css      ← Todos os estilos: layout, tema, responsividade
│   └── print.css       ← Otimização para impressão A4 / exportação PDF
├── js/
│   └── main.js         ← Animações, barras de skill e botão imprimir
└── README.md           ← Este arquivo
```

---

## 🎨 Design System

| Token              | Valor         | Descrição                    |
|--------------------|---------------|------------------------------|
| `--color-bg`       | `#F5F4F0`     | Fundo geral (creme suave)    |
| `--color-surface`  | `#FFFFFF`     | Superfície do card           |
| `--color-text`     | `#1A1A1A`     | Texto principal              |
| `--color-muted`    | `#6B6B6B`     | Texto secundário             |
| `--color-accent`   | `#C0392B`     | Destaque (vermelho suíço)    |
| `--font-display`   | Playfair Display | Títulos                   |
| `--font-body`      | IBM Plex Sans | Corpo de texto               |
| `--font-mono`      | IBM Plex Mono | Datas, tags, porcentagens    |

---

## 🛠 Como Personalizar

### 1. Dados pessoais
Abra `index.html` e edite diretamente as seções:
- **Header**: nome, cargo, e-mail, telefone, cidade, LinkedIn, site
- **Perfil**: parágrafo de apresentação
- **Experiência**: cargos, empresas, datas e descrições
- **Skills**: barras (altere `aria-valuenow`) e badges
- **Educação / Idiomas**: instituições e níveis

### 2. Foto de perfil
- **No navegador**: clique no ícone 👤 no canto do header para fazer upload
- **No código**: adicione o atributo `src` diretamente na tag `<img id="profilePhoto">` e remova o `style="display:none"`

### 3. Cor de destaque
Em `css/styles.css`, altere:
```css
:root {
  --color-accent:    #C0392B;  /* substitua por qualquer cor hex */
  --color-accent-dk: #96241A;  /* versão escura para hover */
}
```

### 4. Barras de skill
Altere o valor de `aria-valuenow` e o `data-level` (0 a 1) de cada `.skill-bar-fill`:
```html
<div class="skill-bar-fill" data-level="0.85"
     aria-valuenow="85" aria-valuemin="0" aria-valuemax="100"></div>
```

---

## 🖨 Imprimir / Salvar PDF

Clique no botão **"Imprimir / Salvar PDF"** no topo da página.
O arquivo `css/print.css` ajusta automaticamente:
- Tamanho de página A4
- Margens otimizadas
- Remoção do botão de impressão
- Garante cores impressas corretamente (incluindo barras de skill)
- Exibe URLs dos links de contato

---

## ♿ Acessibilidade

- Marcação semântica: `<header>`, `<main>`, `<section>`, `<article>`, `<aside>`
- ARIA labels em listas e controles interativos
- Barras de skill com `role="progressbar"` e `aria-valuenow`
- Contraste de cores conforme WCAG AA

---

## 📱 Responsividade

| Breakpoint | Layout                          |
|------------|---------------------------------|
| > 768px    | 2 colunas (principal + lateral) |
| ≤ 768px    | 1 coluna + foto reposicionada   |
| ≤ 480px    | Mobile compacto                 |