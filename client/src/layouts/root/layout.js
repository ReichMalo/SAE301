import template from "./template.html?raw";
import { htmlToFragment } from "../../lib/utils.js";
import { HeaderView } from "../../ui/header/index.js";
import { CategoryData } from "../../data/category.js";
import { FooterView } from "../../ui/footer/index.js";
let categories = await CategoryData.fetchAll();


/**
 * Construit et retourne le layout principal de l'application.
 *
 * @function
 * @returns {DocumentFragment} Le fragment DOM représentant le layout complet.
 *
 * @description
 * - Crée un fragment DOM à partir du template HTML.
 * - Génère le DOM de l'en-tête via HeaderView.dom().
 * - Génère le DOM du pied de page via FooterView.dom().
 * - Remplace le slot nommé "header" par le DOM de l'en-tête.
 * - Remplace le slot nommé "footer" par le DOM du pied de page.
 * - Retourne le fragment DOM finalisé.
 */


export function RootLayout() {
    let layout = htmlToFragment(template);
    let header = HeaderView.dom(categories);
    let footer = FooterView.dom();
    
    layout.querySelector('slot[name="header"]').replaceWith(header);
    layout.querySelector('slot[name="footer"]').replaceWith(footer);
    
    // Initialiser le menu mobile après que le header soit inséré
    initMobileMenu(layout);
    
    return layout;
}

/**
 * Initialise le menu mobile (burger menu)
 * @param {DocumentFragment} layoutFragment <- le layout avec le header
 */
function initMobileMenu(layoutFragment) {
    const burgerToggle = layoutFragment.querySelector(".burger-toggle");
    const mobileMenu = layoutFragment.querySelector(".mobile-menu");

    if (!burgerToggle || !mobileMenu) return;

    function toggleMenu() {
        burgerToggle.classList.toggle("menu-open");

        if (mobileMenu.classList.contains("max-h-0")) {
            mobileMenu.classList.remove("hidden", "max-h-0", "opacity-0");
            mobileMenu.classList.add("flex", "max-h-96", "opacity-100");
        } else {
            mobileMenu.classList.add("hidden", "max-h-0", "opacity-0");
            mobileMenu.classList.remove("flex", "max-h-96", "opacity-100");
        }
    }

    // Initialiser le bouton burger
    burgerToggle.addEventListener("click", toggleMenu);

    // Fermer le menu quand on clique sur un lien
    const menuLinks = mobileMenu.querySelectorAll("a");
    menuLinks.forEach((link) => {
        link.addEventListener("click", () => {
            toggleMenu();
        });
    });
}







