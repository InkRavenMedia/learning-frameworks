<?php

namespace App\ResponsePayload;

use Symfony\Component\DependencyInjection\Attribute\Exclude;

#[Exclude]
final readonly class DocumentDetailResponse
{
    public function __construct(
        public DocumentRowResponse $metadata,
        public string $text,
    ) {}
}
