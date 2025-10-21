<?php

require_once("src/Repository/EntityRepository.php");
require_once("src/Class/Product.php");


/**
 *  Classe ProductRepository
 * 
 *  Cette classe représente le "stock" de Product.
 *  Toutes les opérations sur les Product doivent se faire via cette classe 
 *  qui tient "synchro" la bdd en conséquence.
 * 
 *  La classe hérite de EntityRepository ce qui oblige à définir les méthodes  (find, findAll ... )
 *  Mais il est tout à fait possible d'ajouter des méthodes supplémentaires si
 *  c'est utile !
 *  
 */
class ProductRepository extends EntityRepository {

    public function __construct(){
        // appel au constructeur de la classe mère (va ouvrir la connexion à la bdd)
        parent::__construct();
    }

    public function find($id): ?Product{
        /*
            La façon de faire une requête SQL ci-dessous est "meilleur" que celle vue
            au précédent semestre (cnx->query). Notamment l'utilisation de bindParam
            permet de vérifier que la valeur transmise est "safe" et de se prémunir
            d'injection SQL.
        */
        $requete = $this->cnx->prepare("select * from Product where id=:value"); // prepare la requête SQL
        $requete->bindParam(':value', $id); // fait le lien entre le "tag" :value et la valeur de $id
        $requete->execute(); // execute la requête
        $answer = $requete->fetch(PDO::FETCH_OBJ);
        
        if ($answer==false) return null; // may be false if the sql request failed (wrong $id value for example)
        
        $p = new Product($answer->id);
        $p->setName($answer->name);
        $p->setIdcategory($answer->category);
        $p->setPrix($answer->prix);
        $p->getImage();
        $p->setDescription($answer->description);

        $requete = $this->cnx->prepare("select * from gallery where product_id=:product_id ORDER BY OrderImage");
        $requete->bindParam(':product_id', $id);
        $requete->execute();
        $answer = $requete->fetch(PDO::FETCH_OBJ);

        while($answer != null){
            $filename = $answer->url;
            $p->addImage($filename);
            $answer = $requete->fetch(PDO::FETCH_OBJ);
        }
        return $p;
    }

    public function findAll() {
        $requete = $this->cnx->prepare("select * from Product");
        $requete->execute();
        $answer = $requete->fetchAll(PDO::FETCH_OBJ);

        $res = [];
        foreach($answer as $obj){
            $p = new Product($obj->id);
            $p->setName($obj->name);
            $p->setIdcategory($obj->category);
            $p->setPrix($obj->prix);
            $p->setDescription($obj->description);
            
            // Récupère les images de la galerie pour ce produit
            $requeteGallery = $this->cnx->prepare("select * from gallery where product_id=:product_id ORDER BY OrderImage");
            $requeteGallery->bindParam(':product_id', $obj->id);
            $requeteGallery->execute();
            $images = $requeteGallery->fetch(PDO::FETCH_OBJ);
            
            while($images != null){
                $p->addImage($images->url);
                $images = $requeteGallery->fetch(PDO::FETCH_OBJ);
            }
            
            array_push($res, $p);
        }
       
        return $res;
    }

    public function save($product){
        $requete = $this->cnx->prepare("insert into Product (name, category) values (:name, :idcategory)");
        $name = $product->getName();
        $idcat = $product->getIdcategory();
        $requete->bindParam(':name', $name );
        $requete->bindParam(':idcategory', $idcat);
        $answer = $requete->execute(); // an insert query returns true or false. $answer is a boolean.

        if ($answer){
            $id = $this->cnx->lastInsertId(); // retrieve the id of the last insert query
            $product->setId($id); // set the product id to its real value.
            return true;
        }
          
        return false;
    }

    //findAllByCategory($cat)
    public function findAllByCategory($cat) {
        $requete = $this->cnx->prepare("select * from Product where category=:category");
        $requete->bindParam(':category', $cat);
        $requete->execute();
        $answer = $requete->fetchAll(PDO::FETCH_OBJ);

        $res = [];
        foreach($answer as $obj){
            $p = new Product($obj->id);
            $p->setName($obj->name);
            $p->setIdcategory($obj->category);
            $p->setPrix($obj->prix);
            $p->setDescription($obj->description);
            
            // Récupère les images de la galerie pour ce produit
            $requeteGallery = $this->cnx->prepare("select * from gallery where product_id=:product_id ORDER BY OrderImage");
            $requeteGallery->bindParam(':product_id', $obj->id);
            $requeteGallery->execute();
            $images = $requeteGallery->fetch(PDO::FETCH_OBJ);
            
            while($images != null){
                $p->addImage($images->url);
                $images = $requeteGallery->fetch(PDO::FETCH_OBJ);
            }
            
            array_push($res, $p);
        }
       
        return $res;
    }

    public function delete($id){
        // Not implemented ! TODO when needed !
        return false;
    }

    public function update($product){
        // Not implemented ! TODO when needed !
        return false;
    }

   
    
}