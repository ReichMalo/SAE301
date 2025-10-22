import { htmlToFragment } from "../../lib/utils.js";
import template from "./template.html?raw";
import {loginData} from '../../data/login.js';
import { SignupView } from "../../ui/formSignup/index.js";

let C = {};

C.handler_submit = function(ev) {
    ev.preventDefault();
    const form = ev.target.closest('form');
    if (!form) return;
    
    const firstname = form.firstname.value;
    const lastname = form.lastname.value;
    const email = form.email.value;
    const password = form.password.value;
    const confirm_password = form.confirm_password.value;

    if (password !== confirm_password) {
        alert("Les mots de passe ne correspondent pas.");
        return;
    }

    const data = {
        firstname: firstname,
        lastname: lastname,
        email: email,
        password: password,
    };
    loginData.PostSignup(data).then((response) => {
        if (response === true || response === "true") {
            alert("Inscription réussie!");
            window.location.href = "/login";
        } else {
            alert("L'inscription a échoué. Veuillez vérifier vos informations.");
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
    
    // Générer le formulaire de signup
    let signupDOM = SignupView.dom();
    
    // Remplacer le slot par le formulaire
    let slot = pageFragment.querySelector('slot[name="signup"]');
    if (slot) {
        slot.replaceWith(signupDOM);
    } else {
        // Si pas de slot, ajouter directement au fragment
        pageFragment.appendChild(signupDOM);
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

export function SignupPage() {
    return C.init();
}
