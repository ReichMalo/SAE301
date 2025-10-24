import { htmlToFragment, genericRenderer } from "../../lib/utils.js";
import template from "./template.html?raw";
import { ProfilView } from "../../ui/profil/index.js";
import { ProfilEditView } from "../../ui/profil-edit/index.js";
import { loginData } from '../../data/login.js';

let M = {
    isEditing: false,
    profilData: {}
};

let C = {};

C.init = async function() {
    let isLogged = await loginData.IamLogged();
    if (!isLogged) {
        window.location.href = "/login";
        return;
    }
    
    return V.init();
}

C.handler_editClick = function(ev) {
    M.isEditing = true;
    V.switchToEditForm();
}

C.handler_cancelClick = function(ev) {
    ev.preventDefault();
    window.location.reload();
}

C.handler_submitForm = async function(ev) {
    ev.preventDefault();
    
    const form = ev.target;
    const formData = new FormData(form);
    const data = {
        prenom: formData.get('prenom'),
        nom: formData.get('nom'),
        email: formData.get('email')
    };
    
    let result = await loginData.PatchProfile(data);
    
    if (result) {
        window.location.reload();
    } else {
        alert("Erreur lors de la mise à jour du profil");
    }
}

let V = {};

V.init = async function() {
    M.profilData = await loginData.GetInfoLoggin();
    
    if (!M.profilData) {
        M.profilData = {};
    }
    
    let fragment = V.renderProfileView();
    return fragment;
}

V.renderProfileView = function() {
    let pageFragment = htmlToFragment(template);
    let slot = pageFragment.querySelector("slot[name='profil']");
    
    let profilHtml = ProfilView.html();
    let renderedHtml = genericRenderer(profilHtml, M.profilData);
    let profilFragment = htmlToFragment(renderedHtml);
    
    if (slot) {
        slot.replaceWith(profilFragment);
    }
    
    V.attachProfileEvents(pageFragment);
    
    return pageFragment;
}

V.renderEditForm = function() {
    let pageFragment = htmlToFragment(template);
    let slot = pageFragment.querySelector("slot[name='profil']");
    
    let editHtml = ProfilEditView.html(M.profilData);
    let editFragment = htmlToFragment(editHtml);
    
    if (slot) {
        slot.replaceWith(editFragment);
    }
    
    V.attachEditEvents(pageFragment);
    
    return pageFragment;
}

V.switchToProfileView = function() {
    let pageFragment = htmlToFragment(template);
    let slot = pageFragment.querySelector("slot[name='profil']");
    
    let profilHtml = ProfilView.html();
    let renderedHtml = genericRenderer(profilHtml, M.profilData);
    let profilFragment = htmlToFragment(renderedHtml);
    
    if (slot) {
        slot.replaceWith(profilFragment);
    }
    
    let currentSection = document.querySelector("section");
    let newSection = pageFragment.querySelector("section");
    
    if (currentSection && newSection) {
        currentSection.replaceWith(newSection);
        V.attachProfileEvents(document);
    }
}

V.switchToEditForm = function() {
    let pageFragment = htmlToFragment(template);
    let slot = pageFragment.querySelector("slot[name='profil']");
    
    let editHtml = ProfilEditView.html(M.profilData);
    let editFragment = htmlToFragment(editHtml);
    
    if (slot) {
        slot.replaceWith(editFragment);
    }
    
    let currentSection = document.querySelector("section");
    let newSection = pageFragment.querySelector("section");
    
    if (currentSection && newSection) {
        currentSection.replaceWith(newSection);
        V.attachEditEvents(document);
    }
}

V.attachProfileEvents = function(pageFragment) {
    let editButton = pageFragment.querySelector("[data-edit]");
    if (editButton) {
        editButton.addEventListener("click", C.handler_editClick);
    }
    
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
}

V.attachEditEvents = function(pageFragment) {
    let form = pageFragment.querySelector("#edit-profile-form");
    if (form) {
        form.addEventListener("submit", C.handler_submitForm);
    }
    
    let cancelButton = pageFragment.querySelector("#cancel-edit-button");
    if (cancelButton) {
        cancelButton.addEventListener("click", C.handler_cancelClick);
    }
}

export function ProfilePage() {
    return C.init();
}