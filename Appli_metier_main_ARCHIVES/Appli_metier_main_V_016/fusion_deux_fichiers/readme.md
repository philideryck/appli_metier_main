RECHERCHES

Créer deux tableaux objets issus de deux fichiers csv 
fusionner ces deux tableaux d'objet dans un troisième tableau d'objet les lignes dont les informations de la colonne pivot choisie par un combo correspondent
puis l'afficher avec toutes les colonnes des deux premiers tableau dans un navigateur mise en page bootstrap
puis selectionner le colonnes à afficher
puis afficher dans un navigateur mise en page bootstrap
puis inserer un combo par colonne pour filtrer les information de cette colonne
prévoir un bouton de réinitialisation des filtres de colonne

L'utilisateur peut exporter les données filtrées vers un nouveau fichier CSV.
Prévoir deux icônes au début de chaque ligne pour visualiser des données des colonnes "FEB" et "Entrée dans les comptes 

Création du graphique : 
Nous utilisons Chart.js pour créer :
- un 1er graphique à barres avec uniquement les données dont le nom des colonnes commençant par "FEB" qui seront présentées par ordre décroissant d'année et affichant les chiffres ;
- un 2ème graphique à barres avec uniquement les données dont le nom des colonnes commençant par "Entrées" qui seront présentées par ordre décroissant et affichant les chiffres ;

AJOUTER DES COLLAPSES POUR LES DIFFERENTS PARAGRAGRAPHES
AJOUTER UN POP-UP POUR INDIQUER DE DOUBLE-CLIQUER POUR FAIRE APPARAÏTRE LE GRAND-MODAL

-----------------------------------------------------------------------------------------------------------------

Voici une solution complète en HTML et JavaScript, avec mise en page Bootstrap pour permettre la fusion de deux fichiers CSV sur une colonne pivot choisie, la sélection des colonnes à afficher, la création de combos pour filtrer les informations de chaque colonne, et l'ajout d'un bouton de réinitialisation des filtres.

Fonctionnalités principales :

    Fusion et sélection de colonnes : Vous pouvez fusionner deux fichiers CSV sur une colonne pivot sélectionnée et choisir les colonnes à afficher.
    Filtrage et réinitialisation : Des combos permettent de filtrer les données dans le tableau, et un bouton réinitialise les filtres.
    Export des données filtrées : Les données filtrées peuvent être exportées en CSV.
    Visualisation des détails dans un modal : Lors du double-clic sur une ligne, un modal affiche les détails des colonnes numériques spécifiques.
    Collapses pour organisation : Les différentes sections sont organisées dans des collapses pour un meilleur affichage.
    Pop-up d'information : Un pop-up temporaire informe l'utilisateur de la fonctionnalité de double-clic pour afficher les détails dans un modal.

Instructions :

    Téléchargez deux fichiers CSV.
    Sélectionnez la colonne pivot pour la fusion.
    Sélectionnez les colonnes à afficher.
    Appliquez des filtres si nécessaire.
    Double-cliquez sur une ligne pour afficher les détails dans le modal.
    Exportez les données filtrées en CSV.

Avec cette solution, vous avez une interface réactive et complète pour fusionner, filtrer et explorer des données CSV, tout en facilitant l'export et l'affichage des détails spécifiques.

