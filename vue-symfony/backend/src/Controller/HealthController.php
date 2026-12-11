<?php

namespace App\Controller;

use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

final class HealthController extends AbstractController
{
    private const string HEALTH_PATH = '/api/health';
    private const string HEALTH_ROUTE_NAME = 'api_health';
    private const string STATUS_KEY = 'status';
    private const string STATUS_OK = 'ok';

    #[Route(path: self::HEALTH_PATH, name: self::HEALTH_ROUTE_NAME, methods: [Request::METHOD_GET])]
    public function check(): JsonResponse
    {
        return $this->json([self::STATUS_KEY => self::STATUS_OK]);
    }
}
