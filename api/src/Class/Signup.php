<?php

require_once ('Entity.php');

class Signup extends Entity {
    private int $id;
    private ?string $email = null;
    private ?string $password = null;
    private ?string $firstname = null;
    private ?string $lastname = null;

    public function __construct(int $id){
        $this->id = $id;
    }

    public function getId(): int
    {
        return $this->id;
    }

    public function jsonSerialize(): mixed{
        return [
            "id" => $this->id,
            "email" => $this->email,
            "firstname" => $this->firstname,
            "lastname" => $this->lastname
        ];
    }

    public function getEmail(): ?string
    {
        return $this->email;
    }

    public function setEmail(string $email): self
    {
        $this->email = $email;
        return $this;
    }

    public function getPassword(): ?string
    {
        return $this->password;
    }

    public function setPassword(string $password): self
    {
        $this->password = password_hash($password, PASSWORD_DEFAULT);
        return $this;
    }

    public function getFirstname(): ?string
    {
        return $this->firstname;
    }

    public function setFirstname(string $firstname): self
    {
        $this->firstname = $firstname;
        return $this;
    }

    public function getLastname(): ?string
    {
        return $this->lastname;
    }

    public function setLastname(string $lastname): self
    {
        $this->lastname = $lastname;
        return $this;
    }

    public function setId(int $id): self
    {
        $this->id = $id;
        return $this;
    }
}
?>