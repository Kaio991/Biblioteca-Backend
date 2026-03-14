# 📚 API de Gestão de Biblioteca

Uma API REST completa para gerenciamento de acervo literário, usuários e avaliações. Desenvolvida com foco em segurança, organização de código e relacionamentos de dados.

## 🚀 Funcionalidades
- **Autenticação:** Sistema de Login e Cadastro com senhas criptografadas (**Bcrypt**).
- **Segurança:** Proteção de rotas via **JWT** (JSON Web Tokens).
- **Níveis de Acesso (RBAC):** Diferenciação entre usuários `admin` (gerencia livros) e `leitor` (avalia livros).
- **Avaliações Dinâmicas:** Sistema de notas e comentários vinculados aos livros via referências no MongoDB.

## 🛠️ Tecnologias Utilizadas
- **Node.js** & **Express** (Servidor e Rotas)
- **MongoDB** & **Mongoose** (Banco de dados NoSQL e Modelagem)
- **JWT** (Segurança e Autorização)
- **Bcrypt** (Criptografia de dados sensíveis)

## 📁 Estrutura do Projeto
A arquitetura foi dividida seguindo o padrão MVC para facilitar a manutenção:
- `controllers/`: Lógica de negócio e comunicação com o banco.
- `models/`: Definição dos Schemas do MongoDB.
- `routes/`: Endpoints da aplicação.
- `middlewares/`: Filtros de segurança e validação de permissões.

## 🔧 Como Rodar o Projeto
1. Clone este repositório.
2. No terminal, execute `npm install` para baixar as dependências.
3. Crie um arquivo `.env` na raiz e configure:
   ```env
   DATABASE_URL=seu_link_do_mongodb
   SECRET=sua_chave_secreta_jwt