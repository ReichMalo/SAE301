<?php

require_once("src/Repository/EntityRepository.php");
require_once("src/Class/User.php");

class UserRepository extends EntityRepository {

    public function __construct(){
        parent::__construct();
    }

    public function find($id): ?User{
        $requete = $this->cnx->prepare("SELECT id, nom, prenom, email FROM Utilisateur WHERE id = :id");
        $requete->bindValue(':id', $id, PDO::PARAM_INT);
        if (!$requete->execute()) return null;

        $answer = $requete->fetch(PDO::FETCH_OBJ);
        if ($answer == false) return null;

        $user = new User($answer->id ?? 0);
        if (isset($answer->email)) $user->setEmail($answer->email);
        if (isset($answer->prenom)) $user->setFirstname($answer->prenom);
        if (isset($answer->nom)) $user->setLastname($answer->nom);

        return $user;
    }

    public function findAll(): array {
        return [];
    }

    public function delete($id): bool{
        return false;
    }

    public function update($user): bool{
        $requete = $this->cnx->prepare("UPDATE Utilisateur SET nom = :nom, prenom = :prenom, email = :email WHERE id = :id");
        
        $requete->bindValue(':id', $user->getId(), PDO::PARAM_INT);
        $requete->bindValue(':nom', $user->getLastname(), PDO::PARAM_STR);
        $requete->bindValue(':prenom', $user->getFirstname(), PDO::PARAM_STR);
        $requete->bindValue(':email', $user->getEmail(), PDO::PARAM_STR);

        return $requete->execute();
    }

    public function save($user): bool{
        return false;
    }
}