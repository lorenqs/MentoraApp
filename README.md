# Mentora — Mentor de Estudos

Aplicativo em **React Native + Expo** (Expo Router, JavaScript) que pergunta sobre a rotina do estudante,
recomenda quantas horas estudar por dia e permite cadastrar, editar, concluir e excluir metas de estudo,
com progresso do dia, estatísticas, XP/nível e tema escuro. Os dados ficam salvos no próprio aparelho
(AsyncStorage + Context API), sem banco de dados nem APIs externas.

## Como rodar

Pré-requisitos: **Node.js 20 ou mais novo** e o app **Expo Go** atualizado no celular (o projeto usa o Expo SDK 58).

```bash
npm install
npx expo start
```

Depois, leia o QR Code com o Expo Go (Android) ou com a câmera (iPhone). Celular e computador precisam
estar na mesma rede Wi-Fi. Se a rede bloquear a conexão, use `npx expo start --tunnel`.
Para limpar o cache: `npx expo start -c`.

Testes automatizados da lógica (cálculo de horas e XP):

```bash
npm test
```

## Funcionalidades

| Obrigatórias (PDF) | Onde |
|---|---|
| Cadastro de itens | Aba **Metas**: título, matéria e duração |
| Edição de itens | Ícone de lápis → tela **Editar missão** (`src/app/meta/[id].jsx`) |
| Exclusão de itens | Ícone de lixeira, com confirmação |
| Interface personalizada | Paleta própria, fonte Inter, emojis por matéria, cards e barras de progresso |
| Persistência | AsyncStorage (`src/utils/storage.js`) + Context API (`src/context/EstudosContext.jsx`) |

Extras: questionário do Mentor com recomendação de horas, categorias (matérias), barra de progresso do dia,
filtros (Todas/Pendentes/Concluídas), estatísticas, XP e nível, tema escuro.

## Estrutura de pastas

```
mentora/
├── package.json          # dependências e scripts (precisa ficar na raiz)
├── package-lock.json     # versões exatas instaladas
├── app.json              # nome, ícone e configuração do Expo (precisa ficar na raiz)
├── README.md
├── docs/USO_DE_IA.md     # Ficha/Relatório de Transparência de IA
└── src/
    ├── app/                          # Rotas do Expo Router (cada arquivo é uma tela)
    │   ├── _layout.jsx               # Stack raiz + EstudosProvider + fonte Inter
    │   ├── (tabs)/_layout.jsx        # Barra de abas: Início, Mentor, Metas, Progresso
    │   ├── (tabs)/index.jsx          # Início: meta de hoje, progresso, contadores
    │   ├── (tabs)/mentor.jsx         # Questionário (7 perguntas)
    │   ├── (tabs)/metas.jsx          # CRUD de metas, filtros e contadores
    │   ├── (tabs)/progresso.jsx      # Nível, XP, estatísticas, tema escuro
    │   ├── resultado.jsx             # Recomendação calculada
    │   └── meta/[id].jsx             # Edição de uma meta
    ├── components/                   # Card, BotaoPrimario, CampoTexto, Chip, ContadorCard,
    │                                 # BarraProgresso, EstadoVazio, MetaItem, OpcaoPergunta, SeletorMateria
    ├── context/EstudosContext.jsx    # Estado global e funções (adicionar, editar, excluir...)
    ├── utils/                        # calcularHoras, gamificacao, mensagens, storage, datas, validacao (+ testes)
    ├── constants/                    # cores, tema (espaços, fontes), materias, perguntas
    └── assets/                       # ícone e splash
```

O Expo Router encontra as telas automaticamente em `src/app`, por isso não existe `App.js`:
o ponto de entrada é `"main": "expo-router/entry"` no `package.json`.

## Tecnologias

React Native 0.88, Expo SDK 58, Expo Router, JavaScript, AsyncStorage, Context API,
`@expo/vector-icons`, fonte Inter (`@expo-google-fonts/inter`) e Jest (`jest-expo`).
