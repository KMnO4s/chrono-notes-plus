# Ignorer certaines sessions dans la moyenne

## Comportement
- Ajouter une case « Ignorer pour la moyenne » à chaque session dans l’historique des statistiques détaillées.
- Cocher une session la retire uniquement du calcul de la moyenne ; décocher la réintègre immédiatement.
- Les sessions restent visibles et conservées. Le temps total, le nombre de sessions, la dernière utilisation, la session la plus longue et la plus courte ne changent pas.
- Afficher une indication « Ignorée pour la moyenne » sur les sessions concernées, ainsi que le nombre de sessions prises en compte sous la moyenne.
- Si toutes les sessions sont ignorées, afficher « Aucune session prise en compte » plutôt qu’une moyenne trompeuse de zéro dans la fenêtre. Dans l’export CSV, laisser la moyenne vide dans ce cas.
- En lecture seule, montrer les exclusions existantes sans permettre de les modifier.
- Conserver le défilement actuel de l’ensemble du contenu de la fenêtre, et traduire les nouveaux libellés en français et en anglais.

## Sauvegarde et compatibilité
- Sauvegarder le choix pour chaque session dans la note Standard Notes via le mécanisme existant.
- Les anciennes sessions restent toutes incluses par défaut.
- Conserver les exclusions dans l’export JSON existant.
- Appliquer le même calcul à la moyenne affichée et à la moyenne de l’export CSV, sans modifier les autres valeurs exportées.

## Détails techniques
- Ajouter un champ facultatif `excludedFromAverage` au type `Session`.
- Modifier `calculateAverageSession` pour filtrer uniquement les sessions dont ce champ vaut `true`, puis diviser par le nombre de sessions restantes. Garder le retour numérique zéro en l’absence de sessions retenues ; traiter séparément l’affichage de ce cas.
- Transmettre à `StatisticsDialog` une commande de modification ciblée d’une session et le statut lecture seule depuis `Chronometer`.
- Mettre à jour les sessions sans changer les autres propriétés de statistiques, en utilisant la mise à jour d’état existante dans `Index` pour éviter d’écraser une modification simultanée du chronomètre.
- Ajouter les libellés au dictionnaire partagé et adapter uniquement la colonne moyenne du CSV lorsque toutes les sessions sont exclues.

## Vérifications
- Tests du calcul : anciennes sessions incluses, exclusion d’une seule session, réintégration, aucune session et toutes les sessions exclues.
- Vérifier qu’une exclusion ne modifie aucun autre indicateur ni les données de la session.
- Vérifier dans l’interface sur ordinateur et mobile : exclusion/réintégration, indication du nombre retenu, lecture seule et défilement.
- Vérifier avec un hôte Standard Notes simulé que les choix sont sauvegardés et restaurés à la réouverture, et contrôler les exports JSON et CSV.
