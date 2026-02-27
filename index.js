const fs = require('fs');
const readline = require('readline');

const FILE_NAME = 'transacoes.json';
let transacoes = [];

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function carregarDados() {
    if (fs.existsSync(FILE_NAME)) {
        const dados = fs.readFileSync(FILE_NAME, 'utf-8');
        transacoes = JSON.parse(dados);
    }
}

function salvarDados() {
    fs.writeFileSync(FILE_NAME, JSON.stringify(transacoes, null, 2));
}

// SISTEMA

function adicionarTransacao() {
    rl.question('Tipo (Receita/Despesa): ', (tipo) => {
        rl.question('Descrição: ', (descricao) => {
            rl.question('Categoria: ', (categoria) => {
                rl.question('Valor (use ponto para decimais): ', (valor) => {
                    rl.question('Mês (1-12): ', (mes) => {
                        
                        transacoes.push({
                            tipo: tipo.toLowerCase(),
                            descricao,
                            categoria,
                            valor: parseFloat(valor),
                            mes: parseInt(mes),
                            dataCriacao: new Date()
                        });

                        salvarDados();
                        console.log('\n Transação adicionada com sucesso!');
                        exibirMenu();
                    });
                });
            });
        });
    });
}

function exibirResumo() {
    const receitas = transacoes
        .filter(t => t.tipo === 'receita')
        .reduce((acc, t) => acc + t.valor, 0);

    const despesas = transacoes
        .filter(t => t.tipo === 'despesa')
        .reduce((acc, t) => acc + t.valor, 0);

    const saldo = receitas - despesas;

    console.log('\n--- RESUMO FINANCEIRO ---');
    console.log(`Total Receitas: R$ ${receitas.toFixed(2)}`);
    console.log(`Total Despesas: R$ ${despesas.toFixed(2)}`);
    console.log(`Saldo Atual:    R$ ${saldo.toFixed(2)}`);
    console.log('-------------------------\n');
    exibirMenu();
}

function listarPorMes() {
    rl.question('Qual mês deseja consultar (1-12)? ', (mes) => {
        const filtradas = transacoes.filter(t => t.mes === parseInt(mes));
        
        console.log(`\n--- TRANSAÇÕES DO MÊS ${mes} ---`);
        if (filtradas.length === 0) {
            console.log("Nenhuma transação encontrada.");
        } else {
            filtradas.forEach(t => {
                const sinal = t.tipo === 'receita' ? '+' : '-';
                console.log(`${sinal} [${t.categoria}] ${t.descricao}: R$ ${t.valor.toFixed(2)}`);
            });
        }
        exibirMenu();
    });
}

// INTERFACE 

function exibirMenu() {
    console.log('\n1. Adicionar Transação');
    console.log('2. Ver Resumo e Saldo');
    console.log('3. Listar por Mês');
    console.log('4. Sair');
    
    rl.question('\nEscolha uma opção: ', (opcao) => {
        switch (opcao) {
            case '1': adicionarTransacao(); break;
            case '2': exibirResumo(); break;
            case '3': listarPorMes(); break;
            case '4': 
                console.log('Até logo!');
                rl.close(); 
                break;
            default:
                console.log('Opção inválida.');
                exibirMenu();
                break;
        }
    });
}

// Início do programa
carregarDados();
console.log(' Bem-vindo ao MyMoney');
exibirMenu();