# Sistema de Bot de Atendimento com IA

## Descrição
Este projeto é um sistema full stack composto por um backend (Node.js + TypeScript) e um frontend (React), que simula um bot de atendimento inteligente. O bot identifica a intenção do usuário e encaminha para o setor correto (Vendas, Suporte ou Financeiro), gerando um resumo para o atendente humano.

## Funcionalidades
Temos uma API com duas rotas principais:

POST /messages: recebe uma mensagem e responde automaticamente com ajuda de um agente de IA.

GET /messages: mostra o histórico de conversas.

O banco de dados usado é SQLite (mas dá pra trocar por MySQL se precisar).

O backend é organizado em camadas: controllers, services, entities e routes.

No frontend React, há um campo para enviar mensagens e uma área que mostra o histórico.

O agente de IA entende a intenção da mensagem, encaminha para o setor certo, gera resumos e bloqueia assuntos fora do contexto.

## Tecnologias Utilizadas
- Backend: Node.js, TypeScript, Express, TypeORM, SQLite
- Frontend: React, Vite, Axios

## Pré-requisitos
- Node.js >= 18.x
- npm >= 9.x

## Instalação

### Backend
1. Acesse a pasta do backend:
   ```sh
   cd backend
   ```
2. Instale as dependências:
   ```sh
   npm install
   ```
3. Inicie o servidor:
   ```sh
   npm run dev
   ```
   O backend será iniciado em `http://localhost:3000`.

### Frontend
1. Acesse a pasta do frontend:
   ```sh
   cd frontend
   ```
2. Instale as dependências:
   ```sh
   npm install
   ```
3. Inicie o frontend:
   ```sh
   npm run dev
   ```
   O frontend será iniciado em `http://localhost:5173`.

## Configuração do Banco de Dados
- O projeto já está configurado para usar SQLite por padrão (`backend/ormconfig.ts`).
- Para usar MySQL, altere o arquivo de configuração conforme necessário.

## Observações
- O frontend espera que o backend esteja rodando e acessível.
- O agente IA é uma implementação simples baseada em regras, podendo ser aprimorado.

## Limpar todas as mensagens do banco

Para apagar todo o histórico de mensagens sem remover o arquivo do banco, execute o script abaixo na pasta backend:

```sh
npm run clean-messages
```

Esse comando executa o arquivo `clean-messages.ts`, que apaga todos os registros da tabela Message. Útil para testes ou reiniciar o sistema.

O script está documentado no próprio arquivo para facilitar o entendimento.

