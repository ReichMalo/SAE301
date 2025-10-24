<?php

require_once("src/Repository/EntityRepository.php");
require_once("src/Class/Cart.php");

class CartRepository extends EntityRepository {

    public function __construct(){
        parent::__construct();
    }

    public function findByUserId($userId): ?array{
        $requete = $this->cnx->prepare("
            SELECT p.id, p.name, p.prix, pa.quantity 
            FROM Panier pa
            JOIN Product p ON pa.product_id = p.id
            WHERE pa.user_id = :user_id
        ");
        $requete->bindValue(':user_id', $userId, PDO::PARAM_INT);
        if (!$requete->execute()) return null;

        $items = $requete->fetchAll(PDO::FETCH_OBJ);
        if (!$items) return null;

        $carts = [];
        foreach ($items as $item) {
            $cart = new Cart($item->id, $userId, $item->id, $item->quantity);
            $cart->setName($item->name);
            $cart->setPrix($item->prix);
            $carts[] = $cart;
        }

        return $carts;
    }

    public function addItem($userId, $productId, $quantity): bool{
        if (!$productId) return false;
        
        $requete = $this->cnx->prepare("
            INSERT INTO Panier (user_id, product_id, quantity) 
            VALUES (:user_id, :product_id, :quantity)
            ON DUPLICATE KEY UPDATE quantity = quantity + :quantity
        ");
        $requete->bindValue(':user_id', $userId, PDO::PARAM_INT);
        $requete->bindValue(':product_id', $productId, PDO::PARAM_INT);
        $requete->bindValue(':quantity', $quantity, PDO::PARAM_INT);

        return $requete->execute();
    }

    public function updateItem($userId, $productId, $quantity): bool{
        if (!$productId) return false;

        $requete = $this->cnx->prepare("UPDATE Panier SET quantity = :quantity WHERE user_id = :user_id AND product_id = :product_id");
        $requete->bindValue(':user_id', $userId, PDO::PARAM_INT);
        $requete->bindValue(':product_id', $productId, PDO::PARAM_INT);
        $requete->bindValue(':quantity', $quantity, PDO::PARAM_INT);

        return $requete->execute();
    }

    public function removeItem($userId, $productId): bool{
        if (!$productId) return false;

        $requete = $this->cnx->prepare("DELETE FROM Panier WHERE user_id = :user_id AND product_id = :product_id");
        $requete->bindValue(':user_id', $userId, PDO::PARAM_INT);
        $requete->bindValue(':product_id', $productId, PDO::PARAM_INT);

        return $requete->execute();
    }

    public function clearCart($userId): bool{
        $requete = $this->cnx->prepare("DELETE FROM Panier WHERE user_id = :user_id");
        $requete->bindValue(':user_id', $userId, PDO::PARAM_INT);

        return $requete->execute();
    }

    public function find($id): ?Cart{
        return null;
    }

    public function findAll(): array {
        return [];
    }

    public function delete($id): bool{
        return false;
    }

    public function update($item): bool{
        return false;
    }

    public function save($item): bool{
        return false;
    }
}