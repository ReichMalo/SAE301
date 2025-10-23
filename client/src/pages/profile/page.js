import { htmlToFragment, genericRenderer } from "../../lib/utils.js";
import template from "./template.html?raw";
import { ProfilView } from "../../ui/profil/index.js";
import { loginData } from '../../data/login.js';

let C = {};

C.init = async function() {
    // Vérifier si l'utilisateur est connecté
    let isLogged = await loginData.IamLogged();
    if (!isLogged) {
        window.location.href = "/login";
        return;
    }
    
    return V.init();
}

let V = {};

V.init = async function() {
    let fragment = await V.createPageFragment();
    return fragment;
}

V.createPageFragment = async function() {
    let pageFragment = htmlToFragment(template);
    let slot = pageFragment.querySelector("slot[name='profil']");
    
    // Récupérer les infos utilisateur via GetInfoLoggin
    let profilData = await loginData.GetInfoLoggin();
    console.log(profilData);
    
    if (!profilData) {
        profilData = {};
    }
    
    // Générer le template de profil avec les données récupérées
    let profilHtml = ProfilView.html();
    let renderedHtml = genericRenderer(profilHtml, profilData);
    let profilFragment = htmlToFragment(renderedHtml);
    
    if (slot) {
        slot.replaceWith(profilFragment);
    }
    
    // Ajouter event listener sur le bouton logout
    let logoutButton = pageFragment.querySelector("#logout-button");
    if (logoutButton) {
        logoutButton.addEventListener("click", async function(e) {
            e.preventDefault();
            let logout = await loginData.Loggout();
            if (logout == "true") {
                window.location.href = "/login";
            }
        });
    }
    
    return pageFragment;
}

export function ProfilePage() {
    return C.init();
}
