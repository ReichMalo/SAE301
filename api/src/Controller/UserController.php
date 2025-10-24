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
            return "false";
        }

        $id = $_SESSION['user_id'] ?? null;
        if ($id){
            $u = $this->users->find($id);
            return $u == null ? "false" : $u;
        }
        return "false";
    }

    protected function processPatchRequest(HttpRequest $request) {
        if (!isset($_SESSION['auth']) || $_SESSION['auth'] !== true) {
            return false;
        }

        $id = $_SESSION['user_id'] ?? null;
        if (!$id) return false;

        $json = $request->getJson();
        $data = json_decode($json);
        if ($data == null) return false;

        $u = $this->users->find($id);
        if ($u == null) return false;

        if (isset($data->prenom)) $u->setFirstname($data->prenom);
        if (isset($data->nom)) $u->setLastname($data->nom);
        if (isset($data->email)) $u->setEmail($data->email);

        return $this->users->update($u) ? $u : "false";
    }
}