# Pokédex

[![React](https://img.shields.io/badge/React-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-007ACC?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![Redux Toolkit](https://img.shields.io/badge/Redux%20Toolkit-764ABC?style=for-the-badge&logo=redux&logoColor=white)](https://redux-toolkit.js.org/)
[![Firebase](https://img.shields.io/badge/Firebase-FFCA28?style=for-the-badge&logo=firebase&logoColor=black)](https://firebase.google.com/)
[![Sass](https://img.shields.io/badge/Sass-CC6699?style=for-the-badge&logo=sass&logoColor=white)](https://sass-lang.com/)
[![PokéAPI](https://img.shields.io/badge/Pok%C3%A9API-2A75BB?style=for-the-badge&logo=pokemon&logoColor=FFCB05)](https://pokeapi.co/)

Pokédex completa em React para explorar, comparar e favoritar Pokémon, consumindo a **PokéAPI** e com autenticação e persistência de dados via **Firebase** (Google Auth + Firestore), escrita em **TypeScript** com gerenciamento de estado em **Redux Toolkit** e estilização em **Sass**.

> Esta é uma demonstração de aplicação front-end com login social, listas personalizadas e comparação entre Pokémon.

![Screenshot da Pokédex](./app_screenshots/1.png)

## 🌟 Destaques da Implementação

- ⚛️ **React 18 + TypeScript** - Componentização e tipagem estática
- 🔄 **Redux Toolkit** - Estado global com slices e reducers assíncronos (`createAsyncThunk`)
- 🔐 **Autenticação com Google** - Firebase Authentication
- ☁️ **Persistência de favoritos** - Firestore (coleções `users` e `pokemonList`)
- 🎨 **Design responsivo** - Layout construído com Sass (SCSS modular por camadas)
- 🌈 **Cores dinâmicas** - Paleta extraída das artes dos Pokémon com `extract-colors`
- 🖼️ **2.826 sprites locais** - Imagens normais e shiny embarcadas no projeto
- 📜 **Infinite scroll** - Listagem contínua de Pokémon com `react-infinite-scroll-component`
- 🔍 **Busca com debounce** - Filtro por nome otimizado
- ⚔️ **Comparação** - Fila de comparação com até 2 Pokémon simultâneos
- 🔔 **Feedback visual** - Notificações com `react-toastify` e loaders animados
- ⚡ **Code splitting** - Rotas carregadas sob demanda com `React.lazy` + `Suspense`
- 📱 **PWA-ready** - Manifest e ícone configurados

---

## 📋 Sobre o Projeto

Pokédex desenvolvida para praticar e demonstrar boas práticas de front-end moderno:

- ✅ **TypeScript** em toda a base de código
- ✅ **Arquitetura em camadas** (`app`, `components`, `pages`, `sections`, `utils`, `scss`)
- ✅ **Estado previsível** com Redux Toolkit
- ✅ **Integração com APIs externas** (PokéAPI + Firebase)
- ✅ **Estilização escalável** com Sass organizado por contexto
- ✅ **Build otimizado** com lazy loading por rota

---

## 🚀 Tecnologias

### Core
- **Frontend**: React 18 + TypeScript 4.9
- **State Management**: Redux Toolkit + React Redux
- **Routing**: React Router DOM 6
- **HTTP Client**: Axios
- **Backend as a Service**: Firebase 9 (Auth + Firestore)
- **Styles**: Sass (SCSS)
- **Dados**: PokéAPI
- **Extras**: `react-icons`, `react-toastify`, `react-infinite-scroll-component`, `extract-colors`, `web-vitals`

### Tooling
- **Build**: `react-scripts` (Webpack configurado)
- **Linters**: ESLint (preset React App)
- **Tipagem**: TypeScript + `@types/*`

---

## 📋 Funcionalidades

### ✅ Busca
- Listagem aleatória inicial de Pokémon
- Busca por nome com debounce de 300 ms
- Grade de cards com nome, número e artwork

### ✅ Detalhes do Pokémon
- Abas de conteúdo: **Descrição**, **Evolução**, **Locais de captura** e **Movimentos**
- Estatísticas (HP, ataque, defesa, velocidade etc.)
- Indicador de tipo com ícones dedicados
- Alternância entre sprite normal e shiny
- Cores do card derivadas da imagem do Pokémon

### ✅ Comparação
- Fila de comparação com até **2 Pokémon**
- Painéis lado a lado com estatísticas e tipos

### ✅ Minha Lista
- Login com Google
- Favoritar/desfavoritar Pokémon
- Lista sincronizada por usuário no Firestore

### ✅ Experiência
- Rotas com carregamento preguiçoso (`lazy`)
- Toasts de feedback (login, logout, favoritos)
- Layout responsivo com fundo animado e navbar com indicador de seção

---

## 🏗️ Arquitetura da Solução

```
┌───────────────────────────────────────────────┐
│                React + TypeScript             │
│  ┌─────────────────────────────────────────┐  │
│  │            Redux Toolkit Store          │  │
│  │  ┌───────────────┐  ┌───────────────┐   │  │
│  │  │  AppSlice     │  │ PokemonSlice  │   │  │
│  │  │  UI / user    │  │ dados / fila  │   │  │
│  │  └───────────────┘  └───────────────┘   │  │
│  └─────────────────────────────────────────┘  │
│         │                    │                │
│   ┌─────┴─────┐        ┌─────┴─────┐          │
│   │ PokéAPI   │        │ Firebase  │          │
│   │ (Axios)   │        │ Auth + DB │          │
│   └───────────┘        └───────────┘          │
└───────────────────────────────────────────────┘
```

### Estrutura de Diretórios

```
src/
├── app/                 # Estado global (Redux)
│   ├── reducers/        # Thunks assíncronos (PokéAPI + Firestore)
│   ├── slices/          # AppSlice e PokemonSlice
│   ├── hooks.ts         # Hooks tipados (useAppDispatch/useAppSelector)
│   └── store.ts         # Configuração da store
├── assets/              # Sprites (default/shiny), ícones de tipos e imagens
├── components/          # Componentes reutilizáveis (Cards, Loader, Login...)
├── pages/               # Páginas da aplicação (Search, My List, Compare, About...)
│   └── Pokemon/         # Abas de detalhes (Description, Evolution, Locations, Moves)
├── scss/                # Estilos modulares
│   ├── base/            # Reset, variáveis e regras globais
│   ├── components/      # Estilos por componente
│   ├── pages/           # Estilos por página
│   ├── sections/        # Navbar, Footer e Wrapper
│   └── utils/           # Variáveis e utilitários
├── sections/            # Layout estrutural (Navbar, Footer, Wrapper)
└── utils/               # Constantes, tipos, helpers, debounce e Firebase config
```

---

## 🔄 Fluxo de Dados

```
PokéAPI / Firestore
       │
       ▼
async thunks (app/reducers/*)
       │  fulfilled
       ▼
slices (AppSlice / PokemonSlice)
       │
       ▼
hooks tipados (useAppSelector)
       │
       ▼
pages / components
```

Os dados de Pokémon são carregados sob demanda; a lista completa é obtida uma única vez e filtrada localmente na busca. Favoritos são gravados no Firestore vinculados ao `uid` do usuário autenticado.

---

## ⚙️ Configuração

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

O app utiliza:
- **Authentication** - login com provedor Google
- **Firestore** - coleções `users` e `pokemonList`

> O arquivo `.env` não é versionado. Em produção, configure as mesmas variáveis no ambiente de deploy (ex.: Netlify). Variáveis `REACT_APP_*` são embarcadas no bundle em tempo de build.

### PokéAPI

As rotas consumidas estão centralizadas em `src/utils/constants.ts`:

```ts
export const pokemonAPI = "https://pokeapi.co/api/v2";
```

---

## 🖥️ Como Executar

```bash
# Instalar dependências
npm install

# Ambiente de desenvolvimento (http://localhost:3000)
npm start

# Executar testes
npm test

# Build de produção (pasta build/)
npm run build
```

### Deploy

O projeto inclui `public/_redirects` (`/* /index.html 200`), pronto para hospedagem estática com fallback de SPA (ex.: Netlify).

---

## 📚 Rotas da Aplicação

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

---

## 🏗️ Padrões de Código

### Organização do estado

- **`AppSlice`** - estado de UI: loading, usuário autenticado, toasts e aba atual do Pokémon
- **`PokemonSlice`** - dados de domínio: lista completa, Pokémon exibidos, fila de comparação, favoritos e Pokémon atual

### Thunks assíncronos

Os acessos externos ficam isolados em `app/reducers/`:

```
getInitialPokemonData.ts   # lista completa da PokéAPI
getPokemonsData.ts         # detalhes de um conjunto de Pokémon
getUserPokemons.ts         # favoritos do usuário (Firestore)
addPokemonToList.ts        # adicionar favorito
removePokemonFromUserList.ts # remover favorito
```

### Estilos

O SCSS é dividido por responsabilidade (base, components, pages, sections, utils), com variáveis compartilhadas e import central em `src/scss/index.scss`.

---

## 📊 Métricas do Projeto

| Métrica | Valor |
|---------|-------|
| Arquivos TypeScript (`.ts`/`.tsx`) | 39 |
| Arquivos SCSS | 27 |
| Sprites de Pokémon | 2.826 (default + shiny) |
| Ícones de tipos | 18 |
| Páginas | 5 |
| Componentes reutilizáveis | 7 |
| Seções de layout | 3 |
| Slices Redux | 2 |
| Thunks assíncronos | 5 |
| Rotas | 6 |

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
- **Sass Architecture** - separação por camadas
- **TypeScript Strict** - tipagem forte em toda a aplicação
- **SPA Fallback** - redirecionamento de rotas no deploy

---

## 📝 Licença

MIT

---

Desenvolvido por **Thiago Camilo Nonato Wenceslau**.
