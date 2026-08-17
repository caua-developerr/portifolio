function alternarMenu() {
    // Exibe um alerta na tela para termos 100% de certeza que o clique funcionou
    alert("O JavaScript finalmente funcionou!");

    const burgerButton = document.getElementById('btn-burger');
    const navigationMenu = document.getElementById('menu-links');

    burgerButton.classList.toggle('active');
    navigationMenu.classList.toggle('active');
}

function abrirFoto(elemento) {
    const modal = document.getElementById("avatar-modal");
    const imagemModal = document.getElementById("foto-tela-cheia");

    if (modal && imagemModal) {
        modal.style.display = "flex";
        imagemModal.src = elemento.src;
    }
}

function fecharFoto() {
    const modal = document.getElementById("avatar-modal");
    if (modal) {
        modal.style.display = "none";
    }
}