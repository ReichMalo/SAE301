import { ProductData } from "../../data/product.js";
import { CartData } from "../../data/cart.js";
import { loginData } from "../../data/login.js";
import { htmlToFragment } from "../../lib/utils.js";
import { DetailView } from "../../ui/detail/index.js";
import template from "./template.html?raw";


let M = {
    product: null
};


let C = {};

C.handler_clickOnProduct = async function(ev){
    if (ev.target.dataset.buy !== undefined){
        // Vérifier si l'utilisateur est connecté
        let isLogged = await loginData.IamLogged();
        if (isLogged == "false") {
            alert("Vous devez être connecté pour ajouter un produit au panier");
            // Rediriger vers la page de connexion
            const link = document.createElement('a');
            link.href = '/login';
            link.setAttribute('data-link', '');
            link.click();
            return;
        }
        
        let id = ev.target.dataset.buy;
        let result = await CartData.AddCart(id, 1);
        if (result) {
            alert(`Produit ${id} ajouté au panier !`);
        } else {
            alert("Erreur lors de l'ajout au panier");
        }
    }
}

C.init = async function(params) {
    // Récupérer l'ID depuis les paramètres de route
    const productId = params.id;
    
    // Charger le produit spécifique
    M.product = await ProductData.fetch(productId);
    
    return V.init(M.product);
}


let V = {};

V.init = function(data) {
    let fragment = V.createPageFragment(data);
    V.attachEvents(fragment);
    return fragment;
}

V.createPageFragment = function(data) {
    // Créer le fragment depuis le template
    let pageFragment = htmlToFragment(template);
    
    // Générer le composant detail
    let detailDOM = DetailView.dom(data);

    
    // Remplacer le slot par le composant detail
    pageFragment.querySelector('slot[name="detail"]').replaceWith(detailDOM);
    
    return pageFragment;
}

V.attachEvents = function(pageFragment) {
    // Attacher un event listener au bouton
    const addToCartBtn = pageFragment.querySelector('[data-buy]');
    addToCartBtn.addEventListener('click', C.handler_clickOnProduct);
    return pageFragment;
}

export function ProductDetailPage(params) {
    return C.init(params);
}
