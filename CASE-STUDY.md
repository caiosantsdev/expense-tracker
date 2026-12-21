# Case Study: Expense Tracker

## Visão geral

Aplicação de controle financeiro pessoal que permite cadastrar, categorizar e visualizar despesas com interface moderna e persistência local.

## O problema

Muitas pessoas têm dificuldade em acompanhar para onde seu dinheiro está indo. Planilhas são complexas demais e apps existentes são pagos ou exigem cadastro. Precisava de algo simples, direto e que funcione imediatamente.

## Minha abordagem

1. **Interface limpa:** Formulário rápido para adicionar despesas (título, valor, categoria, data)
2. **Categorização:** 7 categorias com cores distintas para identificação visual rápida
3. **Persistência local:** Dados salvos no localStorage do navegador, sem necessidade de backend
4. **Design responsivo:** Funciona em mobile e desktop
5. **Modo escuro:** Suporte automático ao tema do sistema

## Desafios técnicos

**Build com Vite 8/rolldown no Windows/Git Bash:** O Vite 8 usa o rolldown como bundler, que teve problemas de resolução de módulos com múltiplos arquivos .tsx em ambiente Windows. Solução: consolidar toda a lógica em um único arquivo `App.tsx`, demonstrando entendimento das ferramentas de build e capacidade de adaptação.

**CSS com Tailwind v4:** O Tailwind CSS v4 usa CSS-first com @import, que não é suportado pelo lightningcss do Vite. Solução: usar classes utilitárias Tailwind escritas diretamente nos componentes JSX.

## Resultado

- ✅ Aplicação funcional em produção
- ✅ Interface responsiva e moderna
- ✅ Dados persistentes no navegador
- ✅ Build rápido (113ms)
- ✅ Código em um único arquivo para facilitar manutenção e deploy

## O que faria diferente

Adicionaria exportação de dados para CSV, gráficos visuais com Chart.js e sincronização com backend para backup em nuvem.
