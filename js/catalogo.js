document.addEventListener('DOMContentLoaded', () => {
    const dialogs = document.querySelectorAll('dialog');
    const cards = document.querySelectorAll('.catalago');

    // Verifica o nível de acesso utilizando a função robusta do app.js
    const temAcessoTotal = typeof verificarAcessoCompleto === 'function' && verificarAcessoCompleto();

    // Aplica ou remove a classe de restrição com base no privilégio escolhido
    cards.forEach((card) => {
        if (!temAcessoTotal) {
            card.classList.add('acesso-limitado');
        } else {
            card.classList.remove('acesso-limitado');
        }
    });

    // Resto do código do catálogo (busca e modais)...
});

    // Funcionalidade da barra de busca
    const inputBusca = document.getElementById('input-busca');

    if (inputBusca) {
        inputBusca.addEventListener('input', (e) => {
            const termo = e.target.value.toLowerCase().trim();

            cards.forEach((card) => {
                const textoCard = card.textContent.toLowerCase();
                
                // Se o texto do card incluir o que foi digitado, ele aparece; senão, é ocultado
                if (textoCard.includes(termo)) {
                    card.classList.remove('escondido');
                } else {
                    card.classList.add('escondido');
                }
            });
        });
    }

    // 1. Permite fechar o pop-up clicando fora da caixa (no backdrop)
    dialogs.forEach((dialog) => {
        dialog.addEventListener('click', (event) => {
            const rect = dialog.getBoundingClientRect();
            const clicouFora =
                event.clientY < rect.top ||
                event.clientY > rect.bottom ||
                event.clientX < rect.left ||
                event.clientX > rect.right;

            if (clicouFora) {
                dialog.close();
            }
        });
    });

    // 2. Faz com que clicar no título ou na imagem também abra o pop-up
    // (evitando que o href="#" jogue a página para o topo)
    cards.forEach((card) => {
        const links = card.querySelectorAll('a[href="#"]');
        const dialog = card.querySelector('dialog');

        links.forEach((link) => {
            link.addEventListener('click', (event) => {
                event.preventDefault();
                if (dialog) {
                    dialog.showModal();
                }
            });
        });
    });
});
