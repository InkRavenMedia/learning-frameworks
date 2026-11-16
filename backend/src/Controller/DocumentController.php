<?php

namespace App\Controller;

use App\Entity\Document;
use Doctrine\ORM\EntityManagerInterface;
use App\RequestPayload\CreateDocumentInput;
use App\ResponsePayload\DocumentRowResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;

final class DocumentController extends AbstractController
{
    private const string DOCUMENTS_PATH = '/api/documents';
    private const string LIST_ROUTE_NAME = 'api_documents_list';
    private const string CREATE_ROUTE_NAME = 'api_documents_create';
    private const string JSON_FORMAT = 'json';
    private const string DOCUMENTS_KEY = 'documents';
    private const string DOCUMENT_KEY = 'document';

    #[Route(path: self::DOCUMENTS_PATH, name: self::LIST_ROUTE_NAME, methods: [Request::METHOD_GET])]
    public function list(EntityManagerInterface $entityManager): JsonResponse
    {
        $documents = $this->getDocumentRows($entityManager);

        return $this->json([self::DOCUMENTS_KEY => $documents]);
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

    #[Route(
        path: self::DOCUMENTS_PATH,
        name: self::CREATE_ROUTE_NAME,
        methods: [Request::METHOD_POST],
        format: self::JSON_FORMAT,
    )]
    public function create(
        #[MapRequestPayload(acceptFormat: self::JSON_FORMAT)]
        CreateDocumentInput $input,
        EntityManagerInterface $entityManager,
    ): JsonResponse {
        $document = new Document(trim($input->name), $input->text);
        $entityManager->persist($document);
        $entityManager->flush();

        return $this->json(
            [self::DOCUMENT_KEY => $this->toDocumentRow($document)],
            Response::HTTP_CREATED,
        );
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
