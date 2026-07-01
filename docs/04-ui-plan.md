# UI Plan: Unio Brand System

Este documento detalha a estratégia visual e de interface do Unio Brand System, baseada nas referências de Página Inicial, Login e Diretrizes.

## 1. Conceito Visual
O sistema deve transparecer uma estética "High-End" e minimalista. A interface deve ser limpa, com foco total no conteúdo da marca, utilizando tipografia elegante e espaçamentos generosos.

## 2. Estrutura de Páginas

### 2.1 Página de Login
- **Layout:** Centralizado ou com split-screen (imagem de marca à esquerda, formulário à direita).
- **Elementos:** Campos de input minimalistas, botão de ação com contraste nítido (Primary Brand Color).
- **Foco:** Experiência de entrada segura e imersiva.

### 2.2 Página Inicial (Dashboard/Overview)
- **Layout:** Sidebar fixa à esquerda + Área de boas-vindas.
- **Destaque:** Cartões ou seções rápidas para as diretrizes mais acessadas (Ex: Logo, Cores, Tipografia).
- **Visual:** Uso de espaços em branco para evitar poluição visual.

### 2.3 Página de Diretrizes
- **Sidebar (Esquerda):** Lista vertical de tópicos (01 a 28). Deve ser discreta, permitindo colapso se necessário.
- **Content Area (Centro/Direita):** Onde o MDX é renderizado. Largura máxima otimizada para leitura (aprox. 800px-900px).
- **Navegação:** Breadcrumbs no topo para indicar o caminho da diretriz atual.

## 3. Comportamento e Interação (Scroll)
- **Mandato:** **Sem Scrollbars Visíveis.**
- **Implementação:** A rolagem deve ser fluida e natural (Native Scroll), mas a barra de rolagem deve ser ocultada via CSS para manter a pureza estética.
- **Técnica CSS:**
  ```css
  /* Ocultar barra de rolagem mantendo funcionalidade */
  .container {
    -ms-overflow-style: none;  /* IE and Edge */
    scrollbar-width: none;     /* Firefox */
  }
  .container::-webkit-scrollbar {
    display: none;             /* Chrome, Safari and Opera */
  }
  ```

## 4. Tipografia e Cores
- **Tipografia:** Utilizar a tipografia oficial definida na diretriz `23-Conjunto-Tipografico.md`.
- **Cores:** Fundo neutro (branco ou levemente off-white) com acentos baseados na diretriz `22-Paleta-de-Cores.md`.

## 5. Componentes de UI Necessários
- `Sidebar`: Menu de navegação hierárquico.
- `ContentWrapper`: Área de renderização do conteúdo com scroll fluido oculto.
- `BrandLogo`: Componente para exibição da marca no topo da Sidebar e na tela de Login.
- `MDXComponents`: Estilização customizada para H1, H2, Blocos de Código e Amostras de Cores.
