# Boletos Frontend

Frontend em Angular para a [BoletoApi](https://github.com/WagnerCoutiinho92/BoletoApi) — gerenciamento de Bancos e Boletos com autenticação JWT.

## Tecnologias

- Angular 21 (standalone components, signals, zoneless)
- TypeScript
- Reactive Forms
- SCSS (design tokens via CSS custom properties)

## Funcionalidades

- **Login** com JWT (`POST /api/Auth/login`), token anexado automaticamente via interceptor e rotas protegidas por guard
- **Bancos**: listagem com busca por código/nome e cadastro com validações
- **Boletos**: cadastro vinculado a um banco e consulta por Id — boletos vencidos exibem o valor com juros calculado pela API
- Lazy loading em todas as rotas de feature e formatação pt-BR (moeda e datas)

## Pré-requisitos

- [Node.js](https://nodejs.org/) 20+
- [BoletoApi](https://github.com/WagnerCoutiinho92/BoletoApi) em execução com CORS liberado para `http://localhost:4200`

## Como rodar

1. Instale as dependências:

   ```bash
   npm install
   ```

2. Ajuste a URL da API em `src/app/core/api.ts` conforme a porta do seu BoletoApi:

   ```ts
   export const API_URL = 'https://localhost:60653/api';
   ```

3. Inicie o servidor de desenvolvimento:

   ```bash
   npm start
   ```

4. Acesse `http://localhost:4200` e faça login com as credenciais configuradas na API.

## Estrutura

```
src/app
├── core/        # AuthService, interceptor JWT, guard, modelos e URL da API
├── layout/      # Shell autenticado (sidebar + topbar)
└── features/
    ├── login/   # Tela de login
    ├── bancos/  # Lista e cadastro de bancos
    └── boletos/ # Consulta e cadastro de boletos
```

## Build de produção

```bash
npm run build
```

Os artefatos são gerados em `dist/boletos-frontend`.

## Design

O design das telas foi prototipado no Figma (tema fintech: Inter + índigo `#4F46E5`), com sidebar de navegação e telas de Login, Bancos e Boletos.
