<?php

namespace App\Controller;

use App\Entity\Document;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

final class DocumentController extends AbstractController
{
    #[Route('/api/documents', name: 'api_documents_list', methods: ['GET'])]
    public function list(EntityManagerInterface $entityManager): JsonResponse
    {
        $documentRows = $this->getDocumentRows($entityManager);
        return $this->json(['documents' => $documentRows]);
    }

    private function getDocumentRows(EntityManagerInterface $entityManager): array
    {
        $documents = $entityManager->getRepository(Document::class)->findAll();

        $rows = [];
        foreach ($documents as $document) {
            $rows[] = [
                'id' => (string) $document->getId(),
                'name' => $document->getName(),
                'type' => 'txt',
                'status' => 'imported',
                'size' => strlen($document->getContent()),
                'createdAt' => $document->getCreatedAt()->format(DATE_ATOM),
                'sample' => true,
                'indexedPassages' => 0,
            ];
        }

        return $rows;
    }
}
