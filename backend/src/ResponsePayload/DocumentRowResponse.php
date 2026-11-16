<?php

namespace App\ResponsePayload;

use Symfony\Component\DependencyInjection\Attribute\Exclude;

#[Exclude]
final readonly class DocumentRowResponse
{
    public function __construct(
        public string $id,
        public string $name,
        public string $type,
        public string $status,
        public int $size,
        public string $createdAt,
        public bool $sample,
        public int $indexedPassages,
    ) {}
}
