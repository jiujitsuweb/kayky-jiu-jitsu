
// ========================================
// MENU MOBILE - KAYKY LIMA
// ========================================

const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

// Abre e fecha o menu
if (menuToggle && navLinks) {
    menuToggle.addEventListener("click", () => {
        const menuAberto = navLinks.classList.toggle("active");

        menuToggle.setAttribute("aria-expanded", menuAberto);
    });

    // Fecha o menu ao clicar em um link
    navLinks.querySelectorAll("a").forEach((link) => {
        link.addEventListener("click", () => {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        });
    });

    // Fecha o menu ao apertar ESC
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });

    // Fecha o menu ao clicar fora dele
    document.addEventListener("click", (event) => {
        const clicouNoMenu = navLinks.contains(event.target);
        const clicouNoBotao = menuToggle.contains(event.target);

        if (!clicouNoMenu && !clicouNoBotao) {
            navLinks.classList.remove("active");
            menuToggle.setAttribute("aria-expanded", "false");
        }
    });
}

// ========================================
// ANO AUTOMÁTICO NO RODAPÉ
// ========================================

const anoAtual = document.getElementById("year");

if (anoAtual) {
    anoAtual.textContent = new Date().getFullYear();
}
