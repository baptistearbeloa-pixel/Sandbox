---
name: faire-evoluer-poc-web
description: Aide à cadrer et réaliser une petite évolution du simulateur web sans complexité superflue. À utiliser quand une demande porte sur l’ajout ou l’ajustement d’un comportement du POC.
---
<!-- Rôle de ce fichier · donner une méthode réutilisable pour faire évoluer le POC ; ajuster les étapes si le projet prend forme. -->

1. Reformule le résultat visible attendu, en une phrase.
2. Consulte les fichiers concernés et les règles du projet avant de proposer un changement.
3. Vérifie que l’évolution concerne bien le lancer de trois dés, leur rendu ASCII ou leur courte animation.
4. Repère la manière déjà utilisée par le projet ; ne suppose ni langage ni structure absents des fichiers.
5. Choisis le changement le plus petit qui répond au besoin, sans dépendance ni abstraction supplémentaire non justifiée.
6. Si une décision importante manque, pose une question ; sinon, signale clairement l’hypothèse retenue.
7. Modifie uniquement les éléments nécessaires et conserve les comportements existants qui ne sont pas concernés.
8. Vérifie le résultat avec les moyens présents dans le projet ; n’invente pas de commande de test.
9. Résume les fichiers touchés, le résultat et les vérifications réellement effectuées.
10. Note avec « TODO: » toute information qui reste à confirmer.

Pour cadrer la demande, utiliser le [modèle de demande](./modele-demande.md).
