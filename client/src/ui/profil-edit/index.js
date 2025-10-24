import { htmlToFragment, genericRenderer } from "../../lib/utils";
import template from "./template.html?raw";

let ProfilEditView = {
  html: function (data) {
    return genericRenderer(template, data);
  },

  dom: function (data) {
    let renderedHtml = ProfilEditView.html(data);
    return htmlToFragment(renderedHtml);
  }
};

export { ProfilEditView };
