# Loja Café - Projeto Web

Uma aplicação web completa para uma loja de café, com frontend responsivo e API Node.js robusta.

## 📁 Estrutura do Projeto

```
LojaCafé/
├── css/                    # Estilos CSS modulares
│   ├── variables.css       # Variáveis de design (cores, fontes, espaçamentos)
│   ├── reset.css           # Reset e estilos base
│   ├── header.css          # Estilos do header e navegação
│   ├── sections.css        # Estilos das seções principais
│   ├── forms.css           # Estilos de formulários
│   ├── pginicial.css       # Arquivo principal que importa todos os módulos
│   └── style.css           # Estilos para páginas de login/cadastro
│
├── js/                     # Scripts JavaScript modulares
│   ├── main.js             # Arquivo principal
│   ├── navigation.js       # Lógica de navegação mobile
│   ├── animations.js       # Animações de scroll
│   ├── form-validator.js   # Validação de formulários
│
├── assets/                 # Arquivos estáticos (imagens, ícones)
│
├── PaginaInicial.html      # Página inicial
├── PaginaLogin.html        # Página de login
├── PaginaCadastro.html     # Página de cadastro
│
├── Api-node/               # Backend em Node.js
│   ├── Src/
│   │   ├── app.js          # Arquivo principal da API
│   │   ├── configDB.js     # Configuração do banco de dados
│   │   ├── constants/      # Constantes da aplicação
│   │   │   └── messages.js # Mensagens de sucesso e erro
│   │   ├── controller/     # Controllers (controllers de requisições)
│   │   │   └── pessoa.js
│   │   ├── middleware/     # Middlewares
│   │   │   ├── errorHandler.js  # Tratamento centralizado de erros
│   │   │   └── validators.js    # Validações de input
│   │   ├── routes/         # Rotas da API
│   │   │   └── pessoaRoutes.js
│   │   ├── services/       # Serviços (lógica de negócio)
│   │   │   └── pessoaService.js
│   │   └── database.db     # Banco de dados SQLite
│   │
│   ├── package.json        # Dependências do Node.js
│   ├── .env.example        # Exemplo de variáveis de ambiente
│   └── README.md           # Documentação da API
│
├── .gitignore              # Arquivos ignorados pelo Git
└── README.md               # Este arquivo
```

## 🚀 Começando

### Frontend

1. Abra `PaginaInicial.html` no navegador
2. A estrutura CSS está modularizada em arquivos separados
3. Os scripts JavaScript estão em módulos separados

### Backend (API)

1. Entre na pasta `Api-node/`:
```bash
cd Api-node
```

2. Instale as dependências:
```bash
npm install
```

3. Crie um arquivo `.env` baseado em `.env.example`:
```bash
cp .env.example .env
```

4. Inicie o servidor:
```bash
npm run dev
```

A API estará rodando em `http://localhost:3000`

## 🏗️ Arquitetura

### Frontend
- **CSS Modular**: Cada aspecto visual tem seu arquivo CSS
- **JavaScript Modular**: Funcionalidades divididas em módulos
- **Responsivo**: Mobile-first com breakpoints em 768px e 480px

### Backend (MVC Pattern)
- **Models**: Definidos no banco de dados
- **Views**: Rotas retornam JSON
- **Controllers**: Orquestram as requisições
- **Services**: Contêm a lógica de negócio
- **Middlewares**: Validação e tratamento de erros

## 🔌 API Endpoints

### GET `/pessoa` - Listar todas as pessoas
```bash
curl http://localhost:3000/pessoa
```

### GET `/pessoa/:id` - Obter uma pessoa por ID
```bash
curl http://localhost:3000/pessoa/1
```

### POST `/pessoa` - Criar uma nova pessoa
```bash
curl -X POST http://localhost:3000/pessoa \
  -H "Content-Type: application/json" \
  -d '{"nome": "João", "idade": 30}'
```

### PUT `/pessoa` - Atualizar uma pessoa
```bash
curl -X PUT http://localhost:3000/pessoa \
  -H "Content-Type: application/json" \
  -d '{"id": 1, "nome": "João Silva", "idade": 31}'
```

### DELETE `/pessoa/:id` - Deletar uma pessoa
```bash
curl -X DELETE http://localhost:3000/pessoa/1
```

## 🎨 Variáveis CSS

As variáveis de design estão definidas em `css/variables.css`:

```css
--primary-color: #d3ad7f      /* Cor principal */
--dark-bg: #010103            /* Fundo escuro */
--dark-secondary: #13131a     /* Fundo secundário */
--text-light: #fff            /* Texto claro */
--spacing-md: 1.5rem          /* Espaçamento médio */
/* ... mais variáveis */
```

## 📱 Responsividade

Breakpoints definidos:
- **Desktop**: Acima de 768px
- **Tablet**: 481px a 768px
- **Mobile**: Até 480px

## ⚙️ Dependências

### Frontend
- Roboto Font (Google Fonts)
- CSS Moderno
- JavaScript Vanilla (ES6+)

### Backend
- Express.js
- SQLite3
- Nodemon (desenvolvimento)

## 🔐 Validações

### Frontend
- Campos obrigatórios
- Validação de email
- Validação de senha (mínimo 6 caracteres)
- Validação de telefone

### Backend
- Validação de campos obrigatórios
- Validação de tipos de dados
- Tratamento centralizado de erros

## 📝 Boas Práticas Implementadas

✅ **Código Modular**: Cada componente tem responsabilidade única
✅ **Separação de Responsabilidades**: Frontend e Backend bem separados
✅ **CSS Variáveis**: Facilita manutenção e mudanças de tema
✅ **Middlewares**: Tratamento centralizado de erros e validações
✅ **Rotas Organizadas**: Endpoints bem estruturados
✅ **Documentação**: Comentários no código explicando funcionalidades
✅ **Responsivo**: Funciona em todos os tamanhos de tela
✅ **.gitignore**: Arquivos sensíveis não são commitados

## 🔧 Variáveis de Ambiente

Crie um arquivo `.env` na pasta `Api-node/`:

```
NODE_ENV=development
PORT=3000
DATABASE_PATH=./database.db
LOG_LEVEL=info
CORS_ORIGIN=http://localhost:3000
```

## 🐛 Troubleshooting

### Erro: "Cannot find module"
```bash
npm install
```

### Erro: "Port already in use"
Mude a porta no `.env` ou mate o processo usando a porta 3000

### Erro: "Database locked"
Feche todas as conexões de banco de dados abertas

## 📚 Referências

- [Express.js Documentation](https://expressjs.com/)
- [MDN Web Docs](https://developer.mozilla.org/)
- [CSS Tricks](https://css-tricks.com/)

## 📄 Licença

Este projeto é fornecido como está para fins educacionais.

## 👨‍💻 Autor

Projeto desenvolvido como exemplo de boas práticas em desenvolvimento web.
