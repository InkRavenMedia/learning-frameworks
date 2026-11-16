<?php

namespace App\RequestPayload;

use Symfony\Component\DependencyInjection\Attribute\Exclude;
use Symfony\Component\Validator\Constraints as Assert;

#[Exclude]
final readonly class CreateDocumentInput
{
    private const string TRIM_NORMALIZER = 'trim';

    public function __construct(
        #[Assert\NotBlank(normalizer: self::TRIM_NORMALIZER)]
        #[Assert\Length(max: 200, normalizer: self::TRIM_NORMALIZER)]
        public string $name,
        #[Assert\NotBlank(normalizer: self::TRIM_NORMALIZER)]
        #[Assert\Length(max: 1_048_576, countUnit: Assert\Length::COUNT_BYTES)]
        public string $text,
    ) {}
}
