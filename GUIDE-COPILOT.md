# Guide Copilot du simulateur de dés

## Ce qui a été mis en place

| Fichier | Rôle | Quand Copilot le lit |
|---|---|---|
| `.github/copilot-instructions.md` | Contexte et règles générales du projet. | Pour guider les réponses et le travail dans le projet. |
| `.github/instructions/documentation.instructions.md` | Consignes de rédaction Markdown. | Quand Copilot travaille sur un fichier `.md`. |
| `.github/skills/faire-evoluer-poc-web/SKILL.md` | Méthode pour cadrer et réaliser une petite évolution. | Quand on demande ce skill ou que Copilot le juge pertinent. |
| `.github/skills/faire-evoluer-poc-web/modele-demande.md` | Modèle pour préciser une évolution. | Quand le skill est suivi. |
| `.github/agents/relecteur.agent.md` | Agent de relecture qui ne modifie pas les fichiers. | Quand on choisit l’agent `relecteur`. |
| `GUIDE-COPILOT.md` | Présent guide de démarrage. | Quand Copilot consulte ce document ; il n’est pas une instruction générale. |

## Comment ça marche

- **Instructions générales** : le cadre commun du projet, comme une courte fiche de consignes posée sur le bureau.
- **Instructions ciblées** : des consignes qui ne s’appliquent qu’à certains fichiers ; ici, aux documents Markdown.
- **Skill** : une recette en étapes qu’on peut réutiliser pour une tâche, ici faire évoluer le POC sans le compliquer.
- **Agent** : un rôle spécialisé ; le relecteur examine et classe les remarques sans toucher aux fichiers.

Copilot peut tenir compte des instructions applicables à un fichier et du contexte de la conversation. Un skill ou un agent ne remplace pas les règles générales.

## Tester le simulateur

Ouvrez `index.html` dans un navigateur récent, puis cliquez sur **Lancer les dés**. Pour les étapes de vérification, consultez [`README.md`](./README.md).

## Tester en 5 minutes

1. **Vérifier le contexte général.** Dans Copilot Chat, demande :

   > Résume le but du projet et propose la plus petite première étape utile. N’invente pas de technologie absente du projet.

   **Résultat attendu :** Copilot mentionne le simulateur personnel de trois dés, l’art ASCII, le hasard à chaque lancer, une courte animation et la priorité au minimalisme. Il signale que le choix technique reste à confirmer.

2. **Vérifier les références.** Demande :

   > Explique où sont définies les priorités du projet. Ajoute `.github/copilot-instructions.md` et `GUIDE-COPILOT.md` à la liste References de cette réponse.

   **Résultat attendu :** la réponse explique le rôle des instructions générales et du guide. Vérifie dans la liste **References** de Copilot Chat que les deux fichiers y apparaissent ; si l’interface ne les affiche pas, ajoute-les comme contexte et réessaie.

3. **Vérifier l’agent de relecture.** Choisis l’agent `relecteur` et demande :

   > Relis les personnalisations Copilot du projet sans modifier aucun fichier. Classe les problèmes éventuels en bloquant, à améliorer ou suggestion.

   **Résultat attendu :** l’agent rend une relecture classée, sans changement de fichier. Si aucun défaut n’est établi, il le dit explicitement.

## Faire évoluer

- **Modifier une règle :** ajuste `.github/copilot-instructions.md` si elle concerne le projet entier ; ajuste le fichier ciblé seulement si elle concerne les documents Markdown.
- **Ajouter une instruction ciblée :** crée un fichier dans `.github/instructions/` uniquement quand des fichiers de ce type existent et qu’ils ont réellement besoin de consignes particulières. Limite-toi à deux fichiers ciblés.
- **Créer un skill :** utilise `/create-skill` dans Copilot Chat si cette commande est disponible, puis vérifie son nom, sa description, ses étapes et ses exemples. Sinon, suis la structure du skill existant.
- **Créer un agent :** pars du fichier `relecteur.agent.md`, choisis un rôle distinct, et ne déclare que des outils disponibles et nécessaires.
- **Documenter une décision technique :** remplace les TODO concernés après que le choix a été fait ; ne transforme pas une hypothèse en convention.

## Ce qu’il ne faut pas faire

- Ne jamais placer de mot de passe, clé, jeton ou donnée personnelle dans les instructions ou les exemples.
- Éviter les fichiers de règles longs : une consigne courte et utile vaut mieux qu’un catalogue rigide.
- Ne pas répéter la même règle dans les instructions générales et ciblées.
- Ne pas ajouter de dépendance, d’architecture ou d’agent sans besoin concret.
- Ne pas présenter comme vérifiée une commande, une technologie ou un comportement encore inconnu.

## Dépannage

| Symptôme | Cause possible | Solution |
|---|---|---|
| Copilot ignore une règle générale. | Les instructions ne sont peut-être pas chargées dans ce contexte. | Vérifie le chemin `.github/copilot-instructions.md` et démarre une nouvelle conversation dans le projet. |
| Une consigne documentaire ne s’applique pas. | Le fichier peut ne pas correspondre à `**/*.md`. | Vérifie son extension et le motif `applyTo` dans le frontmatter. |
| Le skill n’est pas proposé. | Copilot ne l’a peut-être pas sélectionné automatiquement ou il n’est pas disponible dans l’interface. | Demande explicitement le skill `faire-evoluer-poc-web` et vérifie que `SKILL.md` est au bon emplacement. |
| L’agent ne se lance pas ou modifie des fichiers. | La configuration peut ne pas être reconnue ou le mauvais agent peut être choisi. | Vérifie le frontmatter, sélectionne `relecteur` et rappelle qu’il doit seulement relire. |
| Une référence manque dans la réponse. | Le fichier n’a peut-être pas été ajouté au contexte de la conversation. | Ajoute le fichier à la liste References si l’interface le permet, puis repose la question. |

## Liste des TODO à compléter

- Technologies retenues : HTML, CSS et JavaScript natifs, sans dépendance.
- TODO: préciser les conventions de code une fois qu’elles existent dans le projet.
- Lancement et vérification : ouvrir `index.html` dans un navigateur récent ; les étapes figurent dans [`README.md`](./README.md).
