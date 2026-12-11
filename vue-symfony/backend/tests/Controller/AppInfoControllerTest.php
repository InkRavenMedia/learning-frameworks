<?php

namespace App\Tests\Controller;

use PHPUnit\Framework\Attributes\WithEnvironmentVariable;
use Symfony\Bundle\FrameworkBundle\Test\WebTestCase;

final class AppInfoControllerTest extends WebTestCase
{
    #[WithEnvironmentVariable('APP_MODE', 'demo')]
    public function testReportsDemoMode(): void
    {
        $this->assertAppMode('demo');
    }

    #[WithEnvironmentVariable('APP_MODE', 'live')]
    public function testReportsLiveMode(): void
    {
        $this->assertAppMode('live');
    }

    #[WithEnvironmentVariable('APP_MODE', 'invalid')]
    public function testReturnsJsonForInvalidModeConfiguration(): void
    {
        $client = self::createClient(['debug' => false]);
        $client->request('GET', '/api/app-info');

        self::assertResponseStatusCodeSame(500);
        self::assertResponseHeaderSame('Content-Type', 'application/json');
        $payload = json_decode($client->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR);
        self::assertSame(500, $payload['status']);
        self::assertSame('Internal Server Error', $payload['detail']);
    }

    private function assertAppMode(string $expectedMode): void
    {
        $client = self::createClient();
        $client->request('GET', '/api/app-info');

        self::assertResponseStatusCodeSame(200);
        self::assertResponseHeaderSame('Content-Type', 'application/json');
        self::assertSame(
            ['mode' => $expectedMode],
            json_decode($client->getResponse()->getContent(), true, flags: JSON_THROW_ON_ERROR),
        );
    }
}
