// ==========================================
// MODAL DE PAGAMENTO
// ==========================================

const paymentModal = document.getElementById("paymentModal");


// Abrir modal

function abrirPagamento() {

    paymentModal.classList.add("active");

}


// Fechar modal

function fecharPagamento() {

    paymentModal.classList.remove("active");

}


// Fechar clicando fora

paymentModal.addEventListener("click", function(event) {

    if (event.target === paymentModal) {

        fecharPagamento();

    }

});


// Fechar com ESC

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {

        fecharPagamento();

    }

});


// ==========================================
// PAGAMENTO
// ==========================================

function irParaPagamento() {

    /*
        AQUI VAI ENTRAR O LINK DO CHECKOUT.

        Exemplo:

        window.location.href =
        "https://link-do-mercadopago.com.br";
    */


    alert(
        "Aqui será conectado o checkout do curso."
    );

}