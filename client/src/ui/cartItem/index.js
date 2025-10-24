import { htmlToFragment, genericRenderer } from "../../lib/utils.js";
import template from "./template.html?raw";

let CartItemView = {
    html: function(cartItems) {
        let htmlString = '<div class="space-y-4 flex flex-col items-center">';
        for (let item of cartItems) {
            // Calculer le subtotal
            let subtotal = item.prix * item.quantity;
            // Transformer les données pour correspondre aux placeholders du template
            let transformedItem = {
                ...item,
                subtotal: subtotal
            };
            htmlString += genericRenderer(template, transformedItem);
        }
        htmlString += '</div>';
        return htmlString;
    },

    dom: function(cartItems) {
        return htmlToFragment(CartItemView.html(cartItems));
    }
};

export { CartItemView };