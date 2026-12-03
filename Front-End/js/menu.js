const botaoMenu = document.querySelector(".menu-button");
const menu = document.querySelector(".navegacao");

if (botaoMenu && menu) {
    botaoMenu.addEventListener("click", () => {
        const menuAberto = menu.classList.toggle("aberto");
        botaoMenu.setAttribute("aria-expanded", String(menuAberto));
        botaoMenu.setAttribute("aria-label", menuAberto ? "Fechar menu" : "Abrir menu");
        botaoMenu.textContent = menuAberto ? "✕" : "☰";
    });
}
