const entrada = require('readline-sync');
const banco = require('./banco_informacoes');

let usuarios = banco.carregarUsuarios();
let proximoId = 1;
let opcao = 0;

if (usuarios.length > 0) {
    proximoId = usuarios[usuarios.length - 1].id + 1;
}

// 1 - CREATE (Criar)
function criarUsuario() {
    let nome = entrada.question("Digite o nome: ");
    let email = entrada.question("Digite o email: ");

    let novoUsuario = {
        id: proximoId,
        nome: nome,
        email: email
    };

    proximoId = proximoId + 1;
    usuarios.push(novoUsuario);
    banco.salvarUsuarios(usuarios);
    console.log("Usuário criado com sucesso!");
}

// 2 - READ (Listar)
function listarUsuarios() {
    console.log("\n--- Lista de Usuários ---");

    if (usuarios.length === 0) {
        console.log("Nenhum usuário cadastrado.");
    } else {
        for (let i = 0; i < usuarios.length; i++) {
            console.log(usuarios[i]);
        }
    }
}

// 3 - UPDATE (Atualizar)
function atualizarUsuario() {
    let id = entrada.questionInt("Digite o ID do usuário que deseja atualizar: ");

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].id === id) {
            usuarios[i].nome = entrada.question("Digite o novo nome: ");
            usuarios[i].email = entrada.question("Digite o novo email: ");
            banco.salvarUsuarios(usuarios);
            console.log("Atualizado com sucesso!");
            return;
        }
    }

    console.log("Usuário não encontrado.");
}

// 4 - DELETE (Deletar)
function deletarUsuario() {
    let id = entrada.questionInt("Digite o ID do usuário que deseja deletar: ");
    let novaLista = [];

    for (let i = 0; i < usuarios.length; i++) {
        if (usuarios[i].id !== id) {
            novaLista.push(usuarios[i]);
        }
    }

    usuarios = novaLista;
    banco.salvarUsuarios(usuarios);
    console.log("Operação concluída!");
}

// --- MENU PRINCIPAL ---
while (opcao !== 5) {
    console.log("\n=== MENU ===");
    console.log("1 - Criar usuário");
    console.log("2 - Listar usuários");
    console.log("3 - Atualizar usuário");
    console.log("4 - Deletar usuário");
    console.log("5 - Sair");

    opcao = entrada.questionInt("Escolha uma opção: ");

    if (opcao === 1) {
        criarUsuario();
    } else if (opcao === 2) {
        listarUsuarios();
    } else if (opcao === 3) {
        atualizarUsuario();
    } else if (opcao === 4) {
        deletarUsuario();
    } else if (opcao === 5) {
        console.log("Saindo do programa...");
    } else {
        console.log("Opção inválida!");
    }
}