# 🌱 ONG Esperança Viva

[![HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
[![CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
[![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
[![WCAG 2.1](https://img.shields.io/badge/WCAG_2.1-AA-green?style=for-the-badge)](https://www.w3.org/WAI/WCAG21/quickref/)
[![License: MIT](https://img.shields.io/badge/License-MIT-yellow.svg?style=for-the-badge)](https://opensource.org/licenses/MIT)
[![Version](https://img.shields.io/badge/version-1.0.0-blue?style=for-the-badge)](https://github.com/Marlonsouza26/ong-esperanca-viva/releases)

> Plataforma web completa para a ONG Esperança Viva, desenvolvida como projeto acadêmico para a disciplina de Desenvolvimento Front-end.

---

## 📋 Índice

- [Sobre o Projeto](#-sobre-o-projeto)
- [Funcionalidades](#-funcionalidades)
- [Tecnologias Utilizadas](#-tecnologias-utilizadas)
- [Estrutura do Projeto](#-estrutura-do-projeto)
- [Instalação e Uso](#-instalação-e-uso)
- [Acessibilidade (WCAG 2.1)](#-acessibilidade-wcag-21)
- [Versionamento](#-versionamento)
- [Otimização para Produção](#-otimização-para-produção)
- [Contribuição](#-contribuição)
- [Changelog](#-changelog)
- [Licença](#-licença)
- [Autor](#-autor)

---

## 🎯 Sobre o Projeto

A **ONG Esperança Viva** é uma plataforma web desenvolvida para permitir que a organização gerencie suas atividades, divulgue projetos, capte recursos e envolva voluntários. O projeto aplica conceitos avançados de HTML5 semântico, CSS3 responsivo, JavaScript para interatividade e acessibilidade conforme WCAG 2.1 nível AA.

### Objetivos Acadêmicos

| Entrega | Objetivo | Status |
|---------|----------|--------|
| Entrega I | Estruturação HTML5 Semântico | ✅ Concluído |
| Entrega II | Estilização CSS3 e Responsividade | ✅ Concluído |
| Entrega III | Interatividade com JavaScript | ✅ Concluído |
| Entrega IV | Versionamento, Acessibilidade e Deploy | ✅ Concluído |

---

## ✨ Funcionalidades

### Página Inicial (`index.html`)
- Hero section com chamada para ação
- Estatísticas de impacto animadas
- Missão, Visão e Valores
- Projetos em destaque
- Formas de ajudar
- Galeria de atividades
- Informações de contato

### Página de Projetos (`projetos.html`)
- Lista completa de projetos sociais
- Filtros por categoria (Educação, Saúde, Capacitação, Comunidade)
- Seção de voluntariado
- Opções de doação
- Transparência e prestação de contas

### Página de Cadastro (`cadastro.html`)
- Formulário completo com validação HTML5
- Máscaras de entrada (CPF, Telefone, CEP)
- Busca automática de endereço por CEP (ViaCEP)
- Campos agrupados logicamente
- Termos e autorizações

### Recursos de Acessibilidade
- 🌙 **Modo Escuro** - Tema escuro para conforto visual
- 🔲 **Alto Contraste** - Versão de alto contraste para baixa visão
- ⌨️ **Navegação por Teclado** - 100% navegável sem mouse
- 🔊 **Leitores de Tela** - Compatível com NVDA, JAWS, VoiceOver

---

## 🛠 Tecnologias Utilizadas

### Front-end
- **HTML5** - Estrutura semântica
- **CSS3** - Estilização e animações
  - CSS Variables (Custom Properties)
  - Flexbox e Grid Layout
  - Media Queries (Mobile-first)
  - Animações e Transições
- **JavaScript (ES6+)** - Interatividade
  - Módulos ES6
  - Fetch API (ViaCEP)
  - LocalStorage

### Ferramentas de Desenvolvimento
- **Git** - Controle de versão
- **GitHub** - Hospedagem do repositório
- **GitHub Pages** - Deploy
- **VS Code** - Editor de código

### Ferramentas de Otimização
- **HTML Minifier** - Minificação HTML
- **CSS Nano** - Minificação CSS
- **Terser** - Minificação JavaScript
- **TinyPNG** - Compressão de imagens

### Ferramentas de Acessibilidade
- **WAVE** - Avaliação de acessibilidade
- **Lighthouse** - Auditoria de performance e acessibilidade
- **axe DevTools** - Testes de acessibilidade
- **Color Contrast Analyzer** - Verificação de contraste

---

## 📁 Estrutura do Projeto

```
ong-esperanca-viva/
├── 📁 css/
│   ├── style.css              # Estilos principais
│   └── style.min.css          # Estilos minificados (produção)
├── 📁 js/
│   ├── main.js                # Scripts principais
│   ├── main.min.js            # Scripts minificados (produção)
│   └── accessibility.js       # Módulo de acessibilidade
├── 📁 images/
│   ├── logo.svg               # Logo da ONG
│   ├── favicon.svg            # Favicon
│   ├── hero-voluntarios.jpg   # Imagem hero
│   ├── projeto-*.jpg          # Imagens dos projetos
│   └── galeria-*.jpg          # Imagens da galeria
├── 📁 dist/                   # Arquivos otimizados para produção
│   ├── index.html
│   ├── projetos.html
│   ├── cadastro.html
│   ├── css/
│   └── js/
├── 📁 docs/                   # Documentação adicional
│   ├── ACCESSIBILITY.md       # Documentação de acessibilidade
│   ├── CONTRIBUTING.md        # Guia de contribuição
│   └── CHANGELOG.md           # Histórico de mudanças
├── .gitignore                 # Arquivos ignorados pelo Git
├── index.html                 # Página inicial
├── projetos.html              # Página de projetos
├── cadastro.html              # Página de cadastro
├── LICENSE                    # Licença MIT
└── README.md                  # Este arquivo
```

---

## 🚀 Instalação e Uso

### Pré-requisitos
- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Git instalado (para clonar o repositório)

### Instalação

1. **Clone o repositório:**
```bash
git clone https://github.com/Marlonsouza26/ong-esperanca-viva.git
```

2. **Acesse o diretório:**
```bash
cd ong-esperanca-viva
```

3. **Abra no navegador:**
```bash
# Opção 1: Abrir diretamente
open index.html

# Opção 2: Usar servidor local (recomendado)
npx serve .

# Opção 3: Live Server do VS Code
# Clique com botão direito no index.html > "Open with Live Server"
```

### Acesso Online
🔗 **GitHub Pages:** [https://marlonsouza26.github.io/ong-esperanca-viva](https://marlonsouza26.github.io/ong-esperanca-viva)

---

## ♿ Acessibilidade (WCAG 2.1)

Este projeto segue as diretrizes **WCAG 2.1 Nível AA**, garantindo acesso universal ao conteúdo.

### Critérios Implementados

#### Princípio 1: Perceptível
| Critério | Descrição | Status |
|----------|-----------|--------|
| 1.1.1 | Texto alternativo em imagens | ✅ |
| 1.3.1 | Informação e relações (HTML semântico) | ✅ |
| 1.3.2 | Sequência significativa | ✅ |
| 1.4.1 | Uso de cor (não exclusivo) | ✅ |
| 1.4.3 | Contraste mínimo 4.5:1 | ✅ |
| 1.4.4 | Redimensionamento de texto | ✅ |
| 1.4.10 | Refluxo (responsividade) | ✅ |
| 1.4.11 | Contraste de elementos não-textuais | ✅ |

#### Princípio 2: Operável
| Critério | Descrição | Status |
|----------|-----------|--------|
| 2.1.1 | Teclado (navegação completa) | ✅ |
| 2.1.2 | Sem bloqueio de teclado | ✅ |
| 2.4.1 | Ignorar blocos (skip link) | ✅ |
| 2.4.2 | Página com título | ✅ |
| 2.4.3 | Ordem de foco | ✅ |
| 2.4.4 | Finalidade do link | ✅ |
| 2.4.6 | Cabeçalhos e rótulos | ✅ |
| 2.4.7 | Foco visível | ✅ |

#### Princípio 3: Compreensível
| Critério | Descrição | Status |
|----------|-----------|--------|
| 3.1.1 | Idioma da página | ✅ |
| 3.2.1 | Em foco (comportamento previsível) | ✅ |
| 3.2.2 | Em entrada | ✅ |
| 3.3.1 | Identificação de erro | ✅ |
| 3.3.2 | Rótulos ou instruções | ✅ |

#### Princípio 4: Robusto
| Critério | Descrição | Status |
|----------|-----------|--------|
| 4.1.1 | Análise (HTML válido) | ✅ |
| 4.1.2 | Nome, função, valor (ARIA) | ✅ |

### Recursos de Acessibilidade

#### 🌙 Modo Escuro
```javascript
// Ativação via botão ou preferência do sistema
// Respeita prefers-color-scheme
```

#### 🔲 Alto Contraste
- Contraste mínimo de 7:1 para texto
- Bordas visíveis em todos os elementos
- Foco extra destacado

#### ⌨️ Atalhos de Teclado
| Tecla | Ação |
|-------|------|
| `Tab` | Navegar entre elementos |
| `Shift + Tab` | Navegar para trás |
| `Enter` | Ativar botões/links |
| `Escape` | Fechar modais/menus |
| `Alt + 1` | Ir para conteúdo principal |
| `Alt + 2` | Ir para navegação |
| `Alt + 3` | Ir para rodapé |

#### 🔊 Suporte a Leitores de Tela
- Testado com NVDA, JAWS e VoiceOver
- Landmarks ARIA implementados
- Live regions para conteúdo dinâmico
- Descrições adequadas para formulários

### Ferramentas de Teste Utilizadas
- [WAVE Web Accessibility Evaluator](https://wave.webaim.org/)
- [Lighthouse (Chrome DevTools)](https://developers.google.com/web/tools/lighthouse)
- [axe DevTools](https://www.deque.com/axe/devtools/)
- [Color Contrast Analyzer](https://www.tpgi.com/color-contrast-checker/)

---

## 📌 Versionamento

Este projeto utiliza [Versionamento Semântico (SemVer)](https://semver.org/lang/pt-BR/) e a estratégia de branching [GitFlow](https://nvie.com/posts/a-successful-git-branching-model/).

### Estratégia de Branches

```
main (produção)
  │
  └── develop (desenvolvimento)
        │
        ├── feature/nome-da-feature
        ├── bugfix/nome-do-bug
        └── hotfix/nome-do-hotfix
```

| Branch | Descrição |
|--------|-----------|
| `main` | Código em produção, sempre estável |
| `develop` | Branch de desenvolvimento |
| `feature/*` | Novas funcionalidades |
| `bugfix/*` | Correções de bugs |
| `hotfix/*` | Correções urgentes em produção |
| `release/*` | Preparação de releases |

### Commits Semânticos

Seguimos o padrão [Conventional Commits](https://www.conventionalcommits.org/):

```
<tipo>(<escopo>): <descrição>

[corpo opcional]

[rodapé opcional]
```

#### Tipos de Commit
| Tipo | Descrição |
|------|-----------|
| `feat` | Nova funcionalidade |
| `fix` | Correção de bug |
| `docs` | Documentação |
| `style` | Formatação (não afeta código) |
| `refactor` | Refatoração de código |
| `perf` | Melhoria de performance |
| `test` | Adição/correção de testes |
| `chore` | Tarefas de manutenção |
| `a11y` | Melhorias de acessibilidade |

#### Exemplos
```bash
feat(form): adiciona validação de CPF
fix(nav): corrige menu mobile não fechando
docs(readme): adiciona seção de acessibilidade
style(css): ajusta indentação
refactor(js): modulariza funções de validação
perf(images): otimiza imagens para web
a11y(form): adiciona labels aos inputs
```

### Releases

| Versão | Data | Descrição |
|--------|------|-----------|
| v1.0.0 | 2024-XX-XX | Release inicial com todas as entregas |
| v0.3.0 | 2024-XX-XX | Entrega III - Interatividade |
| v0.2.0 | 2024-XX-XX | Entrega II - Estilização |
| v0.1.0 | 2024-XX-XX | Entrega I - Estruturação |

---

## ⚡ Otimização para Produção

### Minificação

#### HTML
```bash
# Usando html-minifier
npx html-minifier --collapse-whitespace --remove-comments index.html -o dist/index.html
```

#### CSS
```bash
# Usando cssnano
npx cssnano css/style.css dist/css/style.min.css
```

#### JavaScript
```bash
# Usando terser
npx terser js/main.js -o dist/js/main.min.js -c -m
```

### Compressão de Imagens

Todas as imagens foram otimizadas usando:
- **SVG**: Otimizados com SVGO
- **JPG/PNG**: Comprimidos com TinyPNG
- **WebP**: Versões alternativas em WebP

### Métricas de Performance (Lighthouse)

| Métrica | Pontuação |
|---------|-----------|
| Performance | 95+ |
| Accessibility | 100 |
| Best Practices | 95+ |
| SEO | 100 |

---

## 🤝 Contribuição

Contribuições são bem-vindas! Siga os passos abaixo:

### 1. Fork o Projeto
```bash
# Clique em "Fork" no GitHub
```

### 2. Clone seu Fork
```bash
git clone https://github.com/seu-usuario/ong-esperanca-viva.git
```

### 3. Crie uma Branch
```bash
git checkout -b feature/minha-feature
```

### 4. Faça suas Alterações
```bash
# Edite os arquivos necessários
```

### 5. Commit suas Mudanças
```bash
git add .
git commit -m "feat: adiciona minha nova feature"
```

### 6. Push para o GitHub
```bash
git push origin feature/minha-feature
```

### 7. Abra um Pull Request
- Vá ao GitHub e clique em "Compare & pull request"
- Descreva suas alterações detalhadamente

---

## 📝 Changelog

### [1.0.0] - 2024-XX-XX

#### Adicionado
- Implementação completa de acessibilidade WCAG 2.1 AA
- Modo escuro com toggle
- Modo alto contraste
- Navegação completa por teclado
- Skip links para conteúdo principal
- Suporte a leitores de tela (ARIA)
- Versionamento semântico
- Estratégia GitFlow
- Minificação de arquivos (HTML, CSS, JS)
- Compressão de imagens
- Documentação completa
- GitHub Pages deploy

#### Melhorado
- Contraste de cores para 4.5:1 mínimo
- Estrutura semântica do HTML
- Performance geral do site
- SEO e meta tags

#### Corrigido
- Ordem de tabulação nos formulários
- Labels faltando em inputs
- Textos alternativos em imagens

### [0.3.0] - Entrega III
- Interatividade com JavaScript
- Validação de formulários
- Máscaras de entrada
- Integração ViaCEP
- Menu mobile
- Filtros de projetos
- Animações de scroll

### [0.2.0] - Entrega II
- Estilização CSS3 completa
- Design responsivo (Mobile-first)
- Sistema de cores e tipografia
- Componentes visuais

### [0.1.0] - Entrega I
- Estrutura HTML5 semântica
- Páginas: Home, Projetos, Cadastro
- Formulários básicos
- Estrutura de navegação

---

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

```
MIT License

Copyright (c) 2024 Marlon Souza

Permission is hereby granted, free of charge, to any person obtaining a copy
of this software and associated documentation files (the "Software"), to deal
in the Software without restriction, including without limitation the rights
to use, copy, modify, merge, publish, distribute, sublicense, and/or sell
copies of the Software, and to permit persons to whom the Software is
furnished to do so, subject to the following conditions:

The above copyright notice and this permission notice shall be included in all
copies or substantial portions of the Software.

THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR
IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY,
FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE
AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER
LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM,
OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE
SOFTWARE.
```

---

## 👨‍💻 Autor

**Marlon Souza**

- GitHub: [@Marlonsouza26](https://github.com/Marlonsouza26)

---

## 🙏 Agradecimentos

- Professores da disciplina de Desenvolvimento Front-end
- Comunidade de acessibilidade web
- W3C pelas diretrizes WCAG

---

<p align="center">
  <strong>⭐ Se este projeto te ajudou, deixe uma estrela!</strong>
</p>

<p align="center">
  Desenvolvido com 💚 para a disciplina de Desenvolvimento Front-end
</p>
