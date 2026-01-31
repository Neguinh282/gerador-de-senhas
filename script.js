function gerarSenha() {
    const letras = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789!@#$%&*";
    let senhaNova = "";

    for (let i = 0; i < 12; i++) {
        const sorteio = Math.floor(Math.random() * letras.length);
        senhaNova += letras[sorteio];
    }

    document.getElementById("senha-exibida").innerText = senhaNova;
}