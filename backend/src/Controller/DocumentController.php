<?php

namespace App\Controller;

use App\Entity\Document;
use App\ResponsePayload\DocumentRowResponse;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

final class DocumentController extends AbstractController
{
    #[Route('/api/documents', name: 'api_documents_list', methods: ['GET'])]
    public function list(EntityManagerInterface $entityManager): JsonResponse
    {
        $documents = $this->getDocumentRows($entityManager);

        return $this->json(['documents' => $documents]);
    }

    private function getDocumentRows(EntityManagerInterface $entityManager): array
    {
        $documentRecords = $entityManager->getRepository(Document::class)->findAll();
        $rows = [];
        foreach ($documentRecords as $document) {
            $rows[] = $this->toDocumentRow($document);
        }

        return $rows;
    }

    private function toDocumentRow(Document $document): DocumentRowResponse
    {
        return new DocumentRowResponse(
            id: (string) $document->getId(),
            name: $document->getName(),
            type: 'txt',
            status: 'imported',
            size: strlen($document->getContent()),
            createdAt: $document->getCreatedAt()->format(DATE_ATOM),
            sample: true,
            indexedPassages: 0,
        );
    }
}
