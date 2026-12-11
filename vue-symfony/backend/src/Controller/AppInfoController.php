<?php

namespace App\Controller;

use App\Enum\AppMode;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\DependencyInjection\Attribute\Autowire;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\Routing\Attribute\Route;

final class AppInfoController extends AbstractController
{
    private const string APP_INFO_PATH = '/api/app-info';
    private const string APP_INFO_ROUTE_NAME = 'api_app_info';
    private const string JSON_FORMAT = 'json';
    private const string MODE_KEY = 'mode';
    private const string MODE_PARAMETER = '%env(enum:' . AppMode::class . ':APP_MODE)%';

    #[Route(
        path: self::APP_INFO_PATH,
        name: self::APP_INFO_ROUTE_NAME,
        methods: [Request::METHOD_GET],
        format: self::JSON_FORMAT,
    )]
    public function show(#[Autowire(self::MODE_PARAMETER)] AppMode $mode): JsonResponse
    {
        $payload = [self::MODE_KEY => $mode->value];

        return $this->json($payload);
    }
}
