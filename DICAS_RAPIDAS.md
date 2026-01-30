# ⚡ Dicas Rápidas de Desenvolvimento

## 🎨 Trabalhar com CSS

### Alterar Cores
```css
/* Edite css/variables.css */
:root {
  --primary-color: #d3ad7f;        /* Cor principal */
  --dark-bg: #010103;              /* Fundo */
  --text-light: #fff;              /* Texto */
}
```
✅ Todas as páginas mudam automaticamente!

### Adicionar Nova Seção
```css
/* Em css/sections.css */
#nova-secao {
  min-height: var(--height-screen);
  padding: var(--spacing-xl);
  background: #010103;
}
```

### Espaçamentos Padrão
```css
--spacing-xs: 0.5rem      /* 5px */
--spacing-sm: 1rem        /* 10px */
--spacing-md: 1.5rem      /* 15px */
--spacing-lg: 2rem        /* 20px */
--spacing-xl: 3rem        /* 30px */
```

## 📜 Trabalhar com JavaScript

### Adicionar Novo Módulo
```javascript
// Criar: js/novo-modulo.js
class NovoModulo {
  constructor() {
    this.init();
  }
  
  init() {
    console.log('Módulo iniciado');
  }
}

// Em js/main.js
document.addEventListener('DOMContentLoaded', () => {
  new NovoModulo();
});
```

### Adicionar Event Listener
```javascript
// Em seu módulo
document.addEventListener('click', (e) => {
  if (e.target.matches('.seu-seletor')) {
    console.log('Clicado!');
  }
});
```

### Validação de Formulário
```javascript
// Use a classe FormValidator
const validator = new FormValidator('form');
// Valida automaticamente inputs
```

## 🔌 Trabalhar com API

### Fazer Requisição GET
```javascript
fetch('http://localhost:3000/pessoa')
  .then(res => res.json())
  .then(data => console.log(data))
  .catch(err => console.error(err));
```

### Fazer Requisição POST
```javascript
fetch('http://localhost:3000/pessoa', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ nome: 'João', idade: 30 })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

### Fazer Requisição PUT
```javascript
fetch('http://localhost:3000/pessoa', {
  method: 'PUT',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ id: 1, nome: 'João Silva', idade: 31 })
})
  .then(res => res.json())
  .then(data => console.log(data));
```

### Fazer Requisição DELETE
```javascript
fetch('http://localhost:3000/pessoa/1', {
  method: 'DELETE'
})
  .then(res => res.json())
  .then(data => console.log(data));
```

## 🗄️ Trabalhar com Backend

### Adicionar Novo Endpoint

#### 1️⃣ Criar Service
```javascript
// Src/services/produtoService.js
export class ProdutoService {
  static async getAll() {
    // Lógica aqui
  }
}
```

#### 2️⃣ Criar Controller
```javascript
// Src/controller/produto.js
import { ProdutoService } from '../services/produtoService.js';

export async function getAllProdutos() {
  return await ProdutoService.getAll();
}
```

#### 3️⃣ Criar Rota
```javascript
// Src/routes/produtoRoutes.js
import express from 'express';
import { getAllProdutos } from '../controller/produto.js';
import { asyncHandler } from '../middleware/errorHandler.js';

const router = express.Router();

router.get('/', asyncHandler(async (req, res) => {
  const produtos = await getAllProdutos();
  res.json({ statusCode: 200, dados: produtos });
}));

export default router;
```

#### 4️⃣ Registrar Rota
```javascript
// Src/app.js
import produtoRoutes from './routes/produtoRoutes.js';
app.use('/produto', produtoRoutes);
```

## 🐛 Resolver Problemas Comuns

### Erro: "Cannot find module"
```bash
cd Api-node
npm install
```

### Erro: "Port already in use"
```bash
# Opção 1: Mudar porta em .env
PORT=3001

# Opção 2: Matar processo (Windows)
netstat -ano | findstr :3000
taskkill /PID <PID> /F
```

### CSS não está carregando
```html
<!-- Verifique o caminho -->
<link rel="stylesheet" href="css/pginicial.css">
<!-- Deve estar no diretório raiz -->
```

### JavaScript não funciona
```javascript
// Verifique se o script está no final do HTML
<script src="js/main.js"></script>
```

## 📝 Convenções

### Nomes de Arquivos
- CSS: `header.css` (kebab-case)
- JS: `form-validator.js` (kebab-case)
- HTML: `PaginaInicial.html` (PascalCase)

### Nomes de Variáveis
```javascript
// Variáveis: camelCase
const userName = 'João';
const userAge = 30;

// Classes: PascalCase
class FormValidator { }

// Constantes: UPPER_CASE
const API_URL = 'http://localhost:3000';
```

### Nomes de Classes CSS
```css
/* kebab-case */
.main-header { }
.form-input { }
.btn-primary { }
```

## 🚀 Comandos Úteis

### Backend
```bash
# Instalar dependências
npm install

# Iniciar desenvolvimento
npm run dev

# Listar portas ativas (Windows)
netstat -ano | findstr :3000
```

### Git
```bash
# Status
git status

# Adicionar tudo
git add .

# Commit
git commit -m "feat: descrição da mudança"

# Push
git push origin main

# Ver histórico
git log --oneline
```

## 📚 Referências Rápidas

### Cores do Projeto
- Ouro: `#d3ad7f` (principal)
- Preto: `#13131a` (escuro)
- Fundo: `#010103` (muito escuro)
- Branco: `#fff` (texto)

### Tamanhos de Fontes
- Base: `10px` (1rem = 10px)
- Pequeno: `1.6rem` (16px)
- Médio: `1.8rem` (18px)
- Grande: `4rem` (40px)
- Heading: `6rem` (60px)

### Breakpoints
- Mobile: até `480px`
- Tablet: `481px` a `768px`
- Desktop: acima de `769px`

## 💡 Boas Práticas

### ✅ Fazer
```javascript
// Bom: Comentário explicativo
const userName = getUserName();  // Obtém nome do usuário

// Bom: Função com responsabilidade única
function validateEmail(email) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

// Bom: Usar constantes
const MAX_AGE = 120;
if (age > MAX_AGE) { }
```

### ❌ Não Fazer
```javascript
// Ruim: Sem comentário
const un = getUserName();

// Ruim: Função faz muitas coisas
function handleForm() {
  validate();
  send();
  redirect();
}

// Ruim: Magic number
if (age > 120) { }
```

## 🎯 Checklist Antes de Commit

- [ ] Código funcionando
- [ ] Sem erros no console
- [ ] Responsivo em mobile
- [ ] Comentários explicativos
- [ ] Sem console.log desnecessário
- [ ] Variáveis nomeadas corretamente
- [ ] Sem arquivos temporários
- [ ] .env não foi incluído

---

**Aproveite o desenvolvimento!** 🚀

Para dúvidas, consulte:
- `README.md` - Documentação
- `GUIA_BOAS_PRATICAS.md` - Padrões
- `MAPA_VISUAL.md` - Estrutura
