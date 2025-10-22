import { htmlToFragment } from "../../lib/utils.js";
import template from "./template.html?raw";
import {loginData} from '../../data/login.js';
import { LoginView } from "../../ui/formLogin/index.js";

let C = {};

C.handler_submit = function(ev) {
    ev.preventDefault();
    const form = ev.target.closest('form');
    if (!form) return;
    
    let email = form.email.value;
    let password = form.password.value;
    
    const data = {
        email: email,
        password: password
    };
    
    loginData.PostLogin(data).then((response) => {
        if (response === "true") {
            alert("Connecté avec succès!");
            window.location.href = "/profile";
        } else {
            alert("mot de passe ou email incorrect.");
        }
    });
}

C.init = async function() {
    return V.init();
}

let V = {};

V.init = function() {
    let fragment = V.createPageFragment();
    V.attachEvents(fragment);
    return fragment;
}

V.createPageFragment = function() {
    let pageFragment = htmlToFragment(template);
    
    // Générer le formulaire de login
    let loginDOM = LoginView.dom();
    
    // Remplacer le slot par le formulaire
    let slot = pageFragment.querySelector('slot[name="login"]');
    if (slot) {
        slot.replaceWith(loginDOM);
    } else {
        // Si pas de slot, ajouter directement au fragment
        pageFragment.appendChild(loginDOM);
    }
    
    return pageFragment;
}

V.attachEvents = function(pageFragment) {
    // Chercher le formulaire qui a été inséré
    const form = pageFragment.querySelector('form');
    if (form) {
        form.addEventListener('submit', C.handler_submit);
    }
    return pageFragment;
}

export function LoginPage() {
    return C.init();
}
