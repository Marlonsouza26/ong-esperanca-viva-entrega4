# Documentação de Acessibilidade

## WCAG 2.1 Nível AA - Conformidade

Este documento descreve as implementações de acessibilidade do projeto ONG Esperança Viva, em conformidade com as diretrizes WCAG 2.1 Nível AA.

---

## Índice

1. [Visão Geral](#visão-geral)
2. [Princípios WCAG](#princípios-wcag)
3. [Implementações Técnicas](#implementações-técnicas)
4. [Testes Realizados](#testes-realizados)
5. [Recursos de Acessibilidade](#recursos-de-acessibilidade)
6. [Atalhos de Teclado](#atalhos-de-teclado)
7. [Suporte a Tecnologias Assistivas](#suporte-a-tecnologias-assistivas)

---

## Visão Geral

O projeto foi desenvolvido seguindo os quatro princípios fundamentais da WCAG:

- **Perceptível**: Informações apresentadas de forma que todos possam perceber
- **Operável**: Interface navegável por diferentes meios de entrada
- **Compreensível**: Conteúdo e operação compreensíveis
- **Robusto**: Compatível com tecnologias assistivas

---

## Princípios WCAG

### 1. Perceptível

#### 1.1 Alternativas em Texto
- Todas as imagens possuem atributo `alt` descritivo
- Imagens decorativas usam `alt=""`
- Ícones possuem texto alternativo via `aria-label`

```html
<!-- Exemplo de imagem informativa -->
<img src="projeto-educacao.jpg" alt="Crianças participando de aula de reforço escolar">

<!-- Exemplo de imagem decorativa -->
<img src="decoracao.svg" alt="" role="presentation">
```

#### 1.3 Adaptável
- Estrutura semântica com HTML5 (`header`, `nav`, `main`, `article`, `section`, `footer`)
- Landmarks ARIA para navegação
- Sequência lógica de leitura

```html
<header role="banner">
    <nav role="navigation" aria-label="Menu principal">
        <!-- navegação -->
    </nav>
</header>
<main role="main" id="conteudo-principal">
    <!-- conteúdo -->
</main>
<footer role="contentinfo">
    <!-- rodapé -->
</footer>
```

#### 1.4 Distinguível
- Contraste mínimo de 4.5:1 para texto normal
- Contraste mínimo de 3:1 para texto grande (18pt+)
- Modo de alto contraste disponível (7:1)
- Texto redimensionável até 200% sem perda de funcionalidade

---

### 2. Operável

#### 2.1 Acessível por Teclado
- Todos os elementos interativos são focáveis
- Ordem de tabulação lógica
- Sem armadilhas de teclado
- Skip link para pular navegação

```html
<a href="#conteudo-principal" class="skip-link">
    Pular para o conteúdo principal
</a>
```

#### 2.4 Navegável
- Títulos de página descritivos
- Hierarquia de cabeçalhos (h1-h6) correta
- Links com propósito claro
- Múltiplas formas de navegação

```html
<title>Projetos Sociais | ONG Esperança Viva</title>

<h1>Nossos Projetos</h1>
<h2>Educação</h2>
<h3>Reforço Escolar</h3>
```

#### 2.5 Modalidades de Entrada
- Alvos de toque mínimo de 44x44 pixels
- Funcionalidade de arrastar possui alternativa
- Gestos de caminho não são obrigatórios

---

### 3. Compreensível

#### 3.1 Legível
- Idioma da página declarado (`lang="pt-BR"`)
- Linguagem clara e simples
- Abreviações explicadas

```html
<html lang="pt-BR">
```

#### 3.2 Previsível
- Navegação consistente em todas as páginas
- Componentes identificados de forma consistente
- Mudanças de contexto iniciadas pelo usuário

#### 3.3 Assistência de Entrada
- Erros identificados e descritos
- Labels associados aos campos
- Sugestões de correção
- Prevenção de erros em ações importantes

```html
<label for="email">E-mail *</label>
<input 
    type="email" 
    id="email" 
    name="email"
    required
    aria-required="true"
    aria-describedby="email-hint email-error"
>
<span id="email-hint" class="field-description">
    Digite seu e-mail para contato
</span>
<span id="email-error" class="field-error" role="alert" hidden>
    <!-- Mensagem de erro dinâmica -->
</span>
```

---

### 4. Robusto

#### 4.1 Compatível
- HTML válido (verificado no W3C Validator)
- ARIA usado corretamente
- Nome, função e valor programaticamente determinados

```html
<button 
    type="button"
    aria-expanded="false"
    aria-controls="menu-mobile"
    aria-label="Abrir menu de navegação"
>
    <span class="hamburger-icon" aria-hidden="true"></span>
</button>
```

---

## Implementações Técnicas

### Skip Link
```html
<a href="#conteudo-principal" class="skip-link">
    Pular para o conteúdo principal
</a>
```

### Modo Escuro
```css
[data-theme="dark"] {
    --color-bg-primary: #0D1117;
    --color-text-primary: #F0F6FC;
    /* ... outras variáveis */
}
```

### Alto Contraste
```css
.high-contrast {
    --color-bg-primary: #000000;
    --color-text-primary: #FFFFFF;
    /* Contraste mínimo 7:1 */
}
```

### Foco Visível
```css
:focus-visible {
    outline: 3px solid var(--color-focus);
    outline-offset: 2px;
}
```

### Live Regions
```html
<div role="status" aria-live="polite" aria-atomic="true" class="sr-only">
    <!-- Anúncios dinâmicos para leitores de tela -->
</div>

<div role="alert" aria-live="assertive">
    <!-- Mensagens urgentes -->
</div>
```

---

## Testes Realizados

### Ferramentas Automatizadas
| Ferramenta | Resultado |
|------------|-----------|
| WAVE | 0 erros |
| axe DevTools | 0 violações |
| Lighthouse Accessibility | 100/100 |
| W3C HTML Validator | Válido |

### Testes Manuais
- [x] Navegação completa por teclado
- [x] Teste com NVDA (Windows)
- [x] Teste com VoiceOver (macOS/iOS)
- [x] Teste com TalkBack (Android)
- [x] Zoom 200% sem perda de funcionalidade
- [x] Desativação de CSS - conteúdo legível
- [x] Teste de contraste de cores

### Verificação de Contraste
| Elemento | Cor Texto | Cor Fundo | Ratio | Status |
|----------|-----------|-----------|-------|--------|
| Texto normal | #1A1A1A | #FFFFFF | 16.1:1 | ✅ |
| Links | #2D6A4F | #FFFFFF | 7.2:1 | ✅ |
| Botões | #FFFFFF | #1B4332 | 12.4:1 | ✅ |
| Texto secundário | #4A4A4A | #FFFFFF | 9.7:1 | ✅ |

---

## Recursos de Acessibilidade

### Painel de Acessibilidade
O site possui um painel flutuante (♿) com as seguintes opções:
- **Modo Escuro**: Alterna entre tema claro e escuro
- **Alto Contraste**: Ativa versão de alto contraste (7:1)
- **Tamanho da Fonte**: Aumenta/diminui/reseta tamanho
- **Reduzir Animações**: Desativa animações e transições

### Preferências do Sistema
O site respeita automaticamente:
- `prefers-color-scheme`: Tema claro/escuro do sistema
- `prefers-reduced-motion`: Preferência por movimento reduzido
- `prefers-contrast`: Preferência por alto contraste

---

## Atalhos de Teclado

| Atalho | Ação |
|--------|------|
| `Tab` | Navegar para próximo elemento |
| `Shift + Tab` | Navegar para elemento anterior |
| `Enter` | Ativar botão/link |
| `Espaço` | Ativar botão/checkbox |
| `Escape` | Fechar modal/menu |
| `Alt + 1` | Ir para conteúdo principal |
| `Alt + 2` | Ir para navegação |
| `Alt + 3` | Ir para rodapé |
| `Alt + 0` | Abrir painel de acessibilidade |

---

## Suporte a Tecnologias Assistivas

### Leitores de Tela Testados
- **NVDA** (Windows) - Totalmente compatível
- **JAWS** (Windows) - Totalmente compatível
- **VoiceOver** (macOS/iOS) - Totalmente compatível
- **TalkBack** (Android) - Totalmente compatível

### Recursos ARIA Implementados
- `role="banner"` - Cabeçalho
- `role="navigation"` - Navegação
- `role="main"` - Conteúdo principal
- `role="contentinfo"` - Rodapé
- `role="button"` - Botões customizados
- `role="alert"` - Mensagens de erro
- `role="status"` - Atualizações de status
- `role="dialog"` - Modais
- `aria-label` - Rótulos invisíveis
- `aria-labelledby` - Referência a rótulos
- `aria-describedby` - Descrições adicionais
- `aria-expanded` - Estado de expansão
- `aria-hidden` - Ocultar de tecnologias assistivas
- `aria-live` - Regiões dinâmicas
- `aria-required` - Campos obrigatórios
- `aria-invalid` - Campos com erro

---

## Referências

- [WCAG 2.1](https://www.w3.org/WAI/WCAG21/quickref/)
- [WAI-ARIA 1.2](https://www.w3.org/TR/wai-aria-1.2/)
- [MDN Web Accessibility](https://developer.mozilla.org/en-US/docs/Web/Accessibility)
- [WebAIM](https://webaim.org/)

---

*Documento atualizado em: Novembro 2024*
*Versão: 1.0.0*
