import { htmlToFragment } from "../../lib/utils.js";
import template from "./template.html?raw";
import {loginData} from '../../data/login.js';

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

V.init = function() {
    let fragment = V.createPageFragment();
    return fragment;
}

V.createPageFragment = function() {
    let pageFragment = htmlToFragment(template);
    return pageFragment;
}

export function ProfilePage() {
    return C.init();
}
