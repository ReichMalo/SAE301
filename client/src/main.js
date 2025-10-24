import { Router } from "./lib/router.js";
import { AboutPage } from "./pages/about/page.js";
import { HomePage } from "./pages/home/page.js";
import { ProductsPage } from "./pages/products/page.js";
import { ProductDetailPage } from "./pages/productDetail/page.js";
import { CategoryFilterPage } from "./pages/categoryFilter/page.js";
import { LoginPage } from "./pages/login/page.js";
import { SignupPage } from "./pages/signup/page.js";
import { ProfilePage } from "./pages/profile/page.js";
import { CartPage } from "./pages/cart/page.js";
import { loginData } from "./data/login.js";

import { RootLayout } from "./layouts/root/layout.js";
import { The404Page } from "./pages/404/page.js";

const router = new Router('app');

router.addLayout("/", RootLayout);

async function LoginPageGuard() {
    let isLogged = await loginData.IamLogged();
    if (isLogged === "true") {
        router.navigate("/profile");
        return null;
    }
    return LoginPage();
}


async function SignupPageGuard() {
    let isLogged = await loginData.IamLogged();
    if (isLogged === "true") {
        router.navigate("/profile");
        return null;
    }
    return SignupPage();
}

router.addRoute("/", HomePage);
router.addRoute("/about", AboutPage);

router.addRoute("/products", ProductsPage);
router.addRoute("/products/:id/:slug", ProductDetailPage);

router.addRoute("/category/:id/:categoryName", CategoryFilterPage);
router.addRoute("/login", LoginPageGuard);
router.addRoute("/signup", SignupPageGuard);

router.addRoute("/profile", ProfilePage);
router.addRoute("/cart", CartPage);

router.addRoute("*", The404Page);

// Démarrer le routeur
router.start();