import {getRequestLogin, jsonpostRequest} from '../lib/api-request.js';


let loginData = {};

loginData.PostLogin = async function(data){
    let response = await jsonpostRequest('login', JSON.stringify(data));
    return response;
}

loginData.PostSignup = async function(data){
    let response = await jsonpostRequest('signup', JSON.stringify(data));
    return response==false ? false : response;
}

loginData.IamLogged = async function(){
    let response = await getRequestLogin('iamlogged');
    return response;
}

loginData.GetInfoLoggin = async function(){
    let response = await getRequestLogin('getinfologgin');
    return response;
}

loginData.Loggout = async function(){
    let response = await getRequestLogin('logout?logout=true');
    return response;
}

export {loginData};
