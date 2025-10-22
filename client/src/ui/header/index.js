import { genericRenderer, htmlToFragment } from "../../lib/utils.js";
import template from "./template.html?raw";
import { loginData } from "../../data/login.js";



// HeaderView est un composant statique
// on ne fait que charger le template HTML
// en donnant la possibilité de l'avoir sous forme html ou bien de dom
let HeaderView = {
  html: function (data) {

    // Template pour les catégories en desktop (navbar)
    let templateCategoryDesktop = `
      <li>
        <a
          href="/category/{{id}}/{{name}}"
          data-link
          class="font-['Lexend_Deca'] text-[17px] leading-[0.758] font-normal tracking-[0.85px] text-white transition-colors hover:text-[#44d62c]">
          {{name}}
        </a>
      </li>
      `;

    // Template pour les catégories en mobile (menu dropdown)
    let templateCategoryMobile = `
      <li>
        <a
          href="/category/{{id}}/{{name}}"
          data-link
          class="block border-b border-[#444] px-6 py-3 font-['Lexend_Deca'] text-[15px] text-white transition-colors hover:text-[#44d62c]">
          {{name}}
        </a>
      </li>
      `;

    let listCategoriesDesktop = '';
    let listCategoriesMobile = '';

    data.forEach(category => {
      listCategoriesDesktop += genericRenderer(templateCategoryDesktop, {
        id: category.id,
        name: category.name,
      });
      listCategoriesMobile += genericRenderer(templateCategoryMobile, {
        id: category.id,
        name: category.name,
      });
    });
    
    // Remplacer les placeholders dans le template
    let templateEnd = template; // template est en read only
    templateEnd = templateEnd.replaceAll("{{categoriesD}}", listCategoriesDesktop);
    templateEnd = templateEnd.replaceAll("{{categoriesM}}", listCategoriesMobile);
    // Par défaut, on met /login (on peut rajouter la vérif après)
    return templateEnd;
  },

  dom: function (data) {
    return htmlToFragment( HeaderView.html(data) );
  },
}


export { HeaderView };

  