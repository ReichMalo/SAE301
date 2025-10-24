import { getRequestLogin, jsonpostRequest } from '../lib/api-request.js';

let CartData = {};

CartData.GetCart = async function() {
    let response = await getRequestLogin('cart');
    return response || [];
}

CartData.GetCartCount = async function() {
    let response = await getRequestLogin('cart/count');
    return response || 0;
}

CartData.AddCart = async function(productId, quantity = 1) {
    let data = {
        product_id: productId,
        quantity: quantity
    };
    let response = await jsonpostRequest('cart/add', JSON.stringify(data));
    return response;
}

CartData.UpdateCart = async function(productId, quantity) {
    let data = {
        product_id: productId,
        quantity: quantity
    };
    let response = await jsonpostRequest('cart/update', JSON.stringify(data));
    return response;
}

CartData.RemoveCart = async function(productId) {
    let data = {
        product_id: productId
    };
    let response = await jsonpostRequest('cart/remove', JSON.stringify(data));
    return response;
}

CartData.ClearCart = async function() {
    let response = await jsonpostRequest('cart/clear', JSON.stringify({}));
    return response;
}

export { CartData };
