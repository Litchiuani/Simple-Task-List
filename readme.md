# TO_DO_LIST_APP

Application de gestion de tâches (Todolist) full stack, développée avec React pour le frontend et Node.js / Express pour le backend.

## Description

TO_DO_LIST_APP permet aux utilisateurs de créer, consulter, modifier et supprimer des tâches. Le frontend en React communique avec une API REST construite avec Node.js et Express, qui gère la logique métier et la persistance des données.

## Fonctionnalités

- Ajouter une nouvelle tâche
- Marquer une tâche comme terminée ou non terminée
- Modifier le contenu d'une tâche
- Supprimer une tâche
- Afficher la liste des tâches

## Stack technique

Frontend : React, JavaScript, HTML, CSS
Backend : Node.js, Express, API RESTful
Autres : Git et GitHub pour le versioning

## Installation

Cloner le dépôt :

git clone https://github.com/Litchiuani/TO_DO_LIST_APP.git
cd TO_DO_LIST_APP

Installer les dépendances du backend :

cd server
npm install

Installer les dépendances du frontend :

cd ../client
npm install

## Configuration

Créer un fichier .env dans le dossier server avec les variables nécessaires, par exemple le port du serveur et l'URL de la base de données si utilisée.

## Utilisation

Démarrer le backend :

cd server
npm start

Le serveur tourne par défaut sur https://simple-task-list--lucia-theodora.replit.app/

Démarrer le frontend :

cd client
npm start

L'application est accessible sur https://simple-task-list--lucia-theodora.replit.app/

## Spécification de l'API

GET /api/tasks : récupérer la liste de toutes les tâches
GET /api/tasks/:id : récupérer une tâche par son ID
POST /api/tasks : créer une nouvelle tâche
PUT /api/tasks/:id : modifier une tâche existante
DELETE /api/tasks/:id : supprimer une tâche

Une tâche contient généralement : un identifiant, un titre, un statut (terminée ou non) et une date de création.

## Roadmap

- Authentification utilisateur
- Persistance en base de données
- Filtres et recherche de tâches
- Déploiement du frontend et du backend
- Tests unitaires

## Auteur

Litchiuani — projet réalisé dans le cadre de l'apprentissage du développement full stack.

## Licence

Projet sous licence MIT.
