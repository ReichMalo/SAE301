import { ProductData } from "../../data/product.js";
import { ProductView } from "../../ui/product/index.js";
import { HeroView } from "../../ui/hero/index.js";
import { htmlToFragment } from "../../lib/utils.js";
import template from "./template.html?raw";


let M = {
    products: []
};


let C = {};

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

C.handler_clickOnBuy = function(ev){
    if (ev.target.dataset.buy!==undefined){
        let id = ev.target.dataset.buy;
        alert(`Le produit d'identifiant ${id} ? Excellent choix !`);
    }
}

C.init = async function(){
    M.products = await ProductData.fetchAll();
    return V.init( M.products );
}


let V = {};

V.init = function(data){
    let fragment = V.createPageFragment(data);
    V.attachEvents(fragment);
    return fragment;
}

V.createPageFragment = function( data ){
   // Créer le fragment depuis le template
   let pageFragment = htmlToFragment(template);

   // Générer le hero
   let heroDOM = HeroView.dom();
   
   // Générer les produits
   let productsDOM = ProductView.dom(data);
   
   // Remplacer le slot par les produits
   pageFragment.querySelector('slot[name="hero"]').replaceWith(heroDOM);
   pageFragment.querySelector('slot[name="products"]').replaceWith(productsDOM);
   
   return pageFragment;
}

V.attachEvents = function(pageFragment) {
    let root = pageFragment.firstElementChild;
    root.addEventListener("click", C.handler_clickOnProduct);
    return pageFragment;
}

export function ProductsPage() {
    return C.init();
}


