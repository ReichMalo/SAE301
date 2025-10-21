import { genericRenderer, htmlToFragment } from "../../lib/utils.js";
import template from "./template.html?raw";

let DetailView = {
  html: function (data) {
    let htmlModif = genericRenderer(template, data);
    
    // Supprimer les images qui n'ont pas été remplacées (contiennent encore {{image}} ou {{image main}})
    htmlModif = htmlModif.replace(/<img[^>]*src="[^"]*{{\s*image[^}]*}}[^"]*"[^>]*>/g, '');
    
    return htmlModif;
  },

  dom: function (data) {
    return htmlToFragment(DetailView.html(data));
  }
};

export { DetailView };
