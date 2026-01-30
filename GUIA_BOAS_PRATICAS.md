# Guia de Boas Práticas - Projeto Loja Café

## 1. Estrutura de Pastas

### ✅ Organização Atual
```
├── css/            → Todos os estilos CSS modulares
├── js/             → Scripts JavaScript separados por funcionalidade
├── assets/         → Imagens, ícones e arquivos estáticos
├── Api-node/       → Backend separado do frontend
│   ├── Src/
│   │   ├── services/     → Lógica de negócio
│   │   ├── controller/   → Controladores
│   │   ├── middleware/   → Middlewares
│   │   ├── routes/       → Rotas da API
│   │   └── constants/    → Constantes
│   ├── config/
│   └── package.json
```

## 2. CSS - Modularização

### ✅ Boas Práticas Implementadas

1. **Variáveis CSS** (`variables.css`)
   - Design tokens centralizados
   - Cores, fontes, espaçamentos
   - Facilita manutenção

2. **Reset** (`reset.css`)
   - Normaliza estilos entre navegadores
   - Base consistente

3. **Módulos Específicos**
   - `header.css` - Apenas estilos do header
   - `sections.css` - Seções principais
   - `forms.css` - Formulários

4. **Importação Centralizada** (`pginicial.css`)
   - Arquivo principal importa todos os módulos
   - Uma única tag `<link>` no HTML

### 💡 Como Adicionar Novos Estilos
```css
/* Criar novo arquivo: css/novo-modulo.css */
.novo-componente {
  padding: var(--spacing-md);
  color: var(--text-light);
  transition: var(--transition-smooth);
}

/* Adicionar importação em pginicial.css */
@import "novo-modulo.css";
```

## 3. JavaScript - Modularização

### ✅ Boas Práticas Implementadas

1. **Classes ES6**
   - Organizado e orientado a objetos
   - Fácil de manter

2. **Separação por Responsabilidade**
   - `navigation.js` - Menu mobile
   - `animations.js` - Animações
   - `form-validator.js` - Validação

3. **Inicialização Centralizada**
   - `main.js` - Inicia todos os módulos
   - `DOMContentLoaded` - Espera o DOM pronto

### 💡 Como Adicionar Novo Módulo
```javascript
// Criar: js/novo-modulo.js
class NovoModulo {
  constructor() {
    this.init();
  }

  init() {
    // Inicialização
  }

  // Métodos
}

// Em main.js
document.addEventListener('DOMContentLoaded', () => {
  new NovoModulo();
});
```

## 4. API Node.js - Padrão MVC

### ✅ Boas Práticas Implementadas

1. **Separação de Responsabilidades**
   ```
   Request → Router → Controller → Service → Database
            ↓        ↑
          Middleware (Validação/Erro)
   ```

2. **Services** - Lógica de Negócio
   - Independente de HTTP
   - Reutilizável
   - Testável

3. **Controllers** - Orquestração
   - Recebe requisição
   - Valida dados
   - Retorna resposta

4. **Middlewares** - Tratamento Centralizado
   - Validação de entrada
   - Tratamento de erros
   - Logging

5. **Rotas** - Endpoints
   - Bem estruturados
   - RESTful
   - Documentados

### 💡 Como Adicionar Novo Endpoint

1. **Criar Serviço** (`Src/services/novoService.js`)
```javascript
export class NovoService {
  static async create(dados) {
    // Lógica
  }
}
```

2. **Usar no Controller** (`Src/controller/novo.js`)
```javascript
export async function createNovo(dados) {
  return await NovoService.create(dados);
}
```

3. **Criar Rota** (`Src/routes/novoRoutes.js`)
```javascript
router.post('/', validateNovo, asyncHandler(async (req, res) => {
  await createNovo(req.body);
  res.json({ status: 201, mensagem: 'Criado' });
}));
```

4. **Adicionar em app.js**
```javascript
app.use('/novo', novoRoutes);
```

## 5. Variáveis de Ambiente

### ✅ Segurança
- Arquivo `.env` nunca é commitado (está em `.gitignore`)
- Use `.env.example` como template
- Senhas e chaves secretas ficam privadas

### 📝 Como Usar
```javascript
// Carregar variáveis
import dotenv from 'dotenv';
dotenv.config();

// Usar
const port = process.env.PORT || 3000;
```

## 6. Tratamento de Erros

### ✅ Centralizado
```javascript
// Middleware trata todos os erros
app.use(errorHandler);

// Async/await wrapper captura erros
export const asyncHandler = (fn) => {
  return (req, res, next) => {
    Promise.resolve(fn(req, res, next)).catch(next);
  };
};
```

## 7. Validação de Dados

### ✅ Frontend + Backend
- **Frontend**: Feedback imediato ao usuário
- **Backend**: Garantir integridade dos dados

```javascript
// Frontend
class FormValidator {
  validateInput(input) {
    // Validar antes de enviar
  }
}

// Backend
export const validatePessoa = (req, res, next) => {
  const { nome, idade } = req.body;
  if (!nome || !idade) {
    return res.status(400).json({ erro: 'Campos obrigatórios' });
  }
  next();
};
```

## 8. Responsividade

### ✅ Mobile-First
```css
/* Base (mobile) */
.elemento {
  font-size: 1.6rem;
}

/* Tablet e acima */
@media (min-width: 769px) {
  .elemento {
    font-size: 1.8rem;
  }
}
```

### 📱 Breakpoints
- **Mobile**: até 480px
- **Tablet**: 481px a 768px
- **Desktop**: acima de 769px

## 9. Nomenclatura

### ✅ Convenções
- **CSS Classes**: kebab-case (`.main-header`)
- **JavaScript**: camelCase (`mainHeader`)
- **Arquivos**: kebab-case (`form-validator.js`)
- **Funções**: camelCase (`createTable()`)
- **Classes**: PascalCase (`FormValidator`)
- **Constantes**: UPPER_CASE (`DEFAULT_PORT`)

## 10. Commits Git

### ✅ Boas Mensagens
```
feat: adicionar nova seção de produtos
fix: corrigir menu mobile em Safari
docs: atualizar README com instruções
refactor: reorganizar estrutura CSS
chore: atualizar dependências
```

## 11. Performance

### ✅ Otimizações
- CSS modular (carrega apenas o necessário)
- JavaScript modular (lazy loading possível)
- Minificar em produção
- Otimizar imagens
- Cache de banco de dados

## 12. Segurança

### ✅ Implementado
- Validação de entrada (frontend e backend)
- Tratamento de erros (não expõe detalhes sensíveis)
- `.env` para dados sensíveis
- `.gitignore` para arquivos privados
- Prepared statements (previne SQL injection)

## 13. Testabilidade

### ✅ Padrão
- Serviços independentes (fácil de testar)
- Sem lógica em controllers
- Funções puras quando possível

## 14. Documentação

### ✅ Incluído
- JSDoc em funções importantes
- Comentários explicando lógica complexa
- README.md com instruções
- Exemplos de API endpoints

## 🚀 Próximas Melhorias

1. **Testes Automatizados**
   - Unit tests (Jest)
   - Integration tests

2. **Autenticação**
   - JWT tokens
   - Proteção de rotas

3. **Logging**
   - Morgan (logs de requisições)
   - Winston (logs estruturados)

4. **Documentação API**
   - Swagger/OpenAPI

5. **Deployment**
   - Docker
   - CI/CD pipeline
   - Variáveis de ambiente por ambiente

6. **Performance**
   - Compressão Gzip
   - HTTP/2
   - CDN para assets

## 📚 Referências

- [Clean Code](https://www.goodreads.com/book/show/3735293-clean-code)
- [The Twelve-Factor App](https://12factor.net/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [Express.js Best Practices](https://expressjs.com/en/advanced/best-practice-security.html)
