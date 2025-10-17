import { htmlToFragment } from "../../lib/utils.js";
import template from "./template.html?raw";

// HeaderView est un composant statique
// on ne fait que charger le template HTML
// en donnant la possibilité de l'avoir sous forme html ou bien de dom
let HeaderView = {
  html: function () {
    return template;
  },

  dom: function () {
    return htmlToFragment(template);
  },


}

export { HeaderView };

  // <li>
  //     <a
  //       href="/products"
  //       data-link
  //       class="font-['Lexend_Deca'] text-[17px] leading-[0.758] font-normal tracking-[0.85px] text-white transition-colors hover:text-[#44d62c]"
  //     >
  //       produits
  //     </a>
  //   </li>


  // <li>
  //     <a
  //       href="#"
  //       class="font-['Lexend_Deca'] text-[17px] leading-[0.758] font-normal tracking-[0.85px] text-white transition-colors hover:text-[#44d62c]"
  //     >
  //       catégorie 1
  //     </a>
  //   </li>
  //   <li>
  //     <a
  //       href="#"
  //       class="font-['Lexend_Deca'] text-[17px] leading-[0.758] font-normal tracking-[0.85px] text-white transition-colors hover:text-[#44d62c]"
  //     >
  //       catégorie 2
  //     </a>
  //   </li>
  //   <li>
  //     <a
  //       href="#"
  //       class="font-['Lexend_Deca'] text-[17px] leading-[0.758] font-normal tracking-[0.85px] text-white transition-colors hover:text-[#44d62c]"
  //     >
  //       catégorie 3
  //     </a>
  //   </li>

  // <li>
  //     <a
  //       href="#"
  //       class="block border-b border-[#444] px-6 py-3 font-['Lexend_Deca'] text-[15px] text-white transition-colors hover:text-[#44d62c]"
  //     >
  //       catégorie 1
  //     </a>
  //   </li>

  //   <!-- Category 2 Link -->
  //   <li>
  //     <a
  //       href="#"
  //       class="block border-b border-[#444] px-6 py-3 font-['Lexend_Deca'] text-[15px] text-white transition-colors hover:text-[#44d62c]"
  //     >
  //       catégorie 2
  //     </a>
  //   </li>

  //   <!-- Category 3 Link -->
  //   <li>
  //     <a
  //       href="#"
  //       class="block px-6 py-3 font-['Lexend_Deca'] text-[15px] text-white transition-colors hover:text-[#44d62c]"
  //     >
  //       catégorie 3
  //     </a>
  //   </li>
  