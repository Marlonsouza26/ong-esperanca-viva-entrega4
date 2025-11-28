# Guia de Contribuição

Obrigado pelo interesse em contribuir com o projeto ONG Esperança Viva! 🌱

## Índice

- [Código de Conduta](#código-de-conduta)
- [Como Contribuir](#como-contribuir)
- [Configuração do Ambiente](#configuração-do-ambiente)
- [Padrões de Código](#padrões-de-código)
- [Commits e Branches](#commits-e-branches)
- [Pull Requests](#pull-requests)
- [Issues](#issues)

---

## Código de Conduta

Ao contribuir com este projeto, você concorda em manter um ambiente respeitoso e inclusivo. Esperamos que todos os contribuidores:

- Usem linguagem acolhedora e inclusiva
- Respeitem pontos de vista diferentes
- Aceitem críticas construtivas com elegância
- Foquem no que é melhor para a comunidade
- Mostrem empatia com outros membros

---

## Como Contribuir

### 1. Fork do Repositório

```bash
# Clique em "Fork" no GitHub
# Clone seu fork
git clone https://github.com/seu-usuario/ong-esperanca-viva.git
cd ong-esperanca-viva
```

### 2. Configure o Upstream

```bash
git remote add upstream https://github.com/Marlonsouza26/ong-esperanca-viva.git
```

### 3. Crie uma Branch

```bash
# Atualize a develop
git checkout develop
git pull upstream develop

# Crie sua branch
git checkout -b feature/minha-feature
```

### 4. Faça suas Alterações

```bash
# Desenvolva sua feature/correção
# Teste localmente
```

### 5. Commit e Push

```bash
git add .
git commit -m "feat: adiciona nova funcionalidade"
git push origin feature/minha-feature
```

### 6. Abra um Pull Request

- Vá ao GitHub e clique em "Compare & pull request"
- Preencha o template de PR
- Aguarde a revisão

---

## Configuração do Ambiente

### Pré-requisitos

- Git instalado
- Navegador moderno (Chrome, Firefox, Safari, Edge)
- Editor de código (recomendamos VS Code)

### Extensões Recomendadas (VS Code)

- **Live Server** - Servidor local com hot reload
- **Prettier** - Formatação de código
- **ESLint** - Linting JavaScript
- **axe Accessibility Linter** - Verificação de acessibilidade
- **HTML CSS Support** - Autocomplete

### Instalação

```bash
# Clone o repositório
git clone https://github.com/Marlonsouza26/ong-esperanca-viva.git

# Entre no diretório
cd ong-esperanca-viva

# Abra no VS Code
code .

# Inicie o Live Server
# (Clique com botão direito em index.html > "Open with Live Server")
```

---

## Padrões de Código

### HTML

```html
<!-- Use HTML5 semântico -->
<article>
    <header>
        <h2>Título do Artigo</h2>
    </header>
    <p>Conteúdo do artigo...</p>
</article>

<!-- Sempre inclua atributos de acessibilidade -->
<img src="imagem.jpg" alt="Descrição da imagem">
<button type="button" aria-label="Fechar modal">×</button>

<!-- Use indentação de 4 espaços -->
```

### CSS

```css
/* Use variáveis CSS */
:root {
    --color-primary: #1B4332;
    --spacing-md: 1rem;
}

/* Organize propriedades logicamente */
.componente {
    /* Posicionamento */
    position: relative;
    display: flex;
    
    /* Box Model */
    margin: var(--spacing-md);
    padding: var(--spacing-md);
    
    /* Visual */
    background: var(--color-primary);
    border-radius: 8px;
    
    /* Tipografia */
    font-size: 1rem;
    color: white;
    
    /* Outros */
    cursor: pointer;
    transition: all 0.3s ease;
}

/* Use BEM para nomenclatura */
.card { }
.card__header { }
.card__title { }
.card--featured { }
```

### JavaScript

```javascript
// Use ES6+
const nomeDaFuncao = () => {
    // código
};

// Use const e let (nunca var)
const CONSTANTE = 'valor';
let variavel = 'valor';

// Documente funções complexas
/**
 * Descrição da função
 * @param {string} param1 - Descrição do parâmetro
 * @returns {boolean} - Descrição do retorno
 */
function minhaFuncao(param1) {
    return true;
}

// Use async/await para operações assíncronas
const fetchData = async () => {
    try {
        const response = await fetch(url);
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Erro:', error);
    }
};
```

---

## Commits e Branches

### Estratégia de Branches (GitFlow)

```
main          → Código em produção
develop       → Branch de desenvolvimento
feature/*     → Novas funcionalidades
bugfix/*      → Correções de bugs
hotfix/*      → Correções urgentes em produção
release/*     → Preparação de releases
```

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
| `refactor` | Refatoração |
| `perf` | Melhoria de performance |
| `test` | Adição/correção de testes |
| `chore` | Tarefas de manutenção |
| `a11y` | Melhorias de acessibilidade |

#### Exemplos

```bash
feat(cadastro): adiciona validação de CPF
fix(menu): corrige fechamento em mobile
docs(readme): atualiza instruções de instalação
style(css): ajusta indentação
refactor(validacao): modulariza funções
perf(images): otimiza carregamento lazy
a11y(form): adiciona aria-labels nos inputs
```

---

## Pull Requests

### Template de PR

```markdown
## Descrição
Descreva brevemente as mudanças realizadas.

## Tipo de Mudança
- [ ] Nova funcionalidade (feature)
- [ ] Correção de bug (bugfix)
- [ ] Documentação
- [ ] Refatoração
- [ ] Melhoria de performance
- [ ] Acessibilidade

## Checklist
- [ ] Meu código segue os padrões do projeto
- [ ] Realizei self-review do meu código
- [ ] Comentei código em áreas complexas
- [ ] Atualizei a documentação relacionada
- [ ] Minhas mudanças não geram warnings
- [ ] Testei em diferentes navegadores
- [ ] Testei a acessibilidade (teclado, leitor de tela)

## Screenshots (se aplicável)
Adicione screenshots das mudanças visuais.

## Issues Relacionadas
Fixes #(número da issue)
```

### Processo de Revisão

1. O PR será revisado por pelo menos 1 mantenedor
2. Correções solicitadas devem ser feitas na mesma branch
3. Após aprovação, o PR será merged na develop
4. A branch será deletada após o merge

---

## Issues

### Reportar Bug

```markdown
**Descrição do Bug**
Descrição clara e concisa do bug.

**Passos para Reproduzir**
1. Vá para '...'
2. Clique em '...'
3. Role até '...'
4. Veja o erro

**Comportamento Esperado**
Descrição do comportamento esperado.

**Screenshots**
Se aplicável, adicione screenshots.

**Ambiente**
- OS: [ex: Windows 10]
- Navegador: [ex: Chrome 120]
- Versão: [ex: 1.0.0]
```

### Solicitar Feature

```markdown
**Descrição da Feature**
Descrição clara e concisa da funcionalidade.

**Problema que Resolve**
Explique qual problema essa feature resolve.

**Solução Proposta**
Descreva como você imagina a solução.

**Alternativas Consideradas**
Outras soluções que você considerou.

**Contexto Adicional**
Qualquer outro contexto ou screenshots.
```

---

## Dúvidas?

Se tiver dúvidas, abra uma issue com a label `question` ou entre em contato com os mantenedores.

**Obrigado por contribuir!** 💚
