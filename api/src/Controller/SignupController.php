<?php
require_once "src/Controller/EntityController.php";
require_once "src/Repository/SignupRepository.php";


class SignupController extends EntityController {

    private SignupRepository $users;

    public function __construct(){
        $this->users = new SignupRepository();
    }

    protected function processGetRequest(HttpRequest $request) {
        return false;
    }

    protected function processPostRequest(HttpRequest $request) {
        $json = $request->getJson();
        $data = json_decode($json);
        
        if (!isset($data->email) || !isset($data->password) || !isset($data->firstname) || !isset($data->lastname)) {
            return false;
        }
        
        $existingUser = $this->users->findByEmail($data->email);
        if ($existingUser != null) {
            return false;
        }

        return $this->users->save($data) ? "true" : "false";
    }
}
?>