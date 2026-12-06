# Culture musicale — design

**Demande (Sirius) :** une rubrique d'anecdotes sur les grands musiciens de tous les temps (vie, combats, œuvres), un compositeur par jour ; et une rubrique « histoire de la musique » en cartes de 5 minutes. Toutes les musiques (classique, jazz, chanson, rock/pop, reggae, musiques arabes, israéliennes, de film…). Suggestions acceptées : vrai/légende, écouter, frise, lus + série, quiz.

## Contenu (écrit par Claude, vérifié)
- 30 compositeurs (Hildegarde de Bingen → Morricone), 12 cartes d'histoire (Antiquité → aujourd'hui). Ajouts par lots à la demande.
- Chaque anecdote porte un statut : ✅ attesté (documents de l'époque), ❓ discuté (récit tardif, versions qui divergent, hypothèse), 🎭 légende (démentie). Chaque fiche cite ses sources.
- Œuvres à écouter : lien de recherche YouTube (pas de vidéo choisie sans vérification).
- Liens vers la réserve quand un morceau existe (Beethoven → Ode à la joie, Lettre à Élise ; Mozart → Ah vous dirai-je maman ; Bach → Menuet en sol, qui n'est pas de lui).
- Aucune citation longue d'œuvres protégées ; paroles de chansons jamais reproduites.

## Fonctionnement
- `/culture` : le compositeur du jour (rotation déterministe par date locale), série de jours, frise des époques avec leurs cartes, tous les compositeurs filtrables par famille de musique.
- `/culture/compositeur/:id`, `/culture/histoire/:id` : fiche, « Lu ✓ », quiz de 2 questions, précédent/suivant.
- Stockage local : ids lus, jours de lecture (série) ; inclus dans l'export de la progression.
