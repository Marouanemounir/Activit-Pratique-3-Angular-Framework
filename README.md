# 📦 Gestion de Catalogue de Produits | Angular 19

### **Activité Pratique N°3 - Module JEE & Middleware**
> *Intégration Full-stack basée sur les modèles réactifs modernes.*

---

## 📖 Présentation du Projet
Ce projet consiste en une interface frontend performante, développée avec une **architecture Standalone**, pour la gestion d'un catalogue de produits. L'application assure la liaison entre un backend **Spring Boot / J2EE** et une interface utilisateur réactive, en privilégiant l'efficacité de la gestion d'état et la modularité.

## 🎯 Objectifs Pédagogiques
- **Architecture Découplée** : Transition des NgModules vers une approche moderne Standalone.
- **Gestion d'État Réactive** : Implémentation des **Angular Signals** pour une réactivité granulaire, réduisant la charge de détection des changements.
- **Nouveau Control Flow** : Utilisation des syntaxes `@for`, `@if`, et `@empty` pour des templates plus lisibles et performants.

---

## ✨ Fonctionnalités Principales
- 🔍 **Recherche en Temps Réel** : Filtrage optimisé via des liaisons de données réactives.
- 🛠️ **Opérations CRUD Dynamiques** :
    - Récupération et affichage des produits via une API REST.
    - Modification de l'état de disponibilité (Actif/Inactif) avec retour visuel immédiat.
    - Suppression sécurisée avec boîte de dialogue de confirmation.
- 📱 **Interface Responsive** : Design minimaliste et fluide utilisant **Bootstrap 5**.
- 🌐 **Communication Réseau** : Configuration centralisée du `HttpClient` dans `app.config.ts`.

---

## 🛠️ Environnement Technique

| Couche | Technologie |
| :--- | :--- |
| **Framework** | Angular 19 (Standalone Components) |
| **Langage** | TypeScript (Typage Strict) |
| **Réactivité** | Angular Signals & RxJS (Observables) |
| **Design** | Bootstrap 5 (via CDN) |
| **Client API** | HttpClient natif avec `provideHttpClient()` |
| **Backend Cible** | API REST Spring Boot / J2EE |

---

## 📂 Architecture des Dossiers

```plaintext
src/app/
├── models/             # Définition des interfaces (Product.ts)
├── services/           # Logique d'accès aux données et HTTP (ProductService.ts)
├── products/           # Composant Standalone (Logique + Template)
├── app.config.ts       # Fournisseurs globaux et configuration Router
└── app.routes.ts       # Logique de routage centralisée
```

---

## 🚀 Installation et Utilisation

### 1. Prérequis
- **Node.js** : v18.x ou supérieur
- **Angular CLI** : v19.x
- **Backend** : Assurez-vous que votre API Spring Boot est active sur `http://localhost:8080/products`.

### 2. Configuration

```bash
# Cloner le dépôt
git clone https://github.com/AbdelaliSaadali/Activite_Pratique_N3_Angular_Framework.git

# Accéder au répertoire
cd Activite_Pratique_N3_Angular_Framework

# Installer les dépendances
npm install

# Lancer le serveur de développement
ng serve --open
```

---

## 👤 Auteur
**Marouane Mounir**  
*Élève Ingénieur à l'ENSET Mohammedia (Filière BDCC-II)*

---
*Projet réalisé dans le cadre du cursus académique JEE & Middleware.*
