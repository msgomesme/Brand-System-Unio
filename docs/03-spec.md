# Technical Specification (SPEC): Unio Brand System

## 1. Arquitetura
- **Framework:** Next.js 14+ (App Router).
- **Content Engine:** `next-mdx-remote` ou `contentlayer` (para processamento de MDX).
- **Directory Structure:**
  - `/src/app`: Rotas e Layouts.
  - `/src/components`: Componentes reutilizáveis (Sidebar, Header, MDX Components).
  - `/src/content`: Arquivos `.mdx` originais.
  - `/src/styles`: CSS Global e Módulos.

## 2. Componentes de UI
- **Layout Principal:** Wrapper com Sidebar persistente e Main Content flexível.
- **Sidebar:** Componente recursivo para gerar menus a partir da estrutura de arquivos.
- **Typography Engine:** Configuração de estilos globais para garantir que o MDX renderize com a tipografia correta da marca.

## 3. Fluxo de Dados
- Os arquivos MDX serão lidos do sistema de arquivos local nesta fase inicial.
- Metadados (título, ordem) serão extraídos via Frontmatter.

## 4. Plano de Implementação (Delegação)
1. **Scaffolding:** Inicializar Next.js com TS.
2. **Layout Base:** Criar Sidebar e Content Area com CSS Puro.
3. **MDX Pipeline:** Configurar a leitura e renderização de arquivos da pasta `Diretrizes`.
4. **Content Sync:** Mover/Mapear arquivos existentes para a nova estrutura.
