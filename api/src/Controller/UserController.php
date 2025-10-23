<?php
require_once "src/Controller/EntityController.php";
require_once "src/Repository/UserRepository.php";

// This class inherits the jsonResponse method and the $cnx property from the parent class EntityController
// Only the process????Request methods need to be (re)defined.

class UserController extends EntityController {

    private UserRepository $users;

    public function __construct(){
        $this->users = new UserRepository();
    }

    protected function processGetRequest(HttpRequest $request) {
        if (!isset($_SESSION['auth']) || $_SESSION['auth'] !== true) {
            return false;
        }

        $id = $_SESSION['user_id'] ?? null;
        if ($id){
            $u = $this->users->find($id);
            return $u == null ? false : $u;
        }
        return false;
    }

    protected function processPostRequest(HttpRequest $request) {
        return false;
    }
}