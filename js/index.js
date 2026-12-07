const URL_INSTAGRAM = "https://instagram.com/caminharte.ifrn/";
const PAGINA_CATALOGO = "catalogo.html";

const btnInstagram = document.getElementById("btn-instagram");
const navResumido = document.getElementById("nav-resumido");
const navCompleto = document.getElementById("nav-completo");
const btnExplorarResumido = document.getElementById("btn-explorar-resumido");
const btnExplorarCompleto = document.getElementById("btn-explorar-completo");

const modalQr = document.getElementById("modal-qrcode");
const btnFecharModal = document.getElementById("btn-fechar-modal");
const btnSimularQr = document.getElementById("btn-simular-qr");
const msgQr = document.getElementById("mensagem-qrcode");

let leitorHtml5 = null;

btnInstagram.addEventListener("click", () => {
    window.open(URL_INSTAGRAM, "_blank");
});

function irParaResumido() {
    definirAcessoCompleto(false);
    window.location.href = PAGINA_CATALOGO;
}

navResumido.addEventListener("click", irParaResumido);
btnExplorarResumido.addEventListener("click", irParaResumido);

function abrirLeitorQr() {
    msgQr.textContent = "";
    modalQr.showModal();

    leitorHtml5 = new Html5Qrcode("leitor-camera");
    leitorHtml5.start(
        { facingMode: "environment" },
        { fps: 10, qrbox: { width: 220, height: 220 } },
        (textoDecodificado) => {
            if (validarQrCode(textoDecodificado)) {
                msgQr.style.color = "#16a34a";
                msgQr.textContent = "Acesso liberado! Redirecionando...";
                fecharCameraEAvancar();
            } else {
                msgQr.style.color = "#dc2626";
                msgQr.textContent = "QR Code inválido para este memorial.";
            }
        }
    ).catch(() => {
        msgQr.style.color = "#d97706";
        msgQr.textContent = "Câmera indisponível. Use o botão de teste abaixo.";
    });
}

function fecharLeitorQr() {
    if (leitorHtml5) {
        leitorHtml5.stop().catch(() => {});
        leitorHtml5 = null;
    }
    modalQr.close();
}

function fecharCameraEAvancar() {
    if (leitorHtml5) {
        leitorHtml5.stop().catch(() => {});
    }
    setTimeout(() => {
        window.location.href = PAGINA_CATALOGO;
    }, 800);
}

navCompleto.addEventListener("click", abrirLeitorQr);
btnExplorarCompleto.addEventListener("click", abrirLeitorQr);
btnFecharModal.addEventListener("click", fecharLeitorQr);

btnSimularQr.addEventListener("click", () => {
    definirAcessoCompleto(true);
    msgQr.style.color = "#16a34a";
    msgQr.textContent = "Modo teste ativado! Redirecionando...";
    fecharCameraEAvancar();
});