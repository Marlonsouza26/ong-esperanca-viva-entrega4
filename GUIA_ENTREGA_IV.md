# 🚀 GUIA: Como Subir a Entrega IV no GitHub

Este guia te mostra passo a passo como organizar seu repositório para a Entrega IV.

---

## 📋 PASSO 1: Baixar os Arquivos Novos

Primeiro, baixe todos os arquivos que eu criei. Você vai precisar adicionar eles ao seu projeto local.

### Arquivos para adicionar:

```
ong-esperanca-viva/
├── README.md                    (SUBSTITUIR o existente)
├── LICENSE                      (NOVO)
├── .gitignore                   (NOVO)
├── css/
│   └── accessibility.css        (NOVO)
├── js/
│   └── accessibility.js         (NOVO)
└── docs/
    ├── ACCESSIBILITY.md         (NOVO)
    ├── CONTRIBUTING.md          (NOVO)
    └── CHANGELOG.md             (NOVO)
```

---

## 📋 PASSO 2: Preparar o Projeto Local

Abra o terminal/Git Bash na pasta do seu projeto:

```bash
# Navegue até a pasta do projeto
cd caminho/para/ong-esperanca-viva

# Verifique se está no repositório Git
git status
```

---

## 📋 PASSO 3: Criar a Estrutura GitFlow

### 3.1 Criar branch develop (se não existir)

```bash
# Certifique-se de estar na main
git checkout main

# Crie a branch develop
git checkout -b develop

# Envie para o GitHub
git push -u origin develop
```

### 3.2 Criar branch da feature de acessibilidade

```bash
# A partir da develop, crie a branch de feature
git checkout -b feature/acessibilidade-wcag
```

---

## 📋 PASSO 4: Adicionar os Novos Arquivos

### 4.1 Crie a pasta docs (se não existir)

```bash
mkdir docs
```

### 4.2 Copie os arquivos baixados para as pastas corretas:

- `README.md` → raiz do projeto (substitui o existente)
- `LICENSE` → raiz do projeto
- `.gitignore` → raiz do projeto
- `accessibility.css` → pasta `css/`
- `accessibility.js` → pasta `js/`
- `ACCESSIBILITY.md` → pasta `docs/`
- `CONTRIBUTING.md` → pasta `docs/`
- `CHANGELOG.md` → pasta `docs/`

---

## 📋 PASSO 5: Modificar os Arquivos HTML

### 5.1 Adicione no `<head>` de TODAS as páginas HTML:

```html
<!-- Antes do </head> -->
<link rel="stylesheet" href="css/accessibility.css">
```

### 5.2 Adicione antes do `</body>` de TODAS as páginas HTML:

```html
<!-- Antes do </body> -->
<script src="js/accessibility.js"></script>
```

### 5.3 Adicione o Skip Link logo após o `<body>`:

```html
<body>
    <!-- Skip Link para Acessibilidade -->
    <a href="#conteudo-principal" class="skip-link">
        Pular para o conteúdo principal
    </a>
    
    <!-- resto do conteúdo -->
```

### 5.4 Adicione id no main:

```html
<main id="conteudo-principal" role="main">
```

---

## 📋 PASSO 6: Fazer os Commits Semânticos

### Commit 1: Documentação

```bash
git add README.md LICENSE .gitignore
git commit -m "docs: adiciona README completo, LICENSE e .gitignore"
```

### Commit 2: Acessibilidade CSS

```bash
git add css/accessibility.css
git commit -m "a11y(css): adiciona estilos de acessibilidade e modo escuro"
```

### Commit 3: Acessibilidade JavaScript

```bash
git add js/accessibility.js
git commit -m "a11y(js): implementa módulo de acessibilidade WCAG 2.1"
```

### Commit 4: Documentação Técnica

```bash
git add docs/
git commit -m "docs: adiciona documentação de acessibilidade e contribuição"
```

### Commit 5: Integração nos HTMLs

```bash
git add *.html
git commit -m "feat: integra módulos de acessibilidade nas páginas"
```

---

## 📋 PASSO 7: Merge e Push

### 7.1 Volte para develop e faça merge

```bash
# Volte para develop
git checkout develop

# Faça merge da feature
git merge feature/acessibilidade-wcag

# Envie para o GitHub
git push origin develop
```

### 7.2 Faça merge na main

```bash
# Vá para main
git checkout main

# Faça merge da develop
git merge develop

# Envie para o GitHub
git push origin main
```

---

## 📋 PASSO 8: Criar a Release no GitHub

### 8.1 Via linha de comando (Tag)

```bash
# Crie a tag
git tag -a v1.0.0 -m "Release v1.0.0 - Entrega IV completa"

# Envie a tag
git push origin v1.0.0
```

### 8.2 Via GitHub (Interface Web)

1. Vá ao seu repositório no GitHub
2. Clique em **"Releases"** (lado direito)
3. Clique em **"Create a new release"**
4. Em "Choose a tag", digite: `v1.0.0`
5. Em "Release title": `v1.0.0 - Entrega IV`
6. Em "Description", cole:

```markdown
## 🎉 Release 1.0.0 - Entrega IV

### ✅ Novidades
- Implementação completa de acessibilidade WCAG 2.1 AA
- Modo escuro
- Modo alto contraste
- Painel de acessibilidade
- Navegação por teclado
- Suporte a leitores de tela
- Documentação completa
- Versionamento GitFlow
- Commits semânticos

### 📁 Estrutura
- `/docs` - Documentação técnica
- `/css/accessibility.css` - Estilos de acessibilidade
- `/js/accessibility.js` - Módulo de acessibilidade

### 🔗 Links
- [Documentação de Acessibilidade](docs/ACCESSIBILITY.md)
- [Guia de Contribuição](docs/CONTRIBUTING.md)
- [Changelog](docs/CHANGELOG.md)
```

7. Clique em **"Publish release"**

---

## 📋 PASSO 9: Criar Issues e Milestones (Opcional mas Recomendado)

### 9.1 Criar Milestone

1. No GitHub, vá em **Issues** > **Milestones** > **New milestone**
2. Title: `Entrega IV - Versionamento e Acessibilidade`
3. Description: `Implementação de acessibilidade WCAG 2.1, GitFlow e deploy`
4. Due date: (data da entrega)
5. Clique em **Create milestone**

### 9.2 Criar Issues (exemplos)

**Issue 1:**
- Title: `Implementar modo escuro`
- Labels: `enhancement`, `a11y`
- Milestone: `Entrega IV`

**Issue 2:**
- Title: `Adicionar navegação por teclado`
- Labels: `enhancement`, `a11y`
- Milestone: `Entrega IV`

**Issue 3:**
- Title: `Documentar acessibilidade WCAG 2.1`
- Labels: `documentation`
- Milestone: `Entrega IV`

Depois feche as issues com os commits:
```bash
git commit -m "feat: implementa modo escuro. Closes #1"
```

---

## 📋 PASSO 10: Habilitar GitHub Pages (Deploy)

1. No GitHub, vá em **Settings** > **Pages**
2. Em "Source", selecione **Deploy from a branch**
3. Em "Branch", selecione **main** e **/ (root)**
4. Clique em **Save**
5. Aguarde alguns minutos
6. Seu site estará em: `https://marlonsouza26.github.io/ong-esperanca-viva`

---

## ✅ CHECKLIST FINAL

Antes de entregar, verifique:

- [ ] README.md completo na raiz
- [ ] Repositório está PÚBLICO
- [ ] Branch `develop` existe
- [ ] Branch `main` atualizada
- [ ] Pelo menos 5 commits semânticos
- [ ] Tag v1.0.0 criada
- [ ] Release publicada
- [ ] Arquivos de acessibilidade adicionados
- [ ] Skip link funcionando
- [ ] Modo escuro funcionando
- [ ] GitHub Pages ativo (opcional)

---

## 🆘 Problemas Comuns

### "fatal: not a git repository"
```bash
git init
git remote add origin https://github.com/Marlonsouza26/ong-esperanca-viva.git
```

### "branch already exists"
```bash
git checkout nome-da-branch  # apenas mude para ela
```

### "merge conflict"
```bash
# Abra os arquivos com conflito
# Resolva manualmente
git add .
git commit -m "fix: resolve conflitos de merge"
```

---

**Boa sorte com a entrega! 🍀**
