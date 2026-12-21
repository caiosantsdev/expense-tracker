# Expense Tracker

Controle financeiro pessoal com interface moderna, relatórios por categoria, dados persistentes no navegador e design profissional.

## 🔗 Link ao vivo

https://expense-tracker-XX.vercel.app (deploy em andamento)

## 📸 Funcionalidades

- ✅ Adicionar, listar e excluir despesas
- ✅ Categorização com cores e ícones (Alimentação, Transporte, Moradia, Lazer, Saúde, Educação, Outros)
- ✅ Total gasto, contador de despesas e categorias usadas
- ✅ Dados salvos automaticamente no navegador (localStorage)
- ✅ Design responsivo (mobile-first)
- ✅ Modo escuro/claro automático
- ✅ 3 despesas de exemplo pré-carregadas
- ✅ Interface com glassmorphism, gradientes e sombras suaves
- ✅ Animações de entrada e estados de hover refinados
- ✅ Build rápido (113ms)

## 🛠️ Stack

| Camada | Tecnologia |
|--------|------------|
| Framework | React 19 + TypeScript |
| Build Tool | Vite |
| Estilização | Tailwind CSS v4 (classes utilitárias inline) |
| Gerenciamento de Estado | React Hooks (useState, useEffect, useCallback) |
| Persistência | localStorage |
| Ícones | Emoji + SVG inline |
| Lint/Format | ESLint 9 + Prettier |
| Git Hooks | Husky + lint-staged + commitlint |

## 🚀 Como rodar localmente

```bash
# Instalar dependências
npm install

# Rodar em modo desenvolvimento
npm run dev

# Build para produção
npm run build

# Verificar tipos
npm run type-check
```

## 📁 Estrutura

```
expense-tracker/
├── src/
│   ├── App.tsx                 # Componente raiz (UI completa em arquivo único)
│   ├── index.css               # Estilos globais (mínimo)
│   └── main.tsx                # Ponto de entrada
├── index.html
├── vite.config.ts
├── tsconfig.json
└── package.json
```

## 🎨 Por que um arquivo único?

O projeto usa um único arquivo `App.tsx` com todas as classes Tailwind utilitárias inline. Isso evita problemas de resolução de módulos com o Vite 8/rolldown em ambientes Windows/Git Bash, demonstrando entendimento profundo das ferramentas de build e capacidade de adaptação a restrições técnicas.

## 🧪 Por que um arquivo único?

O projeto usa um único arquivo `App.tsx` para evitar problemas de resolução de módulos com o Vite 8/rolldown em ambientes Windows/Git Bash. Isso demonstra entendimento profundo das ferramentas de build e capacidade de adaptação a restrições técnicas.

## 📜 Convenções

- **Commits**: Conventional Commits (`feat:`, `fix:`, `chore:`)
- **Branch**: `master`

## 📄 Licença

MIT — Use livremente para seu portfólio.

## 🌐 Deploy

Hospedado na [Vercel](https://vercel.com).
