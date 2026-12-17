# Pokédex

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Sass](https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white)](https://sass-lang.com/)
[![PokéAPI](https://img.shields.io/badge/Pok%C3%A9API-2A75BB?style=for-the-badge&logo=pokemon&logoColor=FFCB05)](https://pokeapi.co/)
[![Jest](https://img.shields.io/badge/Jest-C21325?style=for-the-badge&logo=jest&logoColor=white)](https://jestjs.io/)

Pokédex completa em React para explorar, comparar e favoritar Pokémon, consumindo a **PokéAPI** e com autenticação e persistência de dados via **Firebase** (Google Auth + Firestore), escrita em **TypeScript** com gerenciamento de estado em **Redux Toolkit** e estilização em **Sass**.

> 🎓 Projeto de estudo e portfólio - SPA front-end com login social, lista personalizada e comparação entre Pokémon.

## 🖼️ Screenshots

| Busca | Detalhes |
|-------|----------|
| ![Busca](./app_screenshots/1.png) | ![Detalhes](./app_screenshots/2.png) |

| Evolução | Resultados |
|----------|------------|
| ![Evolução](./app_screenshots/3.png) | ![Resultados](./app_screenshots/4.png) |

---

## 🌟 Destaques da Implementação

- ⚛️ **React 18 + TypeScript** - Componentização e tipagem estática
- 🔄 **Redux Toolkit** - Estado global com slices e thunks assíncronos (`createAsyncThunk`)
- 🔐 **Autenticação com Google** - Firebase Authentication (popup)
- ☁️ **Persistência de favoritos** - Cloud Firestore por usuário
- 🔒 **Regras de segurança do Firestore** - Cada usuário acessa apenas seus dados
- 🌱 **Variáveis de ambiente** - Credenciais fora do código (`.env` + `.env.example`)
- 🎨 **Design responsivo** - Sass organizado por camadas (base, components, pages, sections)
- 🌈 **Cores dinâmicas** - Paleta extraída das artes dos Pokémon com `extract-colors`
- 🖼️ **2.826 sprites locais** - Imagens normais e shiny embarcadas no projeto
- 📜 **Infinite scroll** - Listagem contínua com `react-infinite-scroll-component`
- 🔍 **Busca com debounce** - Filtro por nome otimizado (300 ms)
- ⚔️ **Comparação** - Fila com até 2 Pokémon simultâneos
- 🔔 **Feedback visual** - Toasts com `react-toastify` e loaders animados
- ⚡ **Code splitting** - Rotas carregadas sob demanda com `React.lazy` + `Suspense`
- 🧪 **Testes automatizados** - Jest + Testing Library

---

## 📋 Sobre o Projeto

Pokédex desenvolvida para praticar e demonstrar boas práticas de front-end moderno:

- ✅ **TypeScript** em toda a base de código
- ✅ **Organização por responsabilidade** (`app`, `components`, `pages`, `sections`, `utils`, `scss`)
- ✅ **Estado previsível** com Redux Toolkit
- ✅ **Integração com APIs externas** (PokéAPI + Firebase)
- ✅ **Estilização escalável** com Sass organizado por contexto
- ✅ **Build otimizado** com lazy loading por rota
- ✅ **Configuração por ambiente** com variáveis `REACT_APP_*`
- ✅ **Testes de regressão** para a camada de estado

---

## 🚀 Tecnologias

### Core
- **Frontend**: React 18 + TypeScript 5.9
- **State Management**: Redux Toolkit 1.9 + React Redux 8
- **Routing**: React Router DOM 6
- **HTTP Client**: Axios
- **Backend as a Service**: Firebase 9 (Auth + Firestore)
- **Styles**: Sass (SCSS)
- **Dados**: PokéAPI

### Architecture & Patterns
- **Arquitetura**: SPA em camadas de front-end (apresentação, estado, acesso a dados)
- **State**: Redux Toolkit (slices + thunks)
- **Testing**: Jest + React Testing Library
- **Code Quality**: ESLint (preset React App) + TypeScript strict

### Tooling
- **Build**: `react-scripts` 5 (Webpack)
- **Env**: `.env` / `.env.example` (dotenv nativo do CRA)
- **Deploy**: Hospedagem estática com fallback de SPA (Netlify-ready: `_redirects` + `_headers`)

---

## 📋 Funcionalidades

### ✅ Busca
- Listagem aleatória inicial de Pokémon
- Busca por nome com debounce de 300 ms
- Grade de cards com nome, sprite e tipos

### ✅ Detalhes do Pokémon
- Abas de conteúdo: **Descrição**, **Evolução**, **Locais de captura** e **Movimentos**
- Estatísticas (HP, ataque, defesa, velocidade etc.)
- Ícones de tipo dedicados
- Cores do tema derivadas da arte do Pokémon
- Suporte a formas/variantes (usa a espécie base para evolução e imagem)

### ✅ Comparação
- Fila de comparação com até **2 Pokémon**
- Painéis lado a lado com tipos, forças, fraquezas, resistências e vulnerabilidades

### ✅ Minha Lista
- Login com Google
- Adicionar/remover Pokémon favoritos
- Lista sincronizada por usuário no Firestore
- Feedback de sucesso/erro em cada operação

### ✅ Experiência
- Rotas com carregamento preguiçoso (`lazy`)
- Toasts de feedback (login, logout, favoritos)
- Layout responsivo com fundo animado e navbar com indicador de seção

---

## 🏗️ Arquitetura da Solução

O projeto é uma **SPA (Single Page Application)** organizada em **camadas de front-end** - não implementa Clean Architecture/DDD de back-end; a separação é por responsabilidade dentro do cliente React:

```
┌───────────────────────────────────────────────────────┐
│               1-PRESENTATION (React)                  │
│  ┌─────────────────────────────────────────────────┐  │
│  │   pages  →  sections  →  components  (UI/TSX)    │  │
│  └─────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────┐  │
│  │                2-STATE (Redux Toolkit)          │  │
│  │   ┌──────────────────┐  ┌───────────────────┐   │  │
│  │   │    AppSlice      │  │   PokemonSlice    │   │  │
│  │   │ UI, user, toasts │  │ dados, fila, lista│   │  │
│  │   └──────────────────┘  └───────────────────┘   │  │
│  └─────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────┐  │
│  │          3-DATA ACCESS (async thunks)           │  │
│  │   Axios → PokéAPI     Firebase SDK → Auth/Firestore │
│  └─────────────────────────────────────────────────┘  │
│  ┌─────────────────────────────────────────────────┐  │
│  │            4-STYLING (Sass/SCSS)                │  │
│  │        base · components · pages · sections     │  │
│  └─────────────────────────────────────────────────┘  │
└───────────────────────────────────────────────────────┘
```

### Detalhamento das Camadas

**1-Presentation**
- `pages/` - telas roteadas (`Search`, `MyList`, `Compare`, `About`, `Pokemon`)
- `pages/Pokemon/` - abas de detalhe (`Description`, `Evolution`, `Locations`, `CapableMoves`)
- `sections/` - estrutura de layout (`Navbar`, `Footer`, `Wrapper`)
- `components/` - peças reutilizáveis (`PokemonCardGrid`, `Info`, `CompareContainer`, `Login`, `Loader`, `Background`, `PokemonContainer`)

**2-State**
- `app/store.ts` - configuração da store
- `app/slices/` - `AppSlice` (UI) e `PokemonSlice` (domínio)
- `app/hooks.ts` - hooks tipados (`useAppDispatch` / `useAppSelector`)

**3-Data Access**
- `app/reducers/` - thunks que conversam com PokéAPI (Axios) e Firestore
- `utils/firebaseConfig.ts` - inicialização do Firebase via variáveis de ambiente

**4-Styling**
- SCSS modular por contexto, com import central em `src/scss/index.scss`

### Estrutura de Diretórios

```
src/
├── app/                     # Estado global (Redux)
│   ├── reducers/            # Thunks assíncronos (PokéAPI + Firestore)
│   ├── slices/              # AppSlice, PokemonSlice (+ teste)
│   ├── hooks.ts             # Hooks tipados
│   └── store.ts             # Configuração da store
├── assets/                  # Sprites (default/shiny), ícones de tipos e imagens
├── components/              # Componentes reutilizáveis
├── pages/                   # Páginas da aplicação
│   └── Pokemon/             # Abas de detalhes
├── scss/                    # Estilos modulares
│   ├── base/                # Reset, variáveis e regras globais
│   ├── components/          # Estilos por componente
│   ├── pages/               # Estilos por página
│   ├── sections/            # Navbar, Footer e Wrapper
│   └── utils/               # Variáveis e utilitários
├── sections/                # Layout estrutural
└── utils/                   # Constantes, tipos, helpers, debounce e Firebase
```

---

## 🔄 Fluxo de Dados

```
PokéAPI / Firestore
       │
       ▼
async thunks (app/reducers/*)
       │  fulfilled / rejected
       ▼
slices (AppSlice / PokemonSlice)
       │
       ▼
hooks tipados (useAppSelector)
       │
       ▼
pages / components
```

Os dados de Pokémon são carregados sob demanda; a lista completa é obtida uma única vez e filtrada localmente na busca. Favoritos são gravados no Firestore vinculados ao e-mail do usuário autenticado.

---

## 🔥 Firebase & Autenticação

### Variáveis de Ambiente

As credenciais são lidas de variáveis de ambiente em `src/utils/firebaseConfig.ts`. Copie o arquivo de exemplo e preencha com as credenciais do seu projeto Firebase:

```bash
cp .env.example .env
```

```env
REACT_APP_FIREBASE_API_KEY=
REACT_APP_FIREBASE_AUTH_DOMAIN=
REACT_APP_FIREBASE_PROJECT_ID=
REACT_APP_FIREBASE_STORAGE_BUCKET=
REACT_APP_FIREBASE_MESSAGING_SENDER_ID=
REACT_APP_FIREBASE_APP_ID=
REACT_APP_FIREBASE_MEASUREMENT_ID=
```

> O arquivo `.env` não é versionado. Em produção, configure as mesmas variáveis no ambiente de deploy. Variáveis `REACT_APP_*` são embarcadas no bundle em tempo de build.

### Serviços Utilizados

- **Authentication** - login com provedor Google (`signInWithPopup`)
- **Cloud Firestore** - persistência das coleções abaixo

### Modelo de Dados (Firestore)

```
users/{docId}
├── uid:   string   # uid do Firebase Auth
└── email: string

pokemonList/{docId}
├── email:  string  # dono do favorito
└── pokemon:
    ├── id:    number
    ├── name:  string
    └── types: string[]
```

### Regras de Segurança (`firestore.rules`)

```
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /users/{userId} {
      allow read: if request.auth != null && request.auth.uid == resource.data.uid;
      allow create: if request.auth != null
        && request.auth.uid == request.resource.data.uid
        && request.resource.data.email == request.auth.token.email;
      allow update, delete: if false;
    }

    match /pokemonList/{docId} {
      allow read, delete: if request.auth != null
        && resource.data.email == request.auth.token.email;
      allow create: if request.auth != null
        && request.resource.data.email == request.auth.token.email;
      allow update: if false;
    }
  }
}
```

### Como Publicar as Regras

```bash
# Opção 1 - CLI (firebase.json e .firebaserc já configurados)
npm install -g firebase-tools
firebase login
firebase deploy --only firestore:rules

# Opção 2 - Console
# Firestore Database → aba Rules → colar firestore.rules → Publish
```

### Configuração no Console do Firebase

1. Criar o projeto e o app Web
2. **Authentication** → habilitar o provedor **Google**
3. **Firestore Database** → criar o banco e publicar as regras
4. Copiar o `firebaseConfig` para o `.env`

---

## 🌐 Deploy & Hospedagem

O build gera uma pasta estática (`build/`) e o projeto já inclui os arquivos de configuração para hospedagem:

- `public/_redirects` - `/* /index.html 200` (fallback de SPA: qualquer rota cai no `index.html`)
- `public/_headers` - `Cross-Origin-Opener-Policy: same-origin-allow-popups` (necessário para o popup do Firebase Auth)

```bash
npm run build
# publicar a pasta build/ no provedor (ex.: Netlify)
```

Lembre de cadastrar as variáveis `REACT_APP_FIREBASE_*` no painel do provedor e adicionar o domínio em **Authentication → Authorized domains** no Firebase.

---

## 🖥️ Como Executar

```bash
# Instalar dependências
npm install

# Ambiente de desenvolvimento (http://localhost:3000)
npm start

# Executar testes (Jest + Testing Library)
npm test

# Build de produção (pasta build/)
npm run build
```

### Ajustes de compatibilidade

- `typescript@5.9` com `react-scripts@5`: o `.npmrc` define `legacy-peer-deps=true` e o `package.json` fixa `fork-ts-checker-webpack-plugin@^6.5.3` via `overrides` (correção do crash com TS 5 no dev server)
- O `.vscode/settings.json` aponta o editor para o TypeScript do workspace, garantindo a mesma versão do `tsconfig`

---

## 📚 Documentação da Aplicação

### Rotas

| Rota | Página | Descrição |
|------|--------|-----------|
| `/search` | Search | Busca e grade de Pokémon |
| `/pokemon/:id` | Pokemon | Detalhes com abas |
| `/compare` | Compare | Comparação entre 2 Pokémon |
| `/list` | My List | Favoritos (requer login) |
| `/about` | About | Sobre o desenvolvedor |
| `*` | - | Redireciona para `/pokemon/1` |

### Endpoints da PokéAPI utilizados

| Recurso | Uso |
|---------|-----|
| `/pokemon` | Lista, detalhes, movimentos, tipos e stats |
| `/pokemon-species` | Descrição, evolução, variedades e locais |
| `/evolution-chain` | Árvore de evoluções |
| `/location-area` | Locais de captura |

### Exemplo de Requisição

```http
GET https://pokeapi.co/api/v2/pokemon/94

Response: {
  "id": 94,
  "name": "gengar",
  "species": { "name": "gengar", "url": "https://pokeapi.co/api/v2/pokemon-species/94/" },
  "types": [{ "type": { "name": "ghost" } }, { "type": { "name": "poison" } }],
  "stats": [{ "base_stat": 60, "stat": { "name": "hp" } }, ...]
}
```

---

## 🏗️ Padrões de Código

### Organização do estado

- **`AppSlice`** - estado de UI: loading, usuário autenticado, toasts e aba atual do Pokémon
- **`PokemonSlice`** - dados de domínio: lista completa, Pokémon exibidos, fila de comparação, favoritos e Pokémon atual

### Thunks assíncronos

Os acessos externos ficam isolados em `app/reducers/`:

```
getInitialPokemonData.ts       # lista completa da PokéAPI
getPokemonsData.ts             # detalhes de um conjunto de Pokémon
getUserPokemons.ts             # favoritos do usuário (Firestore)
addPokemonToList.ts            # adicionar favorito
removePokemonFromUserList.ts   # remover favorito
```

### Tratamento de erros

- Thunks de escrita **propagam o erro** (não mascaram falhas do banco)
- A UI usa `unwrap()` + `try/catch` e mostra toast de sucesso apenas quando a operação concluiu
- Falhas de carregamento de Pokémon exibem toast e interrompem o loader

### Estilos

O SCSS é dividido por responsabilidade (base, components, pages, sections, utils), com variáveis compartilhadas e import central em `src/scss/index.scss`.

### Testes

```bash
npm test
```

- `src/app/slices/PokemonSlice.test.ts` - garante que a remoção da lista remove apenas o Pokémon solicitado e não altera o estado para ids desconhecidos

---

## 🤝 Contribuindo

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou pull requests.

---

## 📊 Métricas do Projeto

| Métrica | Valor |
|---------|-------|
| **Arquivos TypeScript** (`.ts`/`.tsx`) | 40 |
| **Arquivos SCSS** | 27 |
| **Sprites de Pokémon** | 2.826 (1.504 default + 1.322 shiny) |
| **Ícones de tipos** | 18 |
| **Páginas** | 5 (+ 4 abas de detalhe) |
| **Componentes reutilizáveis** | 7 |
| **Seções de layout** | 3 |
| **Slices Redux** | 2 |
| **Thunks assíncronos** | 5 |
| **Rotas** | 6 |
| **Suítes de teste** | 1 (2 casos) |
| **Variáveis de ambiente** | 7 |

---

## 🎓 Conceitos Aplicados

- **Componentização** - UI quebrada em componentes pequenos e reutilizáveis
- **Single Page Application** - navegação por `react-router-dom`
- **State Management** - Redux Toolkit com slices tipadas
- **Async Thunks** - orquestração de requisições assíncronas
- **Custom Hooks** - hooks tipados para acessar a store
- **Code Splitting** - `React.lazy` por rota
- **Autenticação Social** - OAuth via Firebase
- **Persistência NoSQL** - Firestore por usuário
- **Security Rules** - autorização por usuário no banco
- **Environment Configuration** - credenciais via `.env`
- **Sass Architecture** - separação por camadas
- **TypeScript Strict** - tipagem forte em toda a aplicação
- **SPA Fallback** - redirecionamento de rotas no deploy
- **Unit Testing** - Jest + Testing Library

---

## 📝 Licença

MIT

---

Desenvolvido por **Thiago Camilo Nonato Wenceslau**.
