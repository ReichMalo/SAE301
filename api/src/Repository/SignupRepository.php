<?php

require_once("src/Repository/EntityRepository.php");
require_once("src/Class/Signup.php");

class SignupRepository extends EntityRepository {

    public function __construct(){
        parent::__construct();
    }

    public function findByEmail($email): ?Signup{
        $requete = $this->cnx->prepare("SELECT * FROM Utilisateur WHERE email = :email");
        $requete->bindValue(':email', $email, PDO::PARAM_STR);
        if (!$requete->execute()) return null;

        $answer = $requete->fetch(PDO::FETCH_OBJ);
        if ($answer == false) return null;

        $user = new Signup($answer->id ?? 0);
        if (isset($answer->email)) $user->setEmail($answer->email);
        if (isset($answer->prenom)) $user->setFirstname($answer->prenom);
        if (isset($answer->nom)) $user->setLastname($answer->nom);
        if (isset($answer->mdpHash) && $answer->mdpHash !== null) $user->setPasswordHash($answer->mdpHash);

        return $user;
    }

    public function save($data): bool{
        $requete = $this->cnx->prepare("INSERT INTO Utilisateur (email, mdpHash, prenom, nom) VALUES (:email, :mdpHash, :prenom, :nom)");

        $requete->bindValue(':email', $data->email, PDO::PARAM_STR);
        $requete->bindValue(':mdpHash', password_hash($data->password, PASSWORD_DEFAULT), PDO::PARAM_STR);
        $requete->bindValue(':prenom', $data->firstname, PDO::PARAM_STR);
        $requete->bindValue(':nom', $data->lastname, PDO::PARAM_STR);

        return $requete->execute();
    }

    public function find($id): ?Signup{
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
}