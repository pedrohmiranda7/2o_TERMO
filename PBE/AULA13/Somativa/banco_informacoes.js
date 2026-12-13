const fs = require('node:fs');
const caminho = require('node:path');
const ARQUIVO = caminho.join(__dirname, 'usuarios.json');

function carregarUsuarios() {
    if (!fs.existsSync(ARQUIVO)) {
        return [];
    }
    const texto = fs.readFileSync(ARQUIVO, 'utf8');
    const usuarios = JSON.parse(texto);
    return usuarios;
}

function salvarUsuarios(usuarios) {
    const texto = JSON.stringify(usuarios, null, 2);
    fs.writeFileSync(ARQUIVO, texto, 'utf8');
}

module.exports = { carregarUsuarios, salvarUsuarios };