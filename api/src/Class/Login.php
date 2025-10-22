<?php
require_once ('Entity.php');

class Login extends Entity {
    private int $id;
    private ?string $email = null;
    private ?string $password = null;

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
            "email" => $this->email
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

    public function setPasswordHash(?string $hash): self
    {
        $this->password = $hash;
        return $this;
    }

    public function setId(int $id): self
    {
        $this->id = $id;
        return $this;
    }

    public function verifyPassword(string $password): bool
    {
        return $this->password !== null && password_verify($password, $this->password);
    }
}


