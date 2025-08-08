# Painel de Sanções Administrativas - Roraima

Sistema de controle e monitoramento de sanções administrativas do Governo do Estado de Roraima.

## 🚀 Aplicação Online

**URL da Aplicação:** https://painel-sancoes-roraima.web.app

## 📋 Funcionalidades

- **Dashboard Interativo** com estatísticas em tempo real
- **Tabela de Sanções** com filtros avançados
- **Exportação CSV** dos dados filtrados
- **Interface Responsiva** para desktop e mobile
- **Dados Reais** do Governo de Roraima

## 🛠️ Tecnologias Utilizadas

- **React 18** com TypeScript
- **Material-UI (MUI)** para interface
- **Vite** para build e desenvolvimento
- **Firebase Hosting** para hospedagem
- **Firestore** para banco de dados (opcional)

## 📊 Estatísticas Exibidas

- **Total de Sanções**
- **Sanções Ativas**
- **Sanções Suspensas**
- **Sanções Cumpridas**
- **Sanções Inativas**
- **Valor Total** das sanções

## 🔧 Configuração Local

### Pré-requisitos
- Node.js 16+
- npm ou yarn

### Instalação
```bash
# Clonar o repositório
git clone https://github.com/EnzoCeccon/painel-de-sancoes.git
cd painel-de-sancoes

# Instalar dependências
npm install

# Executar em desenvolvimento
npm run dev
```

### Build para Produção
```bash
npm run build
```

## 🔥 Configuração do Firebase

Para usar o Firestore como banco de dados:

1. **Obter Credenciais:**
   - Acesse [Firebase Console](https://console.firebase.google.com/)
   - Selecione o projeto `painel-sancoes-roraima`
   - Vá em Project Settings > General
   - Role para baixo até "Your apps"
   - Clique no ícone da web (</>)
   - Copie a configuração

2. **Atualizar Configuração:**
   - Edite `src/config/firebase.ts`
   - Substitua as credenciais pelas reais do seu projeto

3. **Configurar Firestore:**
   - No Firebase Console, vá em Firestore Database
   - Crie o banco de dados
   - Configure as regras para acesso público (leitura)

## 📁 Estrutura do Projeto

```
src/
├── components/
│   ├── Dashboard.tsx      # Componente principal
│   └── Auth.tsx          # Componente de autenticação (não usado)
├── config/
│   └── firebase.ts       # Configuração do Firebase
├── data/
│   └── mockSancoes.ts    # Dados mock
├── services/
│   ├── csvService.ts     # Serviço para CSV
│   └── firebaseService.ts # Serviço do Firestore
├── types/
│   └── sancoes.ts        # Tipos TypeScript
└── App.tsx               # Componente raiz
```

## 🚀 Deploy

A aplicação está configurada para deploy automático via GitHub Actions:

1. **Push para GitHub** - Deploy automático na branch `master`
2. **Deploy Manual** - `firebase deploy`

## 📝 Dados

Os dados são carregados do arquivo `public/sancoes.csv` que contém:
- Nome/Empresa
- Órgão
- Processo
- Contrato
- Tipo de Sanção
- Valor
- Abrangência
- Situação
- Datas de Aplicação e Vencimento
- Descrição

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto é desenvolvido para o Governo do Estado de Roraima.

## 📞 Contato

- **Desenvolvedor:** Enzo Ceccon
- **Email:** contatoegceccon@gmail.com
- **Projeto:** https://github.com/EnzoCeccon/painel-de-sancoes 