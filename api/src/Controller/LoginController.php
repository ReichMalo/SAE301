<?php
require_once "src/Controller/EntityController.php";
require_once "src/Repository/LoginRepository.php";

// This class inherits the jsonResponse method and the $cnx property from the parent class EntityController
// Only the process????Request methods need to be (re)defined.

class LoginController extends EntityController {

    private LoginRepository $users;

    public function __construct(){
        $this->users = new LoginRepository();
    }

    protected function processGetRequest(HttpRequest $request) {
        $logout = $request->getParam("logout");

        if (isset($logout)) {
            $_SESSION['auth'] = false;
            unset($_SESSION['user_id']);
            return "true";
        }

        if (isset($_SESSION['auth']) && $_SESSION['auth'] === true) {
            return "true";
        }
        return "false";
    }

    protected function processPostRequest(HttpRequest $request){
        $json = $request->getJson();
        $obj = json_decode($json);
        if ($obj == null) return false;

        $email = $obj->email ?? null;
        $password = $obj->password ?? null;
        if ($email == null || $password == null) return false;

        $user = $this->users->findByEmail($email);
        if ($user == null) return false;

        if ($user->verifyPassword($password)) {
            session_regenerate_id(true);
            $_SESSION['auth'] = true;
            $_SESSION['user_id'] = $user->getId();
            return "true";
        } else {
            return "false";
        }
    }
}
