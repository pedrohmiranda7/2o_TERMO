const {
    carregarPecas,
    adicionarPeca,
    atualizarEstoque,
    removerPeca
} = require('./pecas.js');

// 1. Cadastrar uma peça com quantidade 5
console.log("--- Passo 1: Cadastrando peça ---");
adicionarPeca({
    id: 104,
    nome: "Correia Dentada",
    setor: "Mecanica",
    quantidade: 5,
    status: "disponivel"
});

// 2. Tentar excluí-la imediatamente (deve ser rejeitado)
console.log("\n--- Passo 2: Tentando excluir com saldo ---");
removerPeca(104);

// 3. Atualizar a quantidade para 0 (status vai para "esgotado")
console.log("\n--- Passo 3: Zerando o estoque ---");
atualizarEstoque(104, 0);

// 4. Tentar excluí-la novamente (agora deve autorizar e remover)
console.log("\n--- Passo 4: Tentando excluir após zerar ---");
removerPeca(104);

// 5. Listar o estoque final para comprovar a exclusão
console.log("\n--- Passo 5: Estoque final ---");
console.log(carregarPecas());