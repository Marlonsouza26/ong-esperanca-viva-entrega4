# Changelog

Todas as mudanças notáveis neste projeto serão documentadas neste arquivo.

O formato é baseado em [Keep a Changelog](https://keepachangelog.com/pt-BR/1.0.0/),
e este projeto adere ao [Versionamento Semântico](https://semver.org/lang/pt-BR/).

---

## [Unreleased]

### Planejado
- Integração com sistema de doações online
- Área do voluntário com login
- Dashboard administrativo
- Integração com redes sociais
- Newsletter automatizada

---

## [1.0.0] - 2024-XX-XX

### Adicionado
- **Acessibilidade WCAG 2.1 Nível AA**
  - Skip link para pular navegação
  - Navegação completa por teclado
  - Suporte a leitores de tela (NVDA, JAWS, VoiceOver)
  - Atributos ARIA em todos os componentes interativos
  - Contraste mínimo de 4.5:1 em todo o site
  
- **Modo Escuro**
  - Toggle para alternar entre tema claro e escuro
  - Persistência da preferência via localStorage
  - Respeita `prefers-color-scheme` do sistema
  
- **Modo Alto Contraste**
  - Versão de alto contraste para baixa visão
  - Contraste mínimo de 7:1
  - Bordas visíveis em todos os elementos
  
- **Painel de Acessibilidade**
  - Botão flutuante para acesso rápido
  - Controle de tamanho de fonte
  - Opção de reduzir animações
  - Atalhos de teclado documentados
  
- **Otimização para Produção**
  - Minificação de HTML, CSS e JavaScript
  - Compressão de imagens
  - Meta tags para SEO e Open Graph
  
- **Documentação**
  - README completo e profissional
  - Documentação de acessibilidade
  - Guia de contribuição
  - Changelog

- **Versionamento**
  - Implementação do GitFlow
  - Commits semânticos
  - Releases com versionamento semântico
  - Issues e Milestones organizados

### Melhorado
- Estrutura semântica do HTML
- Organização do CSS com variáveis
- Modularização do JavaScript
- Performance geral do site
- Responsividade em todos os dispositivos

### Corrigido
- Ordem de tabulação nos formulários
- Labels faltando em alguns inputs
- Textos alternativos em imagens
- Contraste insuficiente em alguns elementos

---

## [0.3.0] - 2024-XX-XX

### Entrega III - Interatividade e Funcionalidades

### Adicionado
- **Validação de Formulários**
  - Validação em tempo real
  - Máscaras de entrada (CPF, Telefone, CEP)
  - Mensagens de erro personalizadas
  - Indicador visual de campos válidos/inválidos
  
- **Integração ViaCEP**
  - Busca automática de endereço por CEP
  - Preenchimento automático dos campos
  - Tratamento de erros de conexão
  
- **Menu Mobile**
  - Hamburger menu animado
  - Overlay de fundo
  - Fechamento ao clicar fora
  - Animação suave de abertura/fechamento
  
- **Filtros de Projetos**
  - Filtro por categoria
  - Animação de transição
  - Estado ativo visual
  
- **Animações**
  - Scroll reveal nos elementos
  - Contadores animados nas estatísticas
  - Transições suaves em hover
  - Efeitos de entrada nas seções

- **Galeria**
  - Grid responsivo de imagens
  - Hover com overlay
  - Layout masonry adaptativo

### Melhorado
- Feedback visual nas interações
- Transições e animações CSS
- Experiência do usuário em mobile

---

## [0.2.0] - 2024-XX-XX

### Entrega II - Estilização e Leiautes

### Adicionado
- **Sistema de Design**
  - Variáveis CSS (Custom Properties)
  - Paleta de cores consistente
  - Tipografia hierárquica
  - Sistema de espaçamento
  
- **Layout Responsivo**
  - Mobile-first approach
  - Breakpoints definidos
  - Flexbox e CSS Grid
  - Media queries otimizadas
  
- **Componentes Visuais**
  - Cards de projetos
  - Botões estilizados
  - Formulários com design moderno
  - Seção hero impactante
  
- **Navegação**
  - Header fixo
  - Menu com hover states
  - Footer informativo

### Melhorado
- Visual geral do site
- Consistência entre páginas
- Hierarquia visual

---

## [0.1.0] - 2024-XX-XX

### Entrega I - Estruturação HTML5

### Adicionado
- **Estrutura Base**
  - Páginas: Home, Projetos, Cadastro
  - HTML5 semântico
  - Estrutura de pastas organizada
  
- **Página Inicial (index.html)**
  - Hero section
  - Seção sobre a ONG
  - Projetos em destaque
  - Formas de ajudar
  - Contato
  
- **Página de Projetos (projetos.html)**
  - Lista de projetos
  - Categorização
  - Detalhes dos projetos
  
- **Página de Cadastro (cadastro.html)**
  - Formulário de voluntário
  - Campos organizados
  - Validação HTML5 básica
  
- **Elementos Semânticos**
  - `<header>`, `<nav>`, `<main>`, `<section>`, `<article>`, `<footer>`
  - Hierarquia de headings correta
  - Formulários com labels

---

## Links

- [Unreleased]: https://github.com/Marlonsouza26/ong-esperanca-viva/compare/v1.0.0...HEAD
- [1.0.0]: https://github.com/Marlonsouza26/ong-esperanca-viva/releases/tag/v1.0.0
- [0.3.0]: https://github.com/Marlonsouza26/ong-esperanca-viva/releases/tag/v0.3.0
- [0.2.0]: https://github.com/Marlonsouza26/ong-esperanca-viva/releases/tag/v0.2.0
- [0.1.0]: https://github.com/Marlonsouza26/ong-esperanca-viva/releases/tag/v0.1.0
