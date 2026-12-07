const CHAVE_OFICIAL_QR = "TESTEALECRIM2026";

function definirAcessoCompleto(status) {
    localStorage.setItem("caminharte_acesso_completo", status);
}

function verificarAcessoCompleto() {
    return localStorage.getItem("caminharte_acesso_completo") === "true";
}

function validarQrCode(textoLido) {
    if (textoLido.trim() === CHAVE_OFICIAL_QR) {
        definirAcessoCompleto(true);
        return true;
    }
    return false;
}
