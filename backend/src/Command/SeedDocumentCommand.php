<?php

namespace App\Command;

use App\Entity\Document;
use Doctrine\ORM\EntityManagerInterface;
use Symfony\Component\Console\Attribute\AsCommand;
use Symfony\Component\Console\Command\Command;
use Symfony\Component\Console\Output\OutputInterface;

#[AsCommand(name: 'app:seed-document', description: 'Saves one sample document.')]
final class SeedDocumentCommand
{
    public function __construct(private readonly EntityManagerInterface $entityManager) {}

    public function __invoke(OutputInterface $output): int
    {
        // $document = new Document('From SQLite.txt', 'This note was saved through Doctrine.');
        $document = new Document(
            'Second SQLite sample.txt',
            'This is the text of the second sample.',
        );

        $this->entityManager->persist($document);
        $this->entityManager->flush();

        $output->writeln('Saved one sample document.');

        return Command::SUCCESS;
    }
}
