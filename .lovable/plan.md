## Modifications demandées

### 1. Formulaire de contact → email vers wommatsn@gmail.com
Activer **Lovable Cloud** + **Lovable Emails** (domaine email requis) pour envoyer réellement les messages du formulaire.
- Créer une route serveur publique `src/routes/api/public/contact.ts` qui valide les données (Zod, déjà côté client) et envoie un email à `wommatsn@gmail.com` avec les coordonnées du visiteur + son message (reply-to = email du visiteur).
- Mettre à jour `ContactSection.tsx` pour appeler cette route au submit (au lieu du `setTimeout` simulé), conserver le toast de succès / ajouter un toast d'erreur.
- Template React Email simple dans `src/lib/email-templates/contact-message.tsx` (sujet : « Nouveau message WOMMAT — {prénom nom} »).

> Prérequis : activation de Lovable Cloud + configuration d'un domaine d'envoi (étape guidée). Sans domaine email vérifié, l'envoi réel n'est pas possible.

### 2. Coordonnées (siège, téléphones, support)
Mettre à jour `ContactSection.tsx` et `Footer.tsx` :
- Adresse : **SOFRACO, villa n°123, Thiès, Sénégal**
- Téléphones : **+221 77 535 14 93** et **+221 76 329 20 00**
- Email : **wommatsn@gmail.com**
- Ajouter une mention : *« Vous pouvez aussi contacter le support WOMMAT directement depuis l'application en envoyant votre message à `wommatsupport`. »*
- Mettre à jour l'iframe Google Maps pour pointer sur **Thiès, Sénégal** (au lieu de Dakar).

### 3. Section Fonctionnalités
Dans `src/content/wommat.ts`, retirer l'entrée **« Historique médical »** de `FEATURES` (la grille passera de 16 à 15 cartes, mise en page conservée).

### 4. Pain point « Longues files d'attente »
Dans `src/content/wommat.ts` (`PAIN_POINTS`), enrichir la description de *Longues files d'attente* avec la phrase :
> « Trop de temps devant le guichet et moins face au médecin — pourtant les patients ne se rendent pas dans les structures de santé pour payer. »

(affichée sous le titre, dans la même carte)

---

## Questions avant implémentation

1. **Activation Lovable Cloud + domaine email** : ok pour l'activer maintenant ? Quel domaine utiliser pour expédier les emails (ex. `notify.wommat.sn`) ? Sans domaine vérifié l'envoi réel ne fonctionnera pas.
2. **Si pas de domaine prêt tout de suite** : je peux brancher temporairement le formulaire pour qu'il ouvre le client mail du visiteur (mailto vers wommatsn@gmail.com) en attendant — confirmez-vous ce fallback ?
