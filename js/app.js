const CHAVE_OFICIAL_QR = "TESTEALECRIM2026";

function definirAcessoCompleto(status) {
    localStorage.setItem("caminharte_acesso_completo", status);
}

function verificarAcessoCompleto() {
    const valor = localStorage.getItem("caminharte_acesso_completo");
    // Retorna true se o valor salvo for a string "true" ou o booleano true
    return valor === "true" || valor === true;
}

function validarQrCode(textoLido) {
    if (textoLido.trim() === CHAVE_OFICIAL_QR) {
        definirAcessoCompleto(true);
        return true;
    }
    return false;
}
