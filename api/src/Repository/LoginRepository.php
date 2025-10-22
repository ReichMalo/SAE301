<?php

require_once("src/Repository/EntityRepository.php");
require_once("src/Class/Login.php");

class LoginRepository extends EntityRepository {

    public function __construct(){
        parent::__construct();
    }

    public function findByEmail($email): ?Login{
        $requete = $this->cnx->prepare("SELECT * FROM Utilisateur WHERE email = :email");
        $requete->bindValue(':email', $email, PDO::PARAM_STR);
        if (!$requete->execute()) return null;

        $answer = $requete->fetch(PDO::FETCH_OBJ);
        if ($answer == false) return null;

        $user = new Login($answer->id ?? 0);
        if (isset($answer->email)) $user->setEmail($answer->email);

        if (isset($answer->mdpHash)){
            $user->setPasswordHash($answer->mdpHash);
        }


        return $user;
    }

    public function find($id): ?Login{
        return null;
    }

    public function findAll(): array {
        return [];
    }

    public function delete($id): bool{
        return false;
    }

    public function update($user): bool{
        return false;
    }

    public function save($user): bool{
        $requete = $this->cnx->prepare("INSERT INTO Utilisateur (email, mdpHash) VALUES (:email, :mdpHash)");
        $email = $user->getEmail();
        $password = $user->getPassword();

        $requete->bindValue(':email', $email, PDO::PARAM_STR);
        $requete->bindValue(':mdpHash', $password, PDO::PARAM_STR);

        if (!$requete->execute()) return false;

        $id = $this->cnx->lastInsertId();
        $user->setId($id);
    return true;
    }
}