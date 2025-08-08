# Painel de Sanções

Um dashboard moderno e interativo para monitoramento e análise de sanções aplicadas a empresas, desenvolvido com React, TypeScript e Material-UI.

## 🚀 Funcionalidades

- **Dashboard Interativo**: Visualização de estatísticas em tempo real
- **Filtros Avançados**: Busca por empresa, CNPJ, órgão e filtros por tipo, status e gravidade
- **Gráficos Dinâmicos**: Gráficos de pizza e barras usando Nivo
- **Tabela Responsiva**: Lista completa de sanções com informações detalhadas
- **Design Moderno**: Interface limpa e profissional com Material-UI
- **Dados Mock**: Dados de exemplo para demonstração

## 📊 Métricas Disponíveis

- Total de sanções
- Valor total das multas
- Sanções ativas
- Média por sanção
- Distribuição por tipo de sanção
- Distribuição por gravidade
- Filtros por status

## 🛠️ Tecnologias Utilizadas

- **React 18** - Biblioteca JavaScript para interfaces
- **TypeScript** - Tipagem estática para JavaScript
- **Material-UI (MUI)** - Componentes React para design
- **Nivo** - Biblioteca de gráficos para React
- **Vite** - Build tool e dev server
- **Emotion** - CSS-in-JS para estilização

## 📦 Instalação

1. Clone o repositório:
```bash
git clone <url-do-repositorio>
cd painel-sancoes
```

2. Instale as dependências:
```bash
npm install
```

3. Execute o projeto:
```bash
npm run dev
```

4. Acesse no navegador:
```
http://localhost:5173
```

## 🏗️ Estrutura do Projeto

```
src/
├── components/
│   └── Dashboard.tsx          # Componente principal
├── data/
│   └── mockSancoes.ts         # Dados de exemplo
├── types/
│   └── sancoes.ts            # Tipos TypeScript
├── App.tsx                   # Componente raiz
├── main.tsx                  # Ponto de entrada
├── theme.ts                  # Configuração do tema
└── index.css                 # Estilos globais
```

## 📋 Tipos de Sanções

- **Multa**: Penalidade financeira
- **Embargo**: Suspensão de atividades
- **Interdição**: Proibição temporária
- **Suspensão**: Pausa nas operações
- **Advertência**: Aviso formal

## 🎨 Personalização

O projeto usa um tema personalizado do Material-UI que pode ser facilmente modificado no arquivo `src/theme.ts`. As cores principais são:

- **Primária**: Azul (#1976d2)
- **Secundária**: Rosa (#dc004e)
- **Sucesso**: Verde (#2e7d32)
- **Aviso**: Laranja (#ed6c02)
- **Erro**: Vermelho (#d32f2f)

## 🔧 Scripts Disponíveis

- `npm run dev` - Inicia o servidor de desenvolvimento
- `npm run build` - Gera build de produção
- `npm run preview` - Visualiza o build de produção

## 📱 Responsividade

O painel é totalmente responsivo e funciona bem em:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (320px - 767px)

## 🚀 Próximos Passos

- [ ] Integração com API real
- [ ] Exportação de relatórios (PDF/Excel)
- [ ] Notificações em tempo real
- [ ] Mapa de localização das sanções
- [ ] Dashboard administrativo
- [ ] Sistema de usuários e permissões

## 📄 Licença

Este projeto está sob a licença MIT.

## 👨‍💻 Desenvolvido por

Criado com ❤️ usando React e TypeScript 