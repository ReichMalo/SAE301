<?php
require_once "src/Controller/EntityController.php";
require_once "src/Repository/CartRepository.php";

class CartController extends EntityController {

    private CartRepository $cart;

    public function __construct(){
        $this->cart = new CartRepository();
    }

    protected function processGetRequest(HttpRequest $request) {
        if (!isset($_SESSION['auth']) || $_SESSION['auth'] !== true) {
            return false;
        }

        $id = $_SESSION['user_id'] ?? null;
        if ($id){
            $c = $this->cart->findByUserId($id);
            return $c == null ? "n" : $c;
        }
        return false;
    }

    protected function processPostRequest(HttpRequest $request) {
        if (!isset($_SESSION['auth']) || $_SESSION['auth'] !== true) {
            return false;
        }

        $id = $_SESSION['user_id'] ?? null;
        if (!$id) return false;

        $json = $request->getJson();
        $data = json_decode($json);
        if ($data == null) return false;

        $action = $request->getId("action");
        
        if ($action == "add") {
            return $this->cart->addItem($id, $data->product_id ?? null, $data->quantity ?? 1) ? true : false;
        } elseif ($action == "update") {
            return $this->cart->updateItem($id, $data->product_id ?? null, $data->quantity ?? 0) ? true : false;
        } elseif ($action == "remove") {
            return $this->cart->removeItem($id, $data->product_id ?? null) ? true : false;
        } elseif ($action == "clear") {
            return $this->cart->clearCart($id) ? true : false;
        }

        return false;
    }
}