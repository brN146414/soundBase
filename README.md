<<<<<<< HEAD
# 🎧 SoundBase

> Trabalho Final — Projeto Frontend com React
> Disciplina: Linguagem de Programação para Internet
> Professor: Dr. Camilo Barreto — UNIUBE

## Integrantes do grupo

| Nome | RA |
|---|---|
| Bruno Lo Monaco | 5168369 |
| _(adicionar demais integrantes do grupo aqui)_ | |

> ⚠️ O enunciado exige grupos de 2 a 4 integrantes. Adicione os nomes e RAs dos
> demais membros do grupo na tabela acima antes da entrega.

## Descrição do projeto

**SoundBase** é uma Single Page Application (SPA) para explorar, comparar e
entender fones intra-auriculares (IEMs — *In-Ear Monitors*). A aplicação
funciona como um catálogo interativo de áudio portátil, permitindo:

- navegar por um catálogo de IEMs com busca, filtro por tipo de driver e ordenação;
- comparar dois fones lado a lado em um **radar de assinatura sonora** interativo;
- consultar um glossário técnico com termos do universo audiófilo (Harman Target,
  planar magnético, sibilância, etc.).

## Tema escolhido

**Catálogo temático de produtos** — aplicado ao nicho de áudio portátil (IEMs),
com foco em comparação técnica de assinatura sonora (graves, médios, agudos,
palco sonoro, detalhe e imaging).

## Tecnologias utilizadas

- [React 18](https://react.dev/)
- [Vite 5](https://vitejs.dev/)
- [React Router DOM 6](https://reactrouter.com/) (`BrowserRouter`, `Routes`,
  `Route`, `Link`/`NavLink`, `useNavigate`, `useSearchParams`)
- CSS Modules (estilização local por componente/página)
- JavaScript (ES6+)
- SVG nativo (gráficos e ilustrações desenhados à mão, sem bibliotecas externas)

Nenhum backend, API externa ou banco de dados é utilizado — todos os dados são
mockados localmente em `src/data/`.

## Principais funcionalidades

- **4 páginas SPA**: Início, Catálogo, Comparador e Glossário, navegáveis via
  barra de navegação fixa (`NavLink`) sem recarregar a página.
- **Catálogo com busca e filtros**: busca por nome/marca, filtro por tipo de
  driver (Dinâmico/Planar) e ordenação (avaliação, preço, nome) — implementado
  com **Lift State Up** entre a página `Catalog` (estado) e os componentes
  filhos `SearchFilter` e `IEMGrid`.
- **Componente criativo — `SoundRadar`**: gráfico radar hexagonal feito em SVG
  puro que visualiza a assinatura sonora de um ou dois IEMs. Responde a eventos
  de mouse (`onMouseEnter`/`onMouseLeave`) destacando o eixo sob o cursor e
  exibindo um tooltip comparativo; um botão alterna dinamicamente entre a visão
  "radar" e uma visão "barras" para os mesmos dados.
- **Comparador**: seleção de dois fones via `<select>`, com leitura de parâmetro
  de URL (`useSearchParams`) para já vir preenchido quando o usuário clica em
  "Comparar →" em um card do catálogo (navegação feita com `useNavigate`).
- **Glossário interativo**: lista de termos técnicos em formato *accordion*,
  com busca e expansão/retração ao clique.
- **Renderização condicional**: mensagens de "nenhum resultado encontrado" no
  catálogo, no comparador (quando nenhum fone foi selecionado) e no glossário.

## Estrutura de pastas

```
soundbase/
├── src/
│   ├── components/        # Componentes reutilizáveis
│   │   ├── Navbar/
│   │   ├── Footer/
│   │   ├── IEMCard/
│   │   ├── IEMGrid/
│   │   ├── SearchFilter/
│   │   └── SoundRadar/    # Componente criativo
│   ├── pages/              # Páginas da SPA
│   │   ├── Home/
│   │   ├── Catalog/
│   │   ├── Comparator/
│   │   └── Glossary/
│   ├── data/                # Dados mockados
│   │   ├── iems.js
│   │   └── glossary.js
│   ├── App.jsx
│   ├── main.jsx
│   └── index.css
├── index.html
├── package.json
└── vite.config.js
```

## Passos para instalação

```bash
# 1. Clone o repositório
git clone <LINK_DO_REPOSITORIO_AQUI>
cd soundbase

# 2. Instale as dependências
npm install
```

## Passos para execução

```bash
# Ambiente de desenvolvimento
npm run dev
# Acesse http://localhost:5173

# Build de produção
npm run build
npm run preview
```

## Link do repositório no GitHub

`<LINK_DO_REPOSITORIO_AQUI>`

> Substitua pelo link real após criar e fazer o push do repositório no GitHub.

## Componente criativo — detalhamento

**`SoundRadar`** (`src/components/SoundRadar/SoundRadar.jsx`)

Componente autoral construído inteiramente em SVG (sem bibliotecas de
gráficos), criado especificamente para o tema do projeto. Ele desenha um
radar hexagonal com 6 eixos (Grave, Médio, Agudo, Palco, Detalhe, Imaging) e
plota a "assinatura sonora" de um ou dois IEMs sobrepostos, cada um em uma cor.

Interações implementadas:
- Passar o mouse sobre um vértice ou rótulo de eixo destaca a linha daquele
  eixo e abre um tooltip mostrando o valor exato de cada fone naquele
  atributo.
- Um botão no topo do componente alterna entre a visualização em **radar**
  (hexágono) e uma visualização alternativa em **barras horizontais**
  animadas — mudando completamente a representação visual dos mesmos dados a
  partir de um clique.

O componente é usado tanto na página inicial (modo "spotlight", com um único
fone) quanto na página de Comparador (modo comparação, com até dois fones
sobrepostos).
=======
# soundBase
>>>>>>> cfbf7bf2a4deb72f2c852c102354966a29aa540d
