import {getRequest} from '../lib/api-request.js';


let CategoryData = {};

let fakeCategories = [
    {
        id: 1,
        name: "Marteau",
    },
    {
        id: 2,
        name: "Tournevis",
    },
    {
        id: 3,
        name: "Clé à molette",
    },
    
]

CategoryData.fetch = async function(id){
    let data = await getRequest('category/'+id);
    return data==false ? fakeCategories.pop() : [data];
}

CategoryData.fetchAll = async function(){
    let data = await getRequest('category');
    return data==false ? fakeCategories : data;
}


export {CategoryData};