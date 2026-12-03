# GGHub

O **GGHub** é uma aplicação web Full Stack desenvolvida para descoberta, organização e avaliação de jogos gratuitos.

O sistema consome dados da API pública **FreeToGame** e permite que usuários cadastrados pesquisem jogos, visualizem informações detalhadas, adicionem jogos aos favoritos e registrem avaliações pessoais.

## Projeto publicado

A aplicação está disponível online nos seguintes endereços:

- **Frontend:** https://gghub-frontend.onrender.com
- **Backend:** https://gghub-backend.onrender.com/api/
- **Repositório:** https://github.com/rssnt/GGHub

> Como os serviços utilizam o plano gratuito do Render, o primeiro acesso pode levar alguns segundos enquanto o servidor é iniciado.

## Funcionalidades

- Cadastro de usuários
- Login e logout
- Catálogo de jogos gratuitos
- Pesquisa de jogos pelo nome
- Visualização dos detalhes de cada jogo
- Adição de jogos aos favoritos
- Listagem dos jogos favoritos do usuário
- Remoção de jogos dos favoritos
- Avaliação de jogos com nota de 0 a 5
- Comentário pessoal sobre jogos favoritos
- Página de perfil do usuário
- Exibição da quantidade de jogos favoritos
- Persistência dos dados em banco SQLite
- Comunicação assíncrona entre frontend e backend

## CRUD implementado

O CRUD foi implementado utilizando a lista de jogos favoritos.

- **Create:** adicionar um jogo aos favoritos
- **Read:** consultar os favoritos do usuário
- **Update:** alterar a nota e o comentário de um favorito
- **Delete:** remover um jogo dos favoritos

## Tecnologias utilizadas

### Frontend

- React
- Vite
- React Router DOM
- Axios
- JavaScript
- HTML
- CSS

### Backend

- Python
- Django
- Django REST Framework
- Django CORS Headers
- SQLite

### API externa

- FreeToGame API

## Arquitetura do projeto

O GGHub foi dividido em duas partes principais:

- **Frontend:** aplicação React responsável pela interface e interação com o usuário
- **Backend:** API REST desenvolvida com Django REST Framework

O frontend se comunica com o backend por meio de requisições HTTP utilizando Axios.

O backend também armazena os dados dos usuários, favoritos, notas e comentários no banco SQLite.

## Estrutura do projeto

```text
GGHub/
├── backend/
│   ├── settings.py
│   ├── urls.py
│   ├── wsgi.py
│   └── asgi.py
│
├── core/
│   ├── migrations/
│   ├── models.py
│   ├── serializers.py
│   ├── urls.py
│   └── views.py
│
├── frontend/
│   ├── public/
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   ├── App.jsx
│   │   ├── App.css
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
├── manage.py
├── requirements.txt
├── README.md
└── .gitignore
```

## Pré-requisitos

Para executar o projeto, é necessário ter instalado:

- Python 3
- Node.js
- npm
- Git

## Como executar o projeto

### 1. Clonar o repositório

```bash
git clone URL_DO_REPOSITORIO
```

Entre na pasta do projeto:

```bash
cd GGHub
```

## Executando o backend

### 2. Criar o ambiente virtual

No Windows:

```powershell
python -m venv .venv
```

### 3. Ativar o ambiente virtual

```powershell
.\.venv\Scripts\Activate.ps1
```

Quando o ambiente estiver ativo, deverá aparecer algo parecido com:

```text
(.venv) PS C:\caminho\para\GGHub>
```

### 4. Instalar as dependências do backend

```powershell
pip install -r requirements.txt
```

### 5. Executar as migrações

```powershell
python manage.py migrate
```

### 6. Iniciar o servidor Django

```powershell
python manage.py runserver
```

O backend ficará disponível em:

```text
http://127.0.0.1:8000/
```

A API ficará disponível em:

```text
http://127.0.0.1:8000/api/
```

## Executando o frontend

Abra um segundo terminal e entre na pasta do frontend:

```powershell
cd frontend
```

### 7. Instalar as dependências do frontend

```powershell
npm install
```

### 8. Iniciar o frontend

```powershell
npm run dev
```

A aplicação ficará disponível em:

```text
http://localhost:5173/
```

## Rotas do frontend

```text
/             Página inicial
/login        Página de login
/register     Página de cadastro
/favorites    Página de favoritos
/profile      Página de perfil
/game/:id     Página de detalhes do jogo
```

## Rotas principais da API

### Verificar funcionamento da API

```http
GET /api/
```

### Cadastrar usuário

```http
POST /api/register/
```

Exemplo de corpo da requisição:

```json
{
  "username": "usuario",
  "email": "usuario@email.com",
  "password": "senha123"
}
```

### Realizar login

```http
POST /api/login/
```

Exemplo de corpo da requisição:

```json
{
  "username": "usuario",
  "password": "senha123"
}
```

### Listar favoritos

```http
GET /api/favorites/?user_id=1
```

### Adicionar favorito

```http
POST /api/favorites/add/
```

Exemplo de corpo da requisição:

```json
{
  "user": 1,
  "game_id": 516,
  "game_title": "Nome do jogo",
  "thumbnail": "https://exemplo.com/imagem.jpg",
  "genre": "Shooter",
  "platform": "PC (Windows)"
}
```

### Atualizar avaliação de um favorito

```http
PATCH /api/favorites/1/update/
```

Exemplo de corpo da requisição:

```json
{
  "rating": 5,
  "comment": "Gostei bastante deste jogo."
}
```

### Remover favorito

```http
DELETE /api/favorites/1/
```

## Banco de dados

O projeto utiliza o banco de dados SQLite.

As principais informações armazenadas são:

- Usuários cadastrados
- Jogos favoritos
- Nota dada pelo usuário
- Comentário sobre o jogo
- Data de criação do favorito

## API externa

O catálogo de jogos é carregado utilizando a API pública FreeToGame.

A API fornece informações como:

- Nome do jogo
- Imagem
- Gênero
- Plataforma
- Desenvolvedora
- Publicadora
- Data de lançamento
- Descrição
- Link oficial do jogo

## Componentes React

O frontend foi organizado utilizando componentes reutilizáveis.

Alguns dos principais componentes são:

- `Navbar`
- `Footer`
- `GameCard`
- `FavoriteEditor`

As páginas também foram separadas em componentes próprios:

- `Home`
- `Login`
- `Register`
- `Favorites`
- `Profile`
- `GameDetails`

## Serviços do frontend

As requisições HTTP foram organizadas em arquivos de serviço.

```text
src/services/
├── authService.js
├── backendApi.js
├── favoritesApi.js
└── gamesApi.js
```

- `authService.js`: cadastro, login, logout e recuperação do usuário
- `backendApi.js`: configuração do Axios para o backend Django
- `favoritesApi.js`: operações de CRUD dos favoritos
- `gamesApi.js`: comunicação com a API FreeToGame

## Validação do projeto

### Verificar o backend

Na pasta principal do projeto:

```powershell
python manage.py check
```

Resultado esperado:

```text
System check identified no issues (0 silenced).
```

### Verificar o frontend

Na pasta `frontend`:

```powershell
npm run lint
```

Para gerar a versão de produção:

```powershell
npm run build
```

A versão compilada será criada na pasta:

```text
frontend/dist
```

## Fluxo principal do sistema

1. O usuário cria uma conta
2. O usuário realiza login
3. O sistema carrega os jogos da API FreeToGame
4. O usuário pesquisa ou visualiza os jogos disponíveis
5. O usuário abre os detalhes de um jogo
6. O usuário adiciona o jogo aos favoritos
7. O favorito é salvo no backend Django
8. O usuário acessa a página de favoritos
9. O usuário adiciona uma nota e um comentário
10. A avaliação é salva no banco SQLite
11. O usuário pode editar a avaliação ou remover o favorito

## Conceitos aplicados

Durante o desenvolvimento foram utilizados os seguintes conceitos:

- Desenvolvimento Full Stack
- Componentização com React
- Rotas com React Router
- Gerenciamento de estado com React Hooks
- Consumo de API pública
- Requisições assíncronas
- API REST
- Serialização de dados
- CRUD
- Persistência em banco de dados
- Integração entre frontend e backend
- Controle de versão com Git e GitHub

## Melhorias futuras

Algumas funcionalidades que podem ser adicionadas futuramente:

- Autenticação utilizando tokens
- Recuperação de senha
- Edição dos dados do perfil
- Filtros por gênero e plataforma
- Paginação do catálogo
- Lista de jogos concluídos
- Lista de jogos que o usuário deseja jogar
- Avaliações públicas
- Comentários entre usuários
- Painel administrativo personalizado
- Testes automatizados

## Autor

Projeto acadêmico desenvolvido para as disciplinas de **Frameworks** e **Desenvolvimento Full Stack**.

**Aluno:** Rafael de Souza Santos  
**Curso:** Análise e Desenvolvimento de Sistemas  
**Instituição:** Senac RS