// Array para armazenar os nomes
let nomes = [];

// Coleta de dados com while(true)
while (true) {
    let entrada = prompt("Digite um nome (ou 'sair' para encerrar):");

    if (entrada === null) {
        // Caso o usuário cancele o prompt
        break;
    }

    if (entrada.toLowerCase() === "sair") {
        break; // Sai do loop
    }

    nomes.push(entrada); // Armazena o nome no array
}

// Processamento com for: exibir dados com índices
console.log("=== Lista de nomes com índices ===");
for (let i = 0; i < nomes.length; i++) {
    console.log(`${i + 1}: ${nomes[i]}`);
}

// Exibição com for...of: mensagens personalizadas
console.log("=== Mensagens personalizadas ===");
for (let nome of nomes) {
    console.log(`Bem-vindo(a), ${nome}!`);
}
