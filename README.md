#  MyMoney - Gerenciador Financeiro CLI

##  Descrição

O **MyMoney** é um gerenciador financeiro desenvolvido em Node.js que funciona via linha de comando (CLI).

O projeto permite registrar, visualizar e remover transações financeiras (receitas e despesas), além de gerar um resumo automático com saldo atualizado.

Ele foi criado com o objetivo de praticar fundamentos de Back-End, como:

- Manipulação de arquivos
- Estruturação de dados em JSON
- Lógica de negócios
- Operações de CRUD
- Organização de código em Node.js

O sistema armazena os dados localmente em um arquivo `transacoes.json`, simulando uma persistência simples sem banco de dados.

---


### Como usar
 Acesse a pasta do projeto:
`cd mymoney`

Execute o projeto:
`node index.js`

Ao executar o projeto, o menu interativo será exibido no terminal:
1. Adicionar Transação
2. Ver Resumo e Saldo
3. Listar por Mês
4. Sair

###  Tecnologias Utilizadas
- Node.js
- JavaScript (ES6+)
- Módulo nativo `fs`
- Módulo `readline`
- JSON para persistência de dados
- CommonJS

1. Clone o repositório:

```bash
git clone https://github.com/Guilherme0marques/MyMoney
