<?php

namespace App\Entity;

use Doctrine\DBAL\Types\Types;
use Doctrine\ORM\Mapping as ORM;

#[ORM\Entity]
#[ORM\Table(name: 'documents')]
class Document
{
    #[ORM\Id]
    #[ORM\GeneratedValue]
    #[ORM\Column]
    private ?int $id = null;

    #[ORM\Column]
    private \DateTimeImmutable $createdAt;

    private const string MARKDOWN_TYPE = 'md';
    private const string TEXT_TYPE = 'txt';

    public function __construct(
        #[ORM\Column(length: 255)]
        private string $name,
        #[ORM\Column(type: Types::TEXT)]
        private string $content,
    ) {
        $this->createdAt = new \DateTimeImmutable();
    }

    public function getId(): ?int
    {
        return $this->id;
    }

    public function getName(): string
    {
        return $this->name;
    }

    public function getContent(): string
    {
        return $this->content;
    }

    public function getCreatedAt(): \DateTimeImmutable
    {
        return $this->createdAt;
    }

    public function getFileType(): string
    {
        $extension = strtolower(pathinfo($this->name, PATHINFO_EXTENSION));

        return $extension === self::MARKDOWN_TYPE
            ? self::MARKDOWN_TYPE
            : self::TEXT_TYPE;
    }
}
