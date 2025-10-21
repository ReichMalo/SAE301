import { ProductData } from "../../data/product.js";
import { ProductView } from "../../ui/product/index.js";
import { HeroView } from "../../ui/hero/index.js";
import { htmlToFragment, genericRenderer } from "../../lib/utils.js";
import template from "./template.html?raw";


let M = {
    products: []
};


let C = {};

C.handler_clickOnProduct = function(ev){
    if (ev.target.dataset.buy!==undefined){
        let id = ev.target.dataset.buy;
        alert(`Le produit d'identifiant ${id} ? Excellent choix !`);
    }
}

C.handler_clickOnProduct = function(ev){
    let cardProduct = ev.target.closest("[data-id]");
    if (cardProduct !== null){
        if (ev.target.dataset.buy == undefined){

            let id = cardProduct.dataset.id;
            let name = cardProduct.dataset.name;
            
            const link = document.createElement('a');
            link.href = `/products/${id}/${name}`;
            link.setAttribute('data-link', '');
            link.click();
        }
        
    }
}

C.init = async function(params){
    M.products = await ProductData.fetchCategory( params?.id );
    return V.init( M.products, params );
}


let V = {};

V.init = function(data, params){
    let fragment = V.createPageFragment(data, params);
    V.attachEvents(fragment);
    return fragment;
}

V.createPageFragment = function( data, params ){
   // Récupérer et décoder le titre de la catégorie depuis les params
   let categoryName = params?.categoryName ? decodeURIComponent(params.categoryName) : "Catégorie";
   
   // Remplacer {{categoryName}} dans le template
   let templateWithCategory = genericRenderer(template, {
     categoryName: categoryName
   });
   
   // Créer le fragment depuis le template modifié
   let pageFragment = htmlToFragment(templateWithCategory);

   // Générer le hero
   let heroDOM = HeroView.dom();
   
   // Générer les produits
   let productsDOM = ProductView.dom(data);
   
   // Remplacer les slots par les contenus
   pageFragment.querySelector('slot[name="hero"]').replaceWith(heroDOM);
   pageFragment.querySelector('slot[name="products"]').replaceWith(productsDOM);
   
   return pageFragment;
}

V.attachEvents = function(pageFragment) {
    let root = pageFragment.firstElementChild;
    root.addEventListener("click", C.handler_clickOnProduct);
    return pageFragment;
}

export function CategoryFilterPage(params) {
    return C.init(params);
}


