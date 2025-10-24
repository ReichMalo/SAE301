import { htmlToFragment } from "../../lib/utils.js";
import template from "./template.html?raw";
import { CartItemView } from "../../ui/cartItem/index.js";
import { CartData } from "../../data/cart.js";

let M = {
    cartItems: []
};

let C = {};

C.init = async function() {
    let response = await CartData.GetCart();
    // Si la réponse du serveur est "n", on traite le panier comme vide
    M.cartItems = (response === "n") ? [] : response;
    return V.init();
}

C.handler_removeItem = async function(ev) {
    ev.preventDefault();
    let productId = ev.target.dataset.productId;
    let result = await CartData.RemoveCart(productId);
    if (result) {
        window.location.reload();
    }
}

C.handler_updateQuantity = async function(ev) {
    if (ev.key === 'Enter' || ev.type === 'change') {
        let input = ev.target;
        let card = input.closest('[data-product-id]');
        let productId = input.dataset.productId;
        let quantity = parseInt(input.value);
        
        if (quantity < 1) {
            input.value = 1;
            quantity = 1;
        }
        
        // Mettre à jour le subtotal affiché
        let prixElement = card.querySelector('p:nth-of-type(2)');
        let prix = parseFloat(prixElement.textContent);
        let subtotal = (prix * quantity).toFixed(2);
        let subtotalDisplay = card.querySelector('.subtotal-display');
        subtotalDisplay.textContent = subtotal + '€';
        
        if (ev.key === 'Enter') {
            let result = await CartData.UpdateCart(productId, quantity);
            if (result) {
                window.location.reload();
            }
        }
    }
}

C.handler_qtyButton = async function(ev) {
    let button = ev.target;
    let card = button.closest('[data-product-id]');
    let productId = card.dataset.productId;
    let input = document.getElementById(`qty-input-${productId}`);
    
    let quantity = parseInt(input.value);
    
    if (button.classList.contains('qty-minus')) {
        quantity = Math.max(1, quantity - 1);
    } else if (button.classList.contains('qty-plus')) {
        quantity += 1;
    }
    
    input.value = quantity;
    
    // Mettre à jour le subtotal affiché
    let prixElement = card.querySelector('p:nth-of-type(2)');
    let prix = parseFloat(prixElement.textContent);
    let subtotal = (prix * quantity).toFixed(2);
    let subtotalDisplay = card.querySelector('.subtotal-display');
    subtotalDisplay.textContent = subtotal + '€';
}

C.handler_validateQty = async function(ev) {
    ev.preventDefault();
    let button = ev.target;
    let productId = button.dataset.productId;
    
    let input = document.getElementById(`qty-input-${productId}`);
    if (!input) return;
    
    let quantity = parseInt(input.value);
    
    if (quantity < 1) {
        input.value = 1;
        return;
    }
    
    let result = await CartData.UpdateCart(productId, quantity);
    if (result) {
        window.location.reload();
    }
}

let V = {};

V.init = function() {
    let fragment = V.createPageFragment();
    V.attachEvents(fragment);
    return fragment;
}

V.createPageFragment = function() {
    let pageFragment = htmlToFragment(template);
    let slot = pageFragment.querySelector("slot[name='cart']");
    
    if (!M.cartItems || M.cartItems.length === 0) {
        let emptyHTML = `
            <div class="text-center py-12">
                <p class="font-['Atkinson_Hyperlegible'] text-[16px] text-[#919191] mb-6">
                    Votre panier est vide
                </p>
                <a href="/products" data-link class="inline-block px-6 py-3 rounded-[5px] border-2 border-[#44d62c] bg-[#44d62c] font-['Bebas'] text-[16px] tracking-[1.6px] text-[#333333] transition-all hover:bg-transparent hover:text-[#44d62c]">
                    Continuer vos achats
                </a>
            </div>
        `;
        if (slot) {
            slot.replaceWith(htmlToFragment(emptyHTML));
        }
        return pageFragment;
    }
    
    let itemsDOM = CartItemView.dom(M.cartItems);
    if (slot) {
        slot.replaceWith(itemsDOM);
    }
    
    return pageFragment;
}

V.attachEvents = function(pageFragment) {
    let removeButtons = pageFragment.querySelectorAll(".remove-btn");
    removeButtons.forEach(btn => {
        btn.addEventListener("click", C.handler_removeItem);
    });
    
    let quantityInputs = pageFragment.querySelectorAll(".qty-input");
    quantityInputs.forEach(input => {
        input.addEventListener("change", C.handler_updateQuantity);
        input.addEventListener("keypress", C.handler_updateQuantity);
    });
    
    let qtyButtons = pageFragment.querySelectorAll(".qty-minus, .qty-plus");
    qtyButtons.forEach(btn => {
        btn.addEventListener("click", C.handler_qtyButton);
    });
    
    let validateButtons = pageFragment.querySelectorAll(".qty-validate");
    validateButtons.forEach(btn => {
        btn.addEventListener("click", C.handler_validateQty);
    });
}

export function CartPage() {
    return C.init();
}
