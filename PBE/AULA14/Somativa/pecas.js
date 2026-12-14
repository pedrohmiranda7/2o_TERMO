const fs = require('node:fs');
const caminho = require('node:path');
const ARQUIVO = caminho.join(__dirname, 'pecas.json');

// Passo 1: Carregar Peças
function carregarPecas() {
    if (fs.existsSync(ARQUIVO)) {
        return JSON.parse(fs.readFileSync(ARQUIVO, 'utf-8'));
    }
    return [];
}

// ------------------------------------------------------------

// Passo 2: Salvar Peças
function salvarPecas(pecas) {
    const texto = JSON.stringify(pecas, null, 2);
    fs.writeFileSync(ARQUIVO, texto, 'utf-8');
}

// ------------------------------------------------------------

// Passo 3: Busca por ID com Operador de Coalescência Nula (??)
function buscarPorId(id) {
    const pecas = carregarPecas();
    const encontrada = pecas.find(function (item) {
        return item.id === id;
    });

    return encontrada ?? "Peça não encontrada no estoque.";
}

// ------------------------------------------------------------

// Passo 4: Filtro por Setor
function filtrarPorSetor(setor) {
    const pecas = carregarPecas();
    const filtradas = pecas.filter(function (item) {
        return item.setor === setor;
    });

    return filtradas;
}

// ------------------------------------------------------------

// Passo 5: Balanço Geral de Estoque
function calcularTotalPecas() {
    const pecas = carregarPecas();
    let total = 0;

    for (let i = 0; i < pecas.length; i++) {
        total = total + pecas[i].quantidade;
    }

    console.log(`Total de itens em estoque físico: ${total} unidades.`);
    return total;
}

// ------------------------------------------------------------

// Passo 6: Cadastro com Validação de Chave Única
function adicionarPeca(novaPeca) {
    const pecas = carregarPecas();
    const existente = pecas.some(function (item) {
        return item.id === novaPeca.id;
    });

    if (existente) {
        console.log("Erro: Já existe uma peça cadastrada com esse ID.");
        return;
    }

    pecas.push(novaPeca);
    salvarPecas(pecas);
    console.log("Peça cadastrada com sucesso!");
}

// ------------------------------------------------------------

// Passo 7: Atualização Direta de Estoque
function atualizarEstoque(id, novaQuantidade) {
    if (novaQuantidade < 0) {
        console.log("Erro: A quantidade não pode ser negativa.");
        return;
    }

    const pecas = carregarPecas();
    const peca = pecas.find(function (item) {
        return item.id === id;
    });

    if (peca) {
        peca.quantidade = novaQuantidade;

        if (novaQuantidade === 0) {
            peca.status = "esgotado";
        } else {
            peca.status = "disponivel";
        }

        salvarPecas(pecas);
        console.log("Estoque atualizado com sucesso!");
    } else {
        console.log("Peça não encontrada no estoque.");
    }
}

// ------------------------------------------------------------

// Passo 8: Atualização Parcial com Operador Spread
function atualizarPeca(id, dadosAtualizados) {
    const pecas = carregarPecas();
    const indice = pecas.findIndex(function (item) {
        return item.id === id;
    });

    if (indice >= 0) {
        delete dadosAtualizados.id;

        pecas[indice] = {
            ...pecas[indice],
            ...dadosAtualizados
        };

        salvarPecas(pecas);
        console.log("Peça atualizada com sucesso!");
    } else {
        console.log("Peça não encontrada no estoque.");
    }
}

// ------------------------------------------------------------

// Passo 9: Baixa Segura de Patrimônio
function removerPeca(id) {
    const pecas = carregarPecas();
    const indice = pecas.findIndex(function (item) {
        return item.id === id;
    });

    if (indice >= 0) {
        if (pecas[indice].quantidade > 0) {
            console.log("Operação negada: A peça ainda possui saldo em estoque.");
        } else {
            const [removida] = pecas.splice(indice, 1);
            salvarPecas(pecas);
            console.log(`Peça "${removida.nome}" removida com sucesso!`);
        }
    } else {
        console.log("Peça não encontrada no estoque.");
    }
}

// ------------------------------------------------------------

// Exportando todas as funções para o teste_completo.js
module.exports = {
    carregarPecas,
    salvarPecas,
    buscarPorId,
    filtrarPorSetor,
    calcularTotalPecas,
    adicionarPeca,
    atualizarEstoque,
    atualizarPeca,
    removerPeca
};