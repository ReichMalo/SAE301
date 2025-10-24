import { htmlToFragment, genericRenderer } from "../../lib/utils.js";
import template from "./template.html?raw";
import { loginData } from "../../data/login.js";

export async function HomePage(){
    let fragment = htmlToFragment(template);
    let titleElement = fragment.querySelector("#welcome-title");
    
    // Vérifier si l'utilisateur est connecté
    let isLogged = await loginData.IamLogged();
    
    if (isLogged) {
        // Récupérer les infos de l'utilisateur
        let userInfo = await loginData.GetInfoLoggin();
        if (userInfo && userInfo.nom) {
            titleElement.textContent = ` ${userInfo.prenom} bienvenue sur la page de Spike !`;
        }
    }
    
    return fragment;
}
