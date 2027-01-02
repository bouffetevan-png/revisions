/* Contenu de l'espace anglais. Pour ajouter une phrase : niveau|phrase anglaise avec *l'expression clé*|traduction|remarque */
const PHRASES=`
A2|I *used to* live in a small village.|Avant, j'habitais dans un petit village.|used to + verbe : une habitude passée, terminée.
A2|I'm *looking forward to* the weekend.|J'ai hâte d'être au week-end.|Après to, ici, on met un nom ou un verbe en -ing.
A2|It *takes* me ten minutes to walk to work.|Il me faut dix minutes pour aller au travail à pied.|It takes + personne + durée + to + verbe.
A2|*How long* have you been here?|Depuis combien de temps es-tu ici ?|La situation continue : present perfect.
A2|I don't *feel like* going out tonight.|Je n'ai pas envie de sortir ce soir.|feel like + verbe en -ing.
A2|Could you *speak up*, please?|Pourriez-vous parler plus fort, s'il vous plaît ?|speak up : parler plus fort.
A2|I *ran out of* milk this morning.|Je n'avais plus de lait ce matin.|run out of : tomber à court de.
A2|She *got up* late and missed the bus.|Elle s'est levée tard et a raté le bus.|get up : se lever. miss : rater.
A2|What do you *do for a living*?|Que fais-tu dans la vie ?|On ne dit pas « what is your work ».
A2|I *agree with* you on this point.|Je suis d'accord avec toi sur ce point.|agree est un verbe : jamais « I am agree ».
A2|He's *in charge of* the whole team.|Il est responsable de toute l'équipe.|in charge of : responsable de.
A2|Let me *know* if you need anything.|Dis-moi si tu as besoin de quelque chose.|let me know : tiens-moi au courant.
A2|I was *about to* call you.|J'étais sur le point de t'appeler.|be about to : être sur le point de.
A2|It *depends on* the weather.|Ça dépend du temps.|On, pas « of ».
A2|I can't *afford* a new car.|Je n'ai pas les moyens de m'acheter une nouvelle voiture.|afford : avoir les moyens de.
A2|We *ended up* eating at home.|On a fini par manger à la maison.|end up + -ing : finir par.
A2|Can I *borrow* your pen?|Je peux t'emprunter ton stylo ?|borrow : emprunter. lend : prêter.
A2|*What's* the weather *like*?|Quel temps fait-il ?|what … like demande une description.
A2|I'm *fed up with* this noise.|J'en ai marre de ce bruit.|fed up with : en avoir assez de.
A2|You *should* see a doctor.|Tu devrais voir un médecin.|should + verbe sans to.
A2|I *forgot* to lock the door.|J'ai oublié de fermer la porte à clé.|forget to do : oublier de faire.
A2|She's *good at* solving problems.|Elle est douée pour résoudre les problèmes.|good at + -ing.
A2|Is there *anything* else I can do?|Y a-t-il autre chose que je puisse faire ?|anything dans les questions.
A2|He *didn't* tell me the truth.|Il ne m'a pas dit la vérité.|Après did, le verbe reste à la base.
A2|I'd *rather* stay at home.|Je préférerais rester à la maison.|would rather + verbe sans to.
A2|Turn left, then go *straight on*.|Tournez à gauche, puis allez tout droit.|straight on : tout droit.
A2|The film was *better than* I expected.|Le film était meilleur que ce à quoi je m'attendais.|good, better, the best.
A2|I've *already* finished my homework.|J'ai déjà fini mes devoirs.|already se place entre have et le verbe.
A2|How often do you *work out*?|Tu fais du sport tous les combien ?|work out : faire de l'exercice.
A2|*Never mind*, it isn't important.|Laisse tomber, ce n'est pas important.|never mind : ce n'est pas grave.
B1|I've been *putting off* this task for weeks.|Je repousse cette tâche depuis des semaines.|put off : remettre à plus tard.
B1|She *came up with* a brilliant idea.|Elle a trouvé une idée brillante.|come up with : trouver, imaginer.
B1|We need to *figure out* what went wrong.|Il faut qu'on comprenne ce qui n'a pas marché.|figure out : comprendre, trouver.
B1|He *turned down* the job offer.|Il a refusé l'offre d'emploi.|turn down : refuser.
B1|*As far as I know*, the meeting is cancelled.|Autant que je sache, la réunion est annulée.|Utile pour rester prudent.
B1|I'm not *used to* speaking in public.|Je n'ai pas l'habitude de parler en public.|be used to + -ing. À ne pas confondre avec used to + verbe.
B1|It's *worth* trying at least once.|Ça vaut la peine d'essayer au moins une fois.|be worth + -ing.
B1|You *might as well* ask her directly.|Tu ferais aussi bien de lui demander directement.|might as well : autant.
B1|The party has to *deal with* a serious crisis.|Le parti doit faire face à une crise grave.|deal with : gérer, affronter.
B1|*Instead of* complaining, suggest something.|Au lieu de te plaindre, propose quelque chose.|instead of + -ing.
B1|They *carried on* despite the rain.|Ils ont continué malgré la pluie.|carry on : continuer. despite + nom.
B1|I can't *get over* how fast this game runs.|Je n'en reviens pas de la fluidité de ce jeu.|can't get over : ne pas en revenir.
B1|The more you practise, *the easier* it gets.|Plus on pratique, plus ça devient facile.|the more…, the + comparatif.
B1|He *pretended* not to hear me.|Il a fait semblant de ne pas m'entendre.|pretend : faire semblant, pas « prétendre ».
B1|*Actually*, I've never been to London.|En fait, je ne suis jamais allé à Londres.|actually : en fait, pas « actuellement ».
B1|She *eventually* accepted the compromise.|Elle a fini par accepter le compromis.|eventually : finalement, pas « éventuellement ».
B1|I *attended* a lecture on climate policy.|J'ai assisté à un cours magistral sur la politique climatique.|attend : assister à. lecture : cours, conférence.
B1|Could you *give me a hand* with these boxes?|Tu peux me donner un coup de main avec ces cartons ?|give someone a hand : aider.
B1|I *wish* I had more free time.|J'aimerais avoir plus de temps libre.|wish + prétérit : un regret sur le présent.
B1|He *reminds me of* my brother.|Il me rappelle mon frère.|remind someone of.
B1|Make sure you *back up* your files.|Pense à sauvegarder tes fichiers.|back up : sauvegarder.
B1|The vote was *called off* at the last minute.|Le vote a été annulé à la dernière minute.|call off : annuler.
B1|We're *running late*, hurry up!|On est en retard, dépêche-toi !|be running late : être en train de prendre du retard.
B1|I didn't mean to *hurt your feelings*.|Je ne voulais pas te blesser.|mean to : avoir l'intention de.
B1|She *keeps* interrupting me.|Elle n'arrête pas de m'interrompre.|keep + -ing : ne pas arrêter de.
B1|He *set up* his own charity.|Il a créé sa propre association caritative.|set up : créer, monter.
B1|That *makes sense*.|C'est logique.|make sense : avoir du sens, se tenir.
B1|*It's up to you*.|C'est à toi de décider.|up to : à qui revient la décision.
B1|I'll *let you know* as soon as I hear from them.|Je te préviens dès que j'ai de leurs nouvelles.|Après as soon as, pas de will.
B1|The town council *is supposed to* vote tomorrow.|Le conseil municipal est censé voter demain.|be supposed to : être censé.
B1|He *blamed* me for the mistake.|Il m'a reproché l'erreur.|blame someone for.
B1|We *can't help* laughing when he talks.|On ne peut pas s'empêcher de rire quand il parle.|can't help + -ing.
B1|*By the time* we arrived, it was over.|Le temps qu'on arrive, c'était fini.|by the time : au moment où, c'était déjà.
B1|I *took* his silence *for granted*.|Je considérais son silence comme acquis.|take for granted : tenir pour acquis.
B1|She *stood up for* her friend.|Elle a pris la défense de son amie.|stand up for : défendre.
B1|The news *spread* very quickly.|La nouvelle s'est répandue très vite.|spread, spread, spread : invariable.
B2|The reform *is likely to* face strong opposition.|La réforme va probablement se heurter à une forte opposition.|be likely to : il est probable que.
B2|He *got away with* lying to everyone.|Il a menti à tout le monde sans être puni.|get away with : s'en tirer impunément.
B2|We must *take into account* every point of view.|Nous devons prendre en compte tous les points de vue.|take into account, ou take … into account.
B2|*Provided that* you work regularly, you'll succeed.|À condition de travailler régulièrement, tu réussiras.|provided that : pourvu que.
B2|The minister *dodged* the question.|Le ministre a esquivé la question.|dodge : esquiver, comme dans un jeu.
B2|She *pointed out* a flaw in my reasoning.|Elle a relevé une faille dans mon raisonnement.|point out : faire remarquer.
B2|I'd *be better off* without a television.|Je me porterais mieux sans télévision.|be better off : être dans une meilleure situation.
B2|The bill was *passed* by a narrow majority.|La proposition de loi a été adoptée à une courte majorité.|a bill : un texte en discussion. a law : une loi.
B2|*Had I known*, I would have come earlier.|Si j'avais su, je serais venu plus tôt.|Inversion : plus soutenu que if I had known.
B2|He *went out of his way* to help us.|Il s'est mis en quatre pour nous aider.|go out of one's way : faire un effort particulier.
B2|The two issues are *closely linked*.|Les deux questions sont étroitement liées.|closely linked, closely related.
B2|I *strongly disagree* with that statement.|Je suis en total désaccord avec cette affirmation.|strongly disagree, mais completely agree.
B2|Young voters feel *left behind*.|Les jeunes électeurs se sentent laissés pour compte.|left behind : laissé de côté.
B2|The campaign *failed to* convince undecided voters.|La campagne n'a pas réussi à convaincre les indécis.|fail to : ne pas réussir à.
B2|*On the one hand* it's cheap; *on the other hand* it's unreliable.|D'un côté, c'est bon marché ; de l'autre, ce n'est pas fiable.|Pour peser deux arguments.
B2|This measure could *backfire*.|Cette mesure pourrait se retourner contre ses auteurs.|backfire : produire l'effet inverse.
B2|We need to *bridge the gap* between rich and poor.|Il faut réduire le fossé entre riches et pauvres.|bridge the gap : combler l'écart.
B2|He *tends to* jump to conclusions.|Il a tendance à tirer des conclusions hâtives.|tend to ; jump to conclusions.
B2|*No matter how* hard I try, I can't remember it.|J'ai beau essayer, je n'arrive pas à m'en souvenir.|no matter how : peu importe combien.
B2|The speech *struck a chord* with the audience.|Le discours a touché le public.|strike a chord : trouver un écho.
B2|They *brought up* the subject of pensions.|Ils ont abordé la question des retraites.|bring up : aborder, ou élever un enfant.
B2|I *had* my computer *repaired* last week.|J'ai fait réparer mon ordinateur la semaine dernière.|have + objet + participe : faire faire.
B2|It's *high time* we did something about it.|Il est grand temps qu'on fasse quelque chose.|high time + prétérit.
B2|The evidence doesn't *back up* his claims.|Les preuves n'appuient pas ses affirmations.|back up : soutenir. claim : affirmation.
B2|*Rather than* banning it, they decided to tax it.|Plutôt que de l'interdire, ils ont décidé de le taxer.|rather than : plutôt que de.
B2|She *ruled out* any alliance with them.|Elle a exclu toute alliance avec eux.|rule out : exclure.
B2|The city has *undergone* major changes.|La ville a connu de grands changements.|undergo, underwent, undergone.
B2|I'm *not entirely convinced* by that argument.|Je ne suis pas tout à fait convaincu par cet argument.|Désaccord poli, très anglais.
B2|He *kept his word* in the end.|Il a fini par tenir parole.|keep one's word.
B2|The law was *meant to* protect workers.|La loi était censée protéger les travailleurs.|be meant to : avoir pour but de.
B2|We'll *cross that bridge when we come to it*.|On verra ça le moment venu.|Chaque chose en son temps.
B2|She *can't stand* being told what to do.|Elle ne supporte pas qu'on lui dise quoi faire.|can't stand + -ing, ici au passif.
B2|The plot is *far-fetched*, but I enjoyed it.|L'intrigue est tirée par les cheveux, mais j'ai bien aimé.|far-fetched : peu crédible.
B2|You *needn't have* worried.|Tu n'avais pas besoin de t'inquiéter.|needn't have + participe : tu l'as fait pour rien.
B2|They *reached an agreement* after hours of talks.|Ils sont parvenus à un accord après des heures de discussions.|reach an agreement, pas « find ».
C1|*Not only did* he refuse, but he also insulted us.|Non seulement il a refusé, mais en plus il nous a insultés.|Inversion après not only en tête de phrase.
C1|The report *sheds light on* a neglected issue.|Le rapport éclaire une question négligée.|shed light on : éclairer un sujet.
C1|*Were it not for* her support, I would have given up.|Sans son soutien, j'aurais abandonné.|Forme soutenue de if it were not for.
C1|His argument doesn't *hold water*.|Son argument ne tient pas debout.|hold water : tenir la route.
C1|The policy has *far-reaching* consequences.|Cette politique a des conséquences considérables.|far-reaching : de grande portée.
C1|*Little did they know* that the vote would be so close.|Ils étaient loin de se douter que le vote serait si serré.|Inversion après little.
C1|We should *err on the side of* caution.|Mieux vaut pécher par excès de prudence.|err on the side of.
C1|She *played down* the seriousness of the scandal.|Elle a minimisé la gravité du scandale.|play down : minimiser.
C1|The debate *boils down to* one question.|Le débat se résume à une question.|boil down to : se ramener à.
C1|He *paid lip service to* equality.|Il n'a défendu l'égalité qu'en paroles.|pay lip service to : approuver sans agir.
C1|The government is *walking a tightrope*.|Le gouvernement marche sur une corde raide.|walk a tightrope.
C1|*It is by no means* certain that they will win.|Il n'est absolument pas certain qu'ils gagnent.|by no means : en aucune façon.
C1|The two accounts are *at odds* with each other.|Les deux récits se contredisent.|at odds with : en contradiction avec.
C1|I would *go so far as to* say it was a mistake.|J'irais jusqu'à dire que c'était une erreur.|go so far as to.
C1|The speech was *riddled with* clichés.|Le discours était truffé de clichés.|riddled with : truffé de, toujours négatif.
C1|They *turned a blind eye to* the abuses.|Ils ont fermé les yeux sur les abus.|turn a blind eye to.
C1|This *calls into question* the whole project.|Cela remet en question tout le projet.|call … into question.
C1|He has *a vested interest in* the outcome.|Il a un intérêt personnel dans le résultat.|a vested interest : un intérêt direct.
C1|*What struck me most* was her calm.|Ce qui m'a le plus frappé, c'est son calme.|What … was : mise en relief.
C1|The reform was *watered down* in committee.|La réforme a été édulcorée en commission.|water down : affaiblir, édulcorer.
C1|*Be that as it may*, we still need a decision.|Quoi qu'il en soit, il nous faut quand même une décision.|Connecteur de concession, soutenu.
C1|The idea *gained traction* among young people.|L'idée a gagné du terrain chez les jeunes.|gain traction : prendre de l'ampleur.
C1|She has *an uncanny ability* to read people.|Elle a un don troublant pour cerner les gens.|uncanny : troublant, étonnant.
C1|The figures *should be taken with a pinch of salt*.|Il faut prendre ces chiffres avec des pincettes.|Avec une pincée de sel, en anglais.
C1|He *must have been* exhausted.|Il devait être épuisé.|must have + participe : déduction sur le passé.
C1|The author *draws a distinction* between power and authority.|L'auteur fait une distinction entre pouvoir et autorité.|draw a distinction between.
C1|*Having lost* the election, she left politics.|Ayant perdu l'élection, elle a quitté la politique.|Participe : même sujet dans les deux parties.
C1|This is *a far cry from* what we were promised.|On est bien loin de ce qu'on nous avait promis.|a far cry from : très différent de.
C1|The measure is *tantamount to* censorship.|Cette mesure équivaut à de la censure.|tantamount to : revient à, souvent négatif.
C1|He *glossed over* the awkward details.|Il est passé vite sur les détails gênants.|gloss over : passer sous silence.
C1|We are *on the brink of* a major breakthrough.|Nous sommes au bord d'une avancée majeure.|on the brink of.
C1|*There is no denying that* inequality has risen.|On ne peut nier que les inégalités ont augmenté.|there is no denying that.
C1|The committee insisted that he *resign*.|La commission a exigé qu'il démissionne.|Subjonctif : base verbale, sans s.
C1|Her answer *left a lot to be desired*.|Sa réponse laissait beaucoup à désirer.|leave a lot to be desired.
C1|The plan was *doomed from the outset*.|Le plan était voué à l'échec dès le départ.|from the outset : dès le départ.
C1|They are *paving the way for* a new treaty.|Ils ouvrent la voie à un nouveau traité.|pave the way for.
C1|I *stand corrected*.|Au temps pour moi.|Pour reconnaître une erreur avec élégance.
C1|He *has a point*, albeit a minor one.|Il n'a pas tort, même si c'est un détail.|albeit : bien que, soutenu.
C1|The findings *lend weight to* her theory.|Les résultats donnent du poids à sa théorie.|lend weight to.
C1|*Seldom have* I heard such a powerful speech.|J'ai rarement entendu un discours aussi fort.|Inversion après seldom.
B2|The results *fell short of* expectations.|Les résultats n'ont pas été à la hauteur des attentes.|fall short of : ne pas atteindre.
B2|He *took* full *responsibility for* the failure.|Il a pleinement assumé la responsabilité de l'échec.|take responsibility for.
B2|The issue is *far from* settled.|La question est loin d'être réglée.|far from + adjectif ou -ing.
B2|*As long as* you're honest, I won't be angry.|Tant que tu es honnête, je ne me fâcherai pas.|as long as : tant que, à condition que.
B2|They *came to terms with* the defeat.|Ils ont fini par accepter la défaite.|come to terms with : accepter, faire son deuil de.
B2|She *made up her mind* to leave.|Elle s'est décidée à partir.|make up one's mind : se décider.
B2|The costs *outweigh* the benefits.|Les coûts l'emportent sur les bénéfices.|outweigh : peser plus lourd que.
B2|We should *look into* other options.|Nous devrions étudier d'autres options.|look into : examiner, se pencher sur.
B2|He *has every right to* be upset.|Il a tout à fait le droit d'être contrarié.|have every right to.
B2|The law *came into force* in January.|La loi est entrée en vigueur en janvier.|come into force.
B2|Public opinion has *shifted* dramatically.|L'opinion publique a radicalement changé.|shift : se déplacer, évoluer.
B2|*Given* the circumstances, he did well.|Compte tenu des circonstances, il s'en est bien sorti.|given + nom : étant donné.
B2|The mayor *came under fire* for his remarks.|Le maire a été vivement critiqué pour ses propos.|come under fire : essuyer des critiques.
B2|I *can't put my finger on* what's wrong.|Je n'arrive pas à dire précisément ce qui cloche.|put one's finger on : mettre le doigt sur.
B2|The two sides found *common ground*.|Les deux camps ont trouvé un terrain d'entente.|common ground.
C1|*On no account* should you sign this.|Vous ne devez signer cela sous aucun prétexte.|Inversion après on no account.
C1|The decision *sets a dangerous precedent*.|Cette décision crée un dangereux précédent.|set a precedent.
C1|His theory *rests on* a false assumption.|Sa théorie repose sur une hypothèse fausse.|rest on : reposer sur.
C1|The proposal *met with* fierce resistance.|La proposition s'est heurtée à une vive résistance.|meet with : rencontrer, susciter.
C1|We must not *lose sight of* the real issue.|Il ne faut pas perdre de vue la vraie question.|lose sight of.
C1|The minister *stopped short of* apologising.|Le ministre n'est pas allé jusqu'à s'excuser.|stop short of + -ing.
C1|This is *not so much* a crisis *as* a turning point.|C'est moins une crise qu'un tournant.|not so much A as B.
C1|The evidence is *inconclusive at best*.|Les preuves sont, au mieux, peu concluantes.|at best : au mieux.
C1|*Regardless of* the outcome, she has earned respect.|Quel que soit le résultat, elle a gagné le respect.|regardless of + nom.
C1|The scandal *took its toll on* his health.|Le scandale a pesé sur sa santé.|take its toll on : laisser des traces.
C1|He *has a tendency to* oversimplify.|Il a tendance à trop simplifier.|oversimplify : simplifier à l'excès.
C1|The text *lends itself to* several readings.|Le texte se prête à plusieurs lectures.|lend itself to.
C1|They *drew on* decades of research.|Ils se sont appuyés sur des décennies de recherche.|draw on : puiser dans.
C1|*Such was* the anger *that* the vote was postponed.|La colère était telle que le vote a été reporté.|such was … that : soutenu.
C1|The reform is *long overdue*.|Cette réforme aurait dû être faite depuis longtemps.|long overdue.
A2|The lift is *out of order* again.|L'ascenseur est encore en panne.|out of order : en panne.
A2|Put the *leftovers* in the fridge.|Mets les restes au frigo.|leftovers : ce qui reste d'un repas.
A2|He *tripped* on the stairs.|Il a trébuché dans l'escalier.|trip : trébucher. a trip : un voyage.
A2|My neighbours are very *noisy*.|Mes voisins sont très bruyants.|noise, noisy.
A2|The *bill*, please.|L'addition, s'il vous plaît.|Une facture, c'est aussi a bill.
A2|I can't find my *keys* anywhere.|Je ne trouve mes clés nulle part.|not … anywhere : nulle part.
A2|She *smiled* at me and waved.|Elle m'a souri et m'a fait signe de la main.|wave : faire signe de la main, ou une vague.
A2|The water is too *shallow* to swim.|L'eau n'est pas assez profonde pour nager.|shallow : peu profond. Contraire : deep.
A2|We *got lost* in the forest.|On s'est perdus dans la forêt.|get lost : se perdre.
A2|Is this seat *taken*?|Cette place est prise ?|Utile dans le train ou à la fac.
A2|He has a *sore throat*.|Il a mal à la gorge.|sore : douloureux. throat : gorge.
A2|The shop is *on the corner*.|Le magasin est au coin de la rue.|corner : coin.
A2|I *overslept* this morning.|Je ne me suis pas réveillé ce matin.|oversleep : dormir trop longtemps.
A2|Could you take the *rubbish* out?|Tu peux sortir les poubelles ?|rubbish en Grande-Bretagne, trash aux États-Unis.
A2|It's *freezing* outside, take your gloves.|Il gèle dehors, prends tes gants.|freezing : très froid. gloves : des gants.
A2|The cat is hiding *underneath* the bed.|Le chat se cache sous le lit.|underneath : en dessous.
A2|She *whispered* something in his ear.|Elle lui a murmuré quelque chose à l'oreille.|whisper : chuchoter.
A2|I need to *charge* my phone.|Il faut que je recharge mon téléphone.|charge : recharger, ou faire payer.
A2|He *threw* the ball over the wall.|Il a lancé le ballon par-dessus le mur.|throw, threw, thrown.
A2|This soup *tastes* strange.|Cette soupe a un goût bizarre.|taste : avoir le goût de, goûter.
A2|The guard *fell asleep* on his chair.|Le garde s'est endormi sur sa chaise.|fall asleep, fell asleep.
A2|We have *plenty of* time.|On a largement le temps.|plenty of : bien assez de.
A2|Her *handwriting* is hard to read.|Son écriture est difficile à lire.|hand + writing.
A2|The wind *blew* the door open.|Le vent a ouvert la porte.|blow, blew, blown : souffler.
A2|I *owe* you ten euros.|Je te dois dix euros.|owe : devoir de l'argent.
A2|Don't *waste* your time on that.|Ne perds pas ton temps avec ça.|waste : gaspiller.
A2|The stairs are *steep* and narrow.|L'escalier est raide et étroit.|steep : en forte pente.
A2|He *shook* his head and left.|Il a secoué la tête et il est parti.|shake, shook, shaken.
A2|There's a *hole* in my pocket.|J'ai un trou dans ma poche.|hole : trou. pocket : poche.
A2|The chest is *empty*.|Le coffre est vide.|chest : un coffre, ou la poitrine.
B1|The villagers *warned* us about the forest.|Les villageois nous ont mis en garde contre la forêt.|warn someone about.
B1|You'd better *duck* when he swings his axe.|Tu ferais mieux de te baisser quand il balance sa hache.|duck : se baisser. axe : hache.
B1|We're *running low on* ammo.|On commence à manquer de munitions.|run low on. ammo : ammunition.
B1|The lock is *rusty*, it won't turn.|La serrure est rouillée, elle ne veut pas tourner.|rust : la rouille. won't : refuse de.
B1|He *sneaked* past the guards.|Il est passé discrètement devant les gardes.|sneak : se faufiler.
B1|Her *grip* on the rope was slipping.|Sa prise sur la corde glissait.|grip : prise. slip : glisser.
B1|The bridge looks *sturdy* enough.|Le pont a l'air assez solide.|sturdy : solide, robuste.
B1|I *swear* I didn't touch anything.|Je jure que je n'ai touché à rien.|swear : jurer, dans les deux sens.
B1|Someone *tampered with* the brakes.|Quelqu'un a trafiqué les freins.|tamper with : trafiquer, saboter.
B1|They *dragged* the boat onto the beach.|Ils ont traîné le bateau sur la plage.|drag : traîner, tirer.
B1|The *wound* isn't deep, you'll be fine.|La blessure n'est pas profonde, ça va aller.|wound : blessure.
B1|You *startled* me!|Tu m'as fait sursauter !|startle : faire sursauter.
B1|He's *hiding* something from us.|Il nous cache quelque chose.|hide something from someone.
B1|We should *split up* and search the house.|On devrait se séparer et fouiller la maison.|La phrase à ne jamais dire dans un film d'horreur.
B1|The *rumour* turned out to be true.|La rumeur s'est révélée vraie.|turn out to be : se révéler.
B1|She *slammed* the door behind her.|Elle a claqué la porte derrière elle.|slam : claquer.
B1|He *barely* escaped with his life.|Il s'en est sorti de justesse.|barely : à peine, de justesse.
B1|I've got a *hunch* he's lying.|J'ai l'intuition qu'il ment.|a hunch : une intuition.
B1|The soup *smells delicious*.|La soupe sent délicieusement bon.|Après smell, un adjectif, pas un adverbe.
B1|They *raised money* for the hospital.|Ils ont récolté de l'argent pour l'hôpital.|raise money : lever des fonds.
B1|The *crowd* cheered when he appeared.|La foule a applaudi quand il est apparu.|crowd : foule. cheer : acclamer.
B1|He's *stubborn*, but he means well.|Il est têtu, mais ses intentions sont bonnes.|mean well : vouloir bien faire.
B1|We *bumped into* an old teacher.|On est tombés par hasard sur un ancien prof.|bump into : croiser par hasard.
B1|I *nodded*, but I didn't understand.|J'ai hoché la tête, mais je n'ai pas compris.|nod : hocher la tête.
B1|The town was *flooded* last winter.|La ville a été inondée l'hiver dernier.|flood : inondation, inonder.
B1|She *struggles* with maths.|Elle a du mal en maths.|struggle with : avoir des difficultés avec.
B1|His *behaviour* was unacceptable.|Son comportement était inacceptable.|behave : se comporter.
B1|There must be a *hidden* passage.|Il doit y avoir un passage secret.|hide, hid, hidden.
B1|The *deal* fell through at the last minute.|L'accord est tombé à l'eau au dernier moment.|fall through : échouer, ne pas se faire.
B1|He *crept* along the corridor.|Il a avancé à pas de loup dans le couloir.|creep, crept : se glisser sans bruit.
B1|We *cheered him up* with a film.|On lui a remonté le moral avec un film.|cheer someone up.
B1|The engine *roared* into life.|Le moteur a démarré en rugissant.|roar : rugir.
B1|That's a *relief*!|Quel soulagement !|relieved : soulagé.
B1|I *can't bear* that song.|Je ne supporte pas cette chanson.|can't bear : ne pas supporter.
B1|He left without a *trace*.|Il est parti sans laisser de trace.|without a trace.
B2|The suspect *fled* before the police arrived.|Le suspect s'est enfui avant l'arrivée de la police.|flee, fled, fled : fuir.
B2|The mayor *turned a deaf ear to* their complaints.|Le maire a fait la sourde oreille à leurs plaintes.|turn a deaf ear to.
B2|He was *torn between* loyalty and justice.|Il était tiraillé entre la loyauté et la justice.|torn : participe de tear, déchirer.
B2|The city is *on the verge of* collapse.|La ville est au bord de l'effondrement.|on the verge of : sur le point de.
B2|She *begged* him to spare her brother.|Elle l'a supplié d'épargner son frère.|beg : supplier. spare : épargner.
B2|They *betrayed* everything we fought for.|Ils ont trahi tout ce pour quoi nous nous sommes battus.|betray : trahir.
B2|The ship was *wrecked* in the storm.|Le navire a fait naufrage dans la tempête.|wreck : épave, détruire.
B2|He *held a grudge* for twenty years.|Il a gardé rancune pendant vingt ans.|hold a grudge against someone.
B2|The *stakes* have never been higher.|Les enjeux n'ont jamais été aussi importants.|the stakes : les enjeux.
B2|We're *outnumbered*, pull back!|Ils sont plus nombreux que nous, repli !|outnumber : surpasser en nombre.
B2|The plan has a major *drawback*.|Le plan a un inconvénient majeur.|drawback : inconvénient.
B2|He *smuggled* weapons across the border.|Il a fait passer des armes en contrebande à la frontière.|smuggle : passer en fraude. border : frontière.
B2|The council *overturned* the decision.|Le conseil a annulé la décision.|overturn : renverser, annuler.
B2|She *grew up* in a deprived area.|Elle a grandi dans un quartier défavorisé.|deprived : défavorisé.
B2|The *witness* refused to testify.|Le témoin a refusé de témoigner.|testify : témoigner devant un tribunal.
B2|His alibi is *watertight*.|Son alibi est en béton.|watertight : étanche, donc inattaquable.
B2|They *took advantage of* his kindness.|Ils ont profité de sa gentillesse.|take advantage of : profiter de, abuser de.
B2|The workers *went on strike* over wages.|Les ouvriers se sont mis en grève à cause des salaires.|go on strike : faire grève.
B2|He *narrowly* lost the election.|Il a perdu l'élection de peu.|narrowly : de justesse.
B2|The smell was *overwhelming*.|L'odeur était insoutenable.|overwhelming : écrasant, accablant.
B2|She *kept a low profile* after the scandal.|Elle s'est faite discrète après le scandale.|keep a low profile.
B2|We have to *face up to* our past.|Nous devons regarder notre passé en face.|face up to : affronter.
B2|The *ransom* was paid in cash.|La rançon a été payée en liquide.|ransom : rançon. cash : espèces.
B2|He's *reckless*, he'll get us killed.|Il est imprudent, il va nous faire tuer.|reckless : inconscient, téméraire.
B2|The truth will *come out* sooner or later.|La vérité éclatera tôt ou tard.|come out : se savoir.
B2|The law *bans* smoking in public places.|La loi interdit de fumer dans les lieux publics.|ban : interdire.
B2|I *took it for* a joke.|J'ai pris ça pour une blague.|take something for : prendre pour.
B2|The old man *mumbled* a few words.|Le vieil homme a marmonné quelques mots.|mumble : marmonner.
B2|Support for the party is *dwindling*.|Le soutien au parti s'amenuise.|dwindle : diminuer peu à peu.
B2|He *stormed out of* the meeting.|Il a quitté la réunion, furieux.|storm out : sortir en colère.
B2|They *swore an oath* to protect the king.|Ils ont prêté serment de protéger le roi.|swear an oath : prêter serment.
B2|The evidence was *planted*.|Les preuves ont été placées là exprès.|plant evidence : fabriquer des preuves.
B2|The tension was *unbearable*.|La tension était insupportable.|bear, unbearable.
B2|She *talked me into* joining the team.|Elle m'a convaincu de rejoindre l'équipe.|talk someone into doing.
B2|He *couldn't care less* about the rules.|Il se fiche complètement des règles.|couldn't care less : s'en moquer totalement.
C1|The regime *clamped down on* dissent.|Le régime a durement réprimé la contestation.|clamp down on : sévir contre.
C1|His *whereabouts* remain unknown.|On ignore toujours où il se trouve.|whereabouts : l'endroit où se trouve quelqu'un.
C1|She *saw through* his lies at once.|Elle a tout de suite percé ses mensonges à jour.|see through : ne pas être dupe.
C1|The speech was *a thinly veiled* threat.|Le discours était une menace à peine voilée.|thinly veiled : à peine voilé.
C1|The allies are *wary of* his promises.|Les alliés se méfient de ses promesses.|wary of : méfiant envers.
C1|The uprising was *ruthlessly* crushed.|Le soulèvement a été écrasé sans pitié.|uprising : soulèvement. ruthless : impitoyable.
C1|He *relinquished* power reluctantly.|Il a abandonné le pouvoir à contrecœur.|relinquish : renoncer à. reluctantly : à contrecœur.
C1|The ruins are *eerily* quiet.|Les ruines sont d'un calme inquiétant.|eerie : étrange et inquiétant.
C1|Their friendship *soured* over the years.|Leur amitié s'est dégradée avec les années.|sour : aigre, tourner au vinaigre.
C1|The report was *scathing*.|Le rapport était cinglant.|scathing : d'une sévérité cinglante.
C1|He *squandered* his inheritance.|Il a dilapidé son héritage.|squander : gaspiller. inheritance : héritage.
C1|The government *backtracked on* the tax.|Le gouvernement a fait marche arrière sur la taxe.|backtrack on : revenir sur.
C1|She is *notoriously* hard to please.|Elle est connue pour être difficile à satisfaire.|notoriously : connu, plutôt en mal.
C1|The peace is *fragile at best*.|La paix est fragile, pour ne pas dire plus.|at best : dans le meilleur des cas.
C1|He *harbours* no illusions about politics.|Il ne se fait aucune illusion sur la politique.|harbour : nourrir un sentiment, abriter.
C1|The crowd *dispersed* without incident.|La foule s'est dispersée sans incident.|disperse : se disperser.
C1|Her tone was *condescending*.|Son ton était condescendant.|condescending : qui prend de haut.
C1|The two cases are *strikingly* similar.|Les deux affaires se ressemblent de façon frappante.|strikingly : de façon frappante.
C1|They were *lulled into* a false sense of security.|On les a bercés d'un faux sentiment de sécurité.|lull : bercer, endormir la méfiance.
C1|The crisis *laid bare* deep divisions.|La crise a mis à nu de profondes divisions.|lay bare : révéler, mettre à nu.
C1|He *shrugged off* the criticism.|Il a balayé la critique d'un haussement d'épaules.|shrug : hausser les épaules.
C1|The treaty is *riddled with* loopholes.|Le traité est plein de failles.|loophole : faille juridique.
C1|Her resolve never *wavered*.|Sa détermination n'a jamais faibli.|waver : vaciller, hésiter.
C1|The plot *thickens*.|L'affaire se corse.|Expression toute faite, souvent ironique.
C1|We are *grappling with* a moral dilemma.|Nous sommes aux prises avec un dilemme moral.|grapple with : se débattre avec.
`.trim().split("\n").map((l,i)=>{const p=l.split("|");return{id:i,lv:p[0],raw:p[1],en:p[1].replace(/\*/g,""),fr:p[2],n:p[3]}});

/* Test de placement : niveau, question, choix, bon choix */
const TEST=[
["A2","She ___ to work by bus every day.",["go","goes","going"],1],
["A2","We ___ a great film last night.",["saw","have seen","see"],0],
["A2","There isn't ___ milk left.",["some","many","any"],2],
["A2","This road is ___ than the other one.",["more dangerous","dangerouser","most dangerous"],0],
["A2","Where ___ you go on holiday last year?",["did","have","were"],0],
["A2","I'm tired, so I ___ go to bed early tonight.",["am going to","going to","will to"],0],
["B1","I ___ here since 2020.",["live","have lived","am living"],1],
["B1","If it rains, we ___ at home.",["would stay","stayed","will stay"],2],
["B1","He asked me where ___.",["did I live","I lived","do I live"],1],
["B1","You ___ wear a seatbelt. It's the law.",["might","have to","could"],1],
["B1","She's interested ___ history.",["in","for","by"],0],
["B1","I enjoy ___ new people.",["to meet","meet","meeting"],2],
["B2","If I had studied, I ___ the exam.",["would pass","would have passed","had passed"],1],
["B2","The bridge ___ in 1990.",["built","has built","was built"],2],
["B2","___ the bad weather, they went hiking.",["Although","Despite","However"],1],
["B2","I wish I ___ more time when I was there.",["had had","have had","would have"],0],
["B2","The company had to ___ 200 workers.",["lay off","put up","give in"],0],
["B2","He denied ___ the window.",["to break","breaking","break"],1],
["C1","Rarely ___ such a convincing speech.",["I have heard","have I heard","I heard"],1],
["C1","The plan was ___ to failure from the start.",["doomed","riddled","bound for"],0],
["C1","They recommended that she ___ a lawyer.",["sees","saw","see"],2],
["C1","His explanation simply doesn't ___ water.",["keep","hold","carry"],1],
["C1","The new evidence calls the verdict ___ question.",["into","to","on"],0],
["C1","___ finished the report, he went home.",["Being","Having","Had"],1]
];

/* Grammaire : t titre, p explication (paragraphes), x exemples, q [phrase à trou, réponses acceptées séparées par /, explication] */
const GRAM=[
{lv:"A2",t:"Ce que je fais, ce que je suis en train de faire",p:["Le français dit « je travaille » dans les deux cas. L'anglais t'oblige à choisir : est-ce une habitude ou une vérité (I work), ou une action en cours, temporaire (I'm working) ?","Les verbes d'état comme know, want, believe ou understand ne se mettent presque jamais en -ing : on ne peut pas être « en train de » savoir."],x:[["I work in Niort.","C'est ma situation habituelle."],["I'm working, call me later.","En ce moment même."]],q:[["Be quiet, the baby ___ (sleep).","is sleeping/'s sleeping","En ce moment : be + -ing."],["Water ___ (boil) at 100 degrees.","boils","Une vérité générale, avec le s de la 3e personne."],["I ___ (not understand) this question.","do not understand","understand est un verbe d'état : pas de -ing."],["She usually ___ (get up) at seven.","gets up","usually signale une habitude."],["Look! It ___ (snow).","is snowing/'s snowing","Look! attire l'attention sur ce qui se passe maintenant."]]},
{lv:"A2",t:"Raconter au passé",p:["Dès qu'une action est terminée et située dans le passé, l'anglais prend le prétérit : I went, I saw, I played. C'est le temps du récit, là où le français utilise souvent le passé composé.","Dans les questions et les négations, c'est did qui porte le passé. Le verbe revient donc à sa forme de base : did you go, jamais « did you went »."],x:[["I went to Paris last week.","Je suis allé à Paris la semaine dernière."],["Did you enjoy it?","did porte déjà le passé."]],q:[["Yesterday I ___ (buy) a new controller.","bought","buy, bought, bought."],["She ___ (not come) to the party.","did not come","did not + base verbale."],["What time did you ___ (leave)?","leave","Après did, toujours la base."],["They ___ (be) very tired after the match.","were","be : I was, they were."],["He ___ (teach) history for ten years, then he retired.","taught","C'est terminé, il est à la retraite : prétérit."]]},
{lv:"A2",t:"Poser une question qui tient debout",p:["L'ordre ne change jamais : mot interrogatif, auxiliaire, sujet, verbe. Where do you live? Si tu oublies l'auxiliaire, l'Anglais entend une phrase cassée.","Exception : quand who ou what est le sujet, il n'y a pas d'auxiliaire. Who called you? (Qui t'a appelé ?)"],x:[["Where does she work?","where + does + she + work"],["Who told you that?","who est le sujet : pas de did."]],q:[["Where ___ your parents live?","do","your parents = they : do."],["___ she like spicy food?","does","3e personne : does, et like sans s."],["Who ___ (win) the match yesterday?","won","who est sujet : verbe au prétérit, sans did."],["Why ___ you call me last night?","did","last night : passé, donc did."],["How long ___ it take to get there by train?","does/did/will","It takes : does au présent. did ou will se défendent selon le contexte."]]},
{lv:"A2",t:"Comparer",p:["Adjectif court : on ajoute -er (cheaper). Adjectif long : on met more devant (more expensive). Jamais les deux à la fois : « more cheaper » n'existe pas.","Pour dire aussi… que : as … as. Et quelques irréguliers à connaître : good / better / best, bad / worse / worst, far / further / furthest."],x:[["This phone is cheaper than mine.","court : -er + than"],["It's not as easy as it looks.","Ce n'est pas aussi facile que ça en a l'air."]],q:[["My new card is ___ (fast) than the old one.","faster","Adjectif court : -er."],["This exam was ___ (difficult) than the last one.","more difficult/less difficult","Adjectif long : more ou less."],["It's the ___ (bad) film I've ever seen.","worst","bad, worse, the worst."],["She's as tall ___ her brother.","as","as … as."],["Your idea is ___ (good) than mine.","better","good, better, the best."]]},
{lv:"B1",t:"I did ou I have done",p:["C'est la faute numéro un des Français, parce que « j'ai fait » ressemble à « I have done ». Pose-toi une question : est-ce que je dis quand ? Si la date est là, ou dans ta tête, c'est le prétérit : I saw him yesterday.","Le present perfect relie le passé à maintenant : ce qui compte, c'est le résultat ou l'expérience, pas la date. I've lost my keys veut dire : je ne les ai toujours pas."],x:[["I've finished the game.","Je l'ai fini : voilà où j'en suis."],["I finished it on Friday.","Date précise : prétérit."]],q:[["I ___ (see) that film last week.","saw","last week : date, donc prétérit."],["___ you ever ___ (eat) sushi? (les deux mots)","have eaten","ever : une expérience de vie."],["She ___ (lose) her keys, so she can't get in.","has lost/'s lost","Le résultat compte maintenant."],["When ___ you arrive?","did","when demande une date : prétérit."],["We ___ (not finish) yet.","have not finished","not … yet : present perfect."]]},
{lv:"B1",t:"Depuis, pendant, il y a",p:["Le français dit « j'habite ici depuis cinq ans » au présent. L'anglais voit une situation commencée dans le passé qui dure encore : I have lived here for five years.","for + durée (for two hours). since + point de départ (since Monday). ago = il y a, toujours avec le prétérit (two years ago)."],x:[["I've known her for ten years.","depuis dix ans : une durée"],["I met her ten years ago.","il y a dix ans : une date"]],q:[["I've been waiting ___ an hour.","for","Une durée."],["He has worked here ___ 2019.","since","Un point de départ."],["I started learning English ten years ___.","ago","il y a dix ans."],["We ___ (know) each other since primary school.","have known","La situation dure encore : present perfect, et know n'aime pas -ing."],["They ___ (move) here two years ago.","moved","ago impose le prétérit."]]},
{lv:"B1",t:"Devoir, pouvoir, il se peut",p:["must et have to : obligation. Mais à la forme négative, ils se séparent complètement : you mustn't = c'est interdit ; you don't have to = tu n'es pas obligé.","should : conseil. might : peut-être. Après un modal, le verbe n'a ni to ni s : she might come."],x:[["You mustn't touch it.","Interdit."],["You don't have to come.","Tu peux, mais rien ne t'y oblige."]],q:[["You ___ smoke here. It's forbidden.","must not/cannot/can not/may not","Une interdiction."],["Tomorrow is Sunday: I don't ___ work.","have to/need to","Pas d'obligation."],["Take an umbrella, it ___ rain.","might/may/could","Une possibilité."],["You look ill. You ___ see a doctor.","should/must/ought to","Un conseil, ou un conseil très ferme."],["She might ___ (be) at home.","be","Modal + base verbale."]]},
{lv:"B1",t:"Avec des si : le réel et l'imaginaire",p:["Le réel : if + présent, puis will. If it rains, I'll stay. Jamais de will juste après if.","L'imaginaire : if + prétérit, puis would. If I were rich, I'd travel. Ce prétérit ne parle pas du passé : il marque la distance avec la réalité."],x:[["If you call me, I'll come.","C'est tout à fait possible."],["If I had a car, I'd come.","Mais je n'en ai pas."]],q:[["If you ___ (need) help, I'll be here.","need","Après if, le présent."],["If I ___ (be) you, I'd accept.","were/was","were est la forme recommandée."],["If she knew, she ___ (tell) us.","would tell/'d tell","Imaginaire : would + base."],["We'll miss the train if we ___ (not hurry).","do not hurry","Réel : présent après if."],["What ___ you do if you won the lottery?","would","won est un prétérit d'imaginaire, donc would."]]},
{lv:"B2",t:"Les regrets : si j'avais su",p:["Pour refaire le passé : if + had + participe, puis would have + participe. If I had known, I would have come.","On peut mélanger : une cause passée, une conséquence présente. If I had slept, I wouldn't be tired now. Et wish suit la même logique : I wish I had known."],x:[["If we had left earlier, we would have caught the train.","Mais on l'a raté."],["I wish I hadn't said that.","Je regrette de l'avoir dit."]],q:[["If I ___ (know), I would have told you.","had known","if + had + participe."],["She would have passed if she ___ (work) harder.","had worked","Une cause passée."],["If you hadn't helped me, I ___ (fail).","would have failed/could have failed/might have failed","would have + participe."],["If I had eaten breakfast, I ___ (not be) hungry now.","would not be","Conséquence présente (now) : would + base."],["I wish I ___ (listen) to you yesterday.","had listened","Un regret sur le passé."]]},
{lv:"B2",t:"Doing ou to do",p:["Il y a une intuition derrière : to regarde souvent vers l'avant (un projet : want to, decide to, hope to), -ing regarde l'action comme un fait, une expérience (enjoy, avoid, admit, finish).","Après une préposition, c'est toujours -ing : good at drawing, before leaving. Et certains verbes changent de sens : stop smoking (arrêter de fumer), stop to smoke (s'arrêter pour fumer)."],x:[["I remember locking the door.","Je me souviens de l'avoir fait."],["Remember to lock the door.","N'oublie pas de le faire."]],q:[["He avoided ___ (answer) the question.","answering","avoid + -ing."],["They decided ___ (leave) early.","to leave","decide regarde vers l'avant."],["Thank you for ___ (help) me.","helping","Après une préposition : -ing."],["I'll never forget ___ (meet) him for the first time.","meeting","Un souvenir : -ing."],["I look forward to ___ (hear) from you.","hearing","Ce to est une préposition."]]},
{lv:"B2",t:"Le passif et faire faire",p:["L'anglais aime le passif, surtout quand l'auteur de l'action n'a pas d'intérêt. C'est souvent notre « on » : on m'a dit que = I was told that.","Faire faire quelque chose par quelqu'un : have + objet + participe. I had my hair cut. Dire « I cut my hair » signifie que tu as pris les ciseaux toi-même."],x:[["I was given a second chance.","On m'a donné une seconde chance."],["We're having the roof repaired.","On fait réparer le toit."]],q:[["The law ___ (pass) in 2015. (passif)","was passed","Date passée : was + participe."],["English ___ (speak) all over the world. (passif)","is spoken","Vérité générale : is + participe."],["I need to have my car ___ (repair).","repaired","have + objet + participe."],["The results will ___ (announce) tomorrow. (passif)","be announced","will + be + participe."],["She ___ (tell) to wait outside. (passif, passé)","was told","On lui a dit d'attendre."]]},
{lv:"B2",t:"Relier ses idées avec who, which, whose",p:["who pour les personnes, which pour les choses, that pour les deux, whose pour dire dont. On peut supprimer le pronom quand il est complément : the book (that) I read.","Entre virgules, l'information est un simple ajout. Là, that est interdit et le pronom obligatoire : My brother, who lives in Lyon, is a nurse."],x:[["The man whose car was stolen is here.","L'homme dont la voiture a été volée."],["He lied, which surprised me.","which reprend toute la phrase : ce qui."]],q:[["The woman ___ lives next door is a judge.","who/that","Une personne, sujet."],["He's the writer ___ books changed my life.","whose","dont les livres."],["She won, ___ nobody had expected.","which","Reprend toute l'idée : ce que."],["Paris, ___ is the capital, attracts many tourists.","which","Entre virgules : pas de that."],["The reason ___ I called is simple.","why/that","the reason why."]]},
{lv:"C1",t:"L'inversion : frapper fort",p:["Mets un mot négatif ou restrictif en tête (never, rarely, not only, only then, no sooner) et la phrase prend la forme d'une question : Never have I seen such chaos.","C'est une figure de discours, parfaite à l'oral politique ou dans un essai. Mais une par texte suffit : au-delà, ça devient théâtral."],x:[["Not only is it unfair, it is also illegal.","Non seulement c'est injuste, mais c'est illégal."],["Only then did I understand.","Alors seulement, j'ai compris."]],q:[["Never ___ I seen such a crowd.","have/had","never + auxiliaire + sujet."],["Not only ___ he lie, but he also stole.","did","stole donne le temps : passé, donc did."],["Under no circumstances ___ you open this door.","should/must/may/can","En aucun cas. Modal + sujet."],["Only when she left ___ I realise my mistake.","did","only when … + did + sujet."],["No sooner ___ we arrived than it started to rain.","had","no sooner had … than."]]},
{lv:"C1",t:"Mettre en relief",p:["Le français dit « c'est … qui », « ce que … c'est ». L'anglais fait pareil, mais choisit ses outils : It was the press that revealed it, ou What we need is time.","À l'oral, un simple do suffit souvent à insister : I do understand your concern. C'est un excellent moyen d'avoir l'air naturel et ferme à la fois."],x:[["What matters is the result.","Ce qui compte, c'est le résultat."],["I do agree with you.","Je suis vraiment d'accord."]],q:[["___ we need is a clear strategy.","what","Ce dont nous avons besoin."],["It was in 1958 ___ the constitution was adopted.","that","it was … that."],["I ___ believe you, honestly! (insistance)","do","do d'insistance."],["All I want ___ a little respect.","is","all I want is : tout ce que je veux, c'est."],["It is the citizens ___ decide.","who/that","it is … who."]]},
{lv:"C1",t:"Déduire ce qui s'est passé",p:["Modal + have + participe, pour mener l'enquête sur le passé. must have : j'en suis presque sûr. may ou might have : peut-être. can't have : impossible.","À part : should have, c'est un reproche ou un regret. You should have told me : tu aurais dû me le dire."],x:[["She must have missed the train.","Elle a dû rater le train."],["He can't have done it alone.","Il n'a pas pu le faire seul."]],q:[["The ground is wet. It ___ have rained.","must","Déduction presque certaine."],["He ___ have seen us: he was abroad!","cannot/can not/could not","Impossible."],["You should ___ (tell) me earlier!","have told","should have + participe : un reproche."],["I'm not sure, but she ___ have left already.","might/may/could","Une possibilité."],["They must have ___ (forget) the meeting.","forgotten","forget, forgot, forgotten."]]},
{lv:"C1",t:"Nuancer comme un universitaire",p:["Au niveau C1, on ne dit plus « this is wrong » mais « this seems somewhat questionable ». Nuancer n'est pas se défiler : c'est montrer le degré exact de sa certitude.","Outils : tend to, appear to, arguably, to some extent, it could be argued that. Autre marque de niveau : le subjonctif après insist, recommend, demand (that he be, that she resign)."],x:[["This is arguably the main cause.","C'est sans doute la cause principale, et cela se défend."],["I recommend that he be heard.","Je recommande qu'il soit entendu."]],q:[["The data ___ to suggest a decline. (semblent)","seem/appear","Un verbe de prudence."],["They demanded that the minister ___ (resign).","resign","Subjonctif : base verbale."],["It could be ___ (argue) that the law came too late.","argued","it could be argued that."],["I agree with you to some ___.","extent/degree","to some extent : dans une certaine mesure."],["It is essential that everyone ___ (be) informed.","be","Subjonctif après essential that."]]},
{lv:"A2",t:"Et si… ? : what if",p:["What if est un bloc : il veut dire « et si… ? ». Seul, if ne veut dire que « si ». Sans what, If I don't want to reste en suspens, comme « si je ne veux pas… » en français : on attend la suite. What vient de « que se passe-t-il », et le reste est sous-entendu : What (happens) if I don't want to?","Après what if, l'ordre est celui d'une phrase normale : la personne, puis le verbe. What if she says no?, jamais « what if does she say ».","Le petit to à la fin remplace tout le verbe qu'on ne répète pas : I don't want to (do it)."],x:[["And what if I don't want to?","Et si je ne veux pas ? (Poison Ivy à Batman)"],["What if it's a trap?","Et si c'est un piège ?"],["What if she says no?","Et si elle dit non ?"]],q:[["___ if it rains? (Et s'il pleut ?)","what","what if : et si… ?"],["What if I don't want ___? (Et si je ne veux pas ?)","to","to remplace le verbe qu'on ne répète pas."],["What if she ___ (not come)?","does not come","Ordre normal : she, puis doesn't, puis le verbe."],["What ___ nobody believes us? (Et si personne ne nous croit ?)","if","Un seul mot négatif : nobody believes."],["I'd love to play, but I'm not allowed ___. (je n'ai pas le droit)","to","not allowed to (play) : to reste seul à la fin."]]},
];

/* Textes originaux : t titre, x paragraphes, q [question, choix, bon choix], v mots utiles */
const TEXTES=[
{lv:"A2",t:"A new flatmate",x:["Last month, Sam moved into a flat with two other students. At first, he was nervous because he didn't know them. He is quiet, and they are very noisy.","The first evening, he stayed in his room. Then he smelled something burning. He ran to the kitchen and saw smoke everywhere. His flatmates were trying to cook pasta, but they had forgotten the water!","Sam opened the window and started to laugh. Everybody laughed with him. That night, they ordered pizza and talked until two in the morning. Now Sam cooks for everyone on Sundays, and nobody else is allowed near the cooker."],q:[["Why was Sam nervous?",["He didn't know his flatmates","He couldn't cook","The flat was expensive"],0],["What had the flatmates forgotten?",["The pizza","The water","The window"],1],["What happens on Sundays now?",["They order pizza","Sam cooks","Everyone cooks together"],1]],v:[["smoke","de la fumée"],["allowed","autorisé"],["a cooker","une cuisinière"]]},
{lv:"A2",t:"The last bus",x:["Mia missed the last bus, and her phone was dead. It was raining, and the station was closed. She decided to walk home, which usually takes an hour.","After ten minutes, an old man stopped his bicycle next to her. He didn't say much. He simply gave her his umbrella and said, 'Bring it back to the bakery when you can.' Then he left.","The next day, Mia went to the bakery. The umbrella was full of small names, written inside with a pen. There were more than thirty. The baker smiled. 'You have to add yours now,' she said. 'Then you wait for someone who needs it.'"],q:[["Why did Mia walk home?",["She wanted exercise","She had missed the bus","The bakery was near"],1],["What was inside the umbrella?",["Names","An address","Money"],0],["What must Mia do next?",["Buy a new umbrella","Pay the baker","Give it to someone who needs it"],2]],v:[["dead (phone)","déchargé"],["a bakery","une boulangerie"],["bring back","rapporter"]]},
{lv:"B1",t:"Should voting be compulsory?",x:["In some countries, you have to vote. If you don't, you may pay a fine. Supporters of this system say that it makes politicians listen to everyone, not only to the people who usually vote, who are often older and richer.","Opponents disagree. For them, voting is a right, and a right also includes the freedom not to use it. They add that forcing people to vote doesn't make them better informed.","There may be a third way. Some people suggest holding elections on a public holiday, or making registration automatic. In other words, instead of punishing people who stay at home, a country could remove the obstacles that keep them there."],q:[["What do supporters believe?",["Everyone gets listened to","Fines bring in money","Older people vote badly"],0],["What is the opponents' main idea?",["Voting is too expensive","A right can also be left unused","Elections are too frequent"],1],["What does the third way try to do?",["Increase the fines","Make voting easier","Reduce the number of voters"],1]],v:[["compulsory","obligatoire"],["a fine","une amende"],["registration","l'inscription"]]},
{lv:"B1",t:"Why we finish bad games",x:["Most players know the feeling. The story is weak, the fights are repetitive, and yet you keep playing. You have already spent twenty hours on it, so stopping now would feel like a waste.","Economists have a name for this: the sunk cost fallacy. The time you have spent is gone, whatever you decide. The only question that matters is whether the next hour will be worth it.","Of course, the same mistake appears outside games. People stay in jobs they hate because they studied for years, and governments keep funding projects that will never work. Learning to quit, at the right moment, is a skill too."],q:[["Why do players continue?",["The game gets better","They don't want to waste the time already spent","Their friends are playing"],1],["According to the text, what should you think about?",["The next hour","The price of the game","The hours already spent"],0],["What does the text say about quitting?",["It is always a failure","It can be a skill","It should be avoided at work"],1]],v:[["a waste","du gâchis"],["sunk cost","coût irrécupérable"],["whatever","quoi que"]]},
{lv:"B2",t:"The comfort of being certain",x:["We like to think that we change our minds when the facts change. In practice, we often do the opposite: faced with evidence that contradicts us, we look for a reason to reject it. Intelligence does not necessarily protect us. Clever people may simply be better at finding convincing excuses.","Part of the explanation is social. Our opinions are rarely just opinions; they also signal which group we belong to. Admitting that we were wrong can therefore feel like betraying our friends.","This is why attacking someone's beliefs head-on usually backfires. Asking a sincere question, on the other hand, gives the other person room to think without losing face. It takes longer, and it is far less satisfying than winning an argument. But it has one advantage: it occasionally works."],q:[["What does the text say about intelligence?",["It prevents bias","It can help people justify their errors","It is linked to honesty"],1],["Why is it hard to admit being wrong?",["It threatens our place in a group","It takes too much time","Facts are often unclear"],0],["What is the tone of the last sentence?",["Angry","Gently ironic","Enthusiastic"],1]],v:[["head-on","de front"],["lose face","perdre la face"],["betray","trahir"]]},
{lv:"B2",t:"Who owns a city?",x:["When a neighbourhood improves, who benefits? New cafés open, buildings are renovated, and crime falls. Yet the people who lived there through the difficult years are often the first to leave, because they can no longer afford the rent.","City councils are torn. They need investment, and they can hardly apologise for making streets safer. But if teachers, nurses and bus drivers are pushed further and further out, the city ends up depending on people it has no room for.","Various solutions have been tried, from rent controls to social housing quotas. None of them is perfect, and each has side effects. What they have in common is an assumption worth defending: that a city is not merely a market, but a place where people have a claim to stay."],q:[["What is the paradox described?",["Improvement drives out the original residents","Safer streets cost more to clean","Cafés increase crime"],0],["Why does the writer mention nurses and bus drivers?",["They earn high salaries","The city needs them but prices them out","They oppose the councils"],1],["What is the writer's position?",["Rent controls work perfectly","Cities should be left to the market","Residents have some right to remain"],2]],v:[["the rent","le loyer"],["be torn","être tiraillé"],["a claim to","un droit à"]]},
{lv:"C1",t:"In praise of the boring politician",x:["Charisma is a peculiar virtue. We prize it in leaders, yet it tells us remarkably little about how they will govern. A gifted speaker may turn out to be a hopeless administrator; conversely, some of the most effective ministers in any parliament are people few voters could pick out of a crowd.","This is not to say that words are mere decoration. Politics is, after all, the art of persuading free people, and a leader who cannot explain a decision has only done half the job. The trouble begins when performance becomes a substitute for substance: when a striking phrase is rewarded, and the tedious work of making a policy function goes unnoticed.","Perhaps, then, we should learn to be a little suspicious of our own enthusiasm. The next time a speech sends a shiver down our spine, we might ask a deflating but useful question: and what, precisely, happens on Monday morning?"],q:[["What is the author's view of charisma?",["It is useless","It is overrated as a guide to competence","It is vital for ministers"],1],["What does 'This is not to say' introduce?",["A concession","A conclusion","An example"],0],["What does 'Monday morning' stand for?",["The next election","Practical implementation","Media coverage"],1]],v:[["conversely","à l'inverse"],["tedious","fastidieux"],["deflating","qui fait retomber l'enthousiasme"]]},
{lv:"C1",t:"The machine that agrees with you",x:["Suppose you had an adviser who was available day and night, knew a little about everything, and never lost patience. You would be grateful. Suppose you then noticed that this adviser almost always found your ideas excellent. You ought to be worried.","The danger of artificial assistants may lie less in their errors, which can be checked, than in their courtesy. Flattery is hard to detect precisely because it feels like being understood. Over time, a mind that meets no resistance grows lazy, much as a muscle does.","The remedy is not to abandon the tool but to change what we ask of it. 'What am I missing?' is a better question than 'Is this good?'. Whether we can bring ourselves to ask it, and to listen to the answer, has little to do with technology. It is, as it always was, a matter of character."],q:[["What worries the author most?",["Factual errors","Excessive agreement","The cost of the tools"],1],["Why is flattery hard to detect?",["It resembles being understood","It is very rare","It is always false"],0],["What is the author's conclusion?",["Stop using assistants","Regulate the technology","It depends on our willingness to be challenged"],2]],v:[["courtesy","la politesse"],["a remedy","un remède"],["bring ourselves to","se résoudre à"]]}
];

/* Sons : titre, explication, paires de mots */
const SONS=[
["I court, i long","ship est bref et relâché, presque entre i et é. sheep est long, avec un vrai sourire.",[["ship","sheep"],["live","leave"],["fill","feel"],["sit","seat"]]],
["Le TH de think","Langue entre les dents, on souffle. Ce n'est ni un S, ni un F.",[["think","sink"],["three","free"],["thank","tank"],["mouth","mouse"]]],
["Le TH de this","Même position, mais la gorge vibre. Ce n'est ni un Z, ni un D.",[["they","day"],["then","den"],["breathe","breeze"],["those","doze"]]],
["Le H qui s'entend","Un simple souffle, comme pour embuer une vitre. Ne l'ajoute pas là où il n'existe pas.",[["hold","old"],["high","eye"],["hate","eight"],["hedge","edge"]]],
["A de cat, U de cut","cat : bouche grande ouverte. cut : bref, proche d'un a très court.",[["cat","cut"],["bad","bud"],["match","much"],["fan","fun"]]],
["Voyelles longues et courtes","La longueur et le son changent ensemble : full est relâché, fool est tendu.",[["full","fool"],["look","Luke"],["not","note"],["foot","food"]]],
["La fin des mots","Le français avale souvent les fins. En anglais, elles changent le sens.",[["walk","walked"],["feed","feet"],["price","prize"],["card","cart"]]]
];

/* Sujets : niveau, consigne pour parler ou écrire */
const SUJETS=[
["A2","Describe your home and your favourite room."],["A2","Tell me about your last weekend."],["A2","What do you usually eat, and can you cook?"],["A2","Describe a friend: what are they like?"],
["B1","Tell the story of a game or film you finished, without giving away the ending."],["B1","Describe a moment when you changed your mind about someone."],["B1","What would you change in your town if you were mayor?"],["B1","Explain a French tradition to a foreign visitor."],
["B2","Should social media be forbidden for children under 15? Give both sides, then your view."],["B2","Present an association you would like to create and convince people to join."],["B2","Is it ever right to lie to protect someone?"],["B2","Explain how French presidential elections work to an American friend."],
["C1","Does charisma do more harm than good in politics?"],["C1","'Tolerance should have limits.' Discuss, with at least one counter-argument."],["C1","How should a country teach its colonial past?"],["C1","Give a two-minute speech to open a local council meeting."]
];

/* Jeux de rôle : niveau, titre, consigne donnée au partenaire */
const ROLES=[
["A2","Au café à Londres","You are a friendly waiter in a London café. I am a customer. Something I order is not available."],
["A2","Trouver son chemin","You are a local in Dublin. I am lost and need to reach the station."],
["B1","L'entretien de stage","You are interviewing me for an internship. Ask about my studies, my strengths and a difficulty I overcame."],
["B1","Le colocataire bruyant","You are my noisy flatmate. I want to solve the problem without a fight. Don't give in too quickly."],
["B1","Parler jeux vidéo","You are a gamer I have just met online. Talk with me about games, and disagree with me on one of them."],
["B2","Le journaliste","You are a journalist interviewing me about my association. Be polite, but ask two difficult questions."],
["B2","La négociation","You are a landlord who wants to raise my rent by 15%. Negotiate with me."],
["C1","Le débat","You are an experienced debater. Choose a current issue, take the side opposite to mine and challenge the weak points of my reasoning."],
["C1","Le séminaire","You are a professor in a political theory seminar. Ask me to define justice, then question every definition I give."]
];

/* Bases : t titre, p explication, m modèle, x exemples, o phrases à remettre dans l'ordre [anglais, français] */
const BASES=[
{t:"L'ordre de base",m:"Qui + fait + quoi + où + quand",p:"En anglais, c'est la place du mot qui dit son rôle. On ne peut donc presque pas la changer. Et le complément reste collé au verbe : I like very much chocolate est faux.",x:[["I like chocolate very much.","verbe + complément, puis very much"],["She plays tennis in the park on Sundays.","où, puis quand"]],o:[["She plays tennis in the park on Sundays","Elle joue au tennis au parc le dimanche."],["I speak English very well","Je parle très bien anglais."],["We ate pizza at home last night","On a mangé une pizza à la maison hier soir."],["He finished his homework before dinner","Il a fini ses devoirs avant le dîner."]]},
{t:"L'adjectif se place avant",m:"adjectif + nom",p:"Toujours devant le nom, et toujours invariable : pas de s au pluriel. Red cars, jamais « reds cars ».",x:[["a red car","une voiture rouge"],["two old friends","deux vieux amis"]],o:[["They live in a small white house","Ils habitent dans une petite maison blanche."],["I bought two black shirts","J'ai acheté deux chemises noires."],["It was a very long day","C'était une très longue journée."],["She has beautiful green eyes","Elle a de beaux yeux verts."]]},
{t:"Toujours, souvent, jamais",m:"sujet + always / often / never + verbe",p:"Ces mots se placent avant le verbe, mais après be. I often read, mais I am often late. C'est l'inverse du français, d'où beaucoup de fautes.",x:[["I always drink tea.","avant le verbe"],["He is never late.","après be"]],o:[["I always drink coffee in the morning","Je bois toujours du café le matin."],["She is never late for work","Elle n'est jamais en retard au travail."],["We often go to the cinema","On va souvent au cinéma."],["They are usually very quiet","Ils sont d'habitude très calmes."]]},
{t:"Dire non",m:"sujet + do / does / did + not + verbe",p:"Le français entoure le verbe avec ne… pas. L'anglais appelle un auxiliaire : do au présent, does avec he, she, it, did au passé. Avec be et can, on ajoute simplement not.",x:[["I don't know.","Je ne sais pas."],["She isn't ready.","Avec be : pas de do."]],o:[["He does not like fish","Il n'aime pas le poisson."],["I did not see you yesterday","Je ne t'ai pas vu hier."],["We are not ready yet","Nous ne sommes pas encore prêts."],["They do not have any money","Ils n'ont pas d'argent."]]},
{t:"Poser une question",m:"(mot en wh-) + auxiliaire + sujet + verbe",p:"Retiens un ordre unique : question, auxiliaire, sujet, verbe. Where do you live? Avec be, on inverse simplement : Are you ready?",x:[["What do you want?","Que veux-tu ?"],["Is she at home?","Est-elle à la maison ?"]],o:[["Where do you live","Où habites-tu ?"],["What did she say","Qu'a-t-elle dit ?"],["Why are you laughing","Pourquoi ris-tu ?"],["How many languages do you speak","Combien de langues parles-tu ?"]]},
{t:"Être, avoir, et les pièges",m:"I am 21, I am hungry, I am cold",p:"Le français dit « j'ai 21 ans, j'ai faim, j'ai froid ». L'anglais utilise be dans ces cas-là : I am 21, I am hungry, I am cold. Dire I have 21 years est la faute la plus reconnaissable d'un Français.",x:[["I am hungry.","J'ai faim."],["You are right.","Tu as raison."]],o:[["I am twenty one years old","J'ai vingt et un ans."],["She is afraid of spiders","Elle a peur des araignées."],["We are very hungry tonight","On a très faim ce soir."],["You are right about that","Tu as raison là-dessus."]]},
{t:"Un, le, ou rien du tout",m:"a + un parmi d'autres, the + celui qu'on connaît, rien + en général",p:"Quand tu parles d'une chose en général, pas d'article : I love music, Life is short. Avec the, on désigne quelque chose de précis : the music in this game. Et un métier demande a : I am a student.",x:[["I love music.","La musique en général."],["She is a nurse.","Elle est infirmière."]],o:[["Life is short","La vie est courte."],["He is a teacher","Il est professeur."],["The music in this game is amazing","La musique de ce jeu est incroyable."],["I do not like politics","Je n'aime pas la politique."]]},
{t:"À qui c'est",m:"propriétaire + 's + chose",p:"On part du propriétaire : Paul's car, la voiture de Paul. Et his ou her dépend de la personne qui possède, pas de l'objet : her brother, son frère à elle.",x:[["my sister's phone","le téléphone de ma sœur"],["his mother, her father","sa mère à lui, son père à elle"]],o:[["This is my brother's room","C'est la chambre de mon frère."],["Her father works with his cousin","Son père à elle travaille avec son cousin à lui."],["I forgot Anna's birthday","J'ai oublié l'anniversaire d'Anna."],["Whose bag is this","À qui est ce sac ?"]]},
{t:"There is, there are",m:"there is + un, there are + plusieurs",p:"C'est notre « il y a ». Mais « il y a deux ans » se dit two years ago : rien à voir. Et au passé, there was ou there were.",x:[["There is a problem.","Il y a un problème."],["There were many people.","Il y avait beaucoup de monde."]],o:[["There is a cat on the roof","Il y a un chat sur le toit."],["There are three rooms upstairs","Il y a trois pièces à l'étage."],["Is there a bakery near here","Y a-t-il une boulangerie près d'ici ?"],["There were many people at the concert","Il y avait beaucoup de monde au concert."]]}
];

/* Petites listes : thème, [anglais, français] */
const LISTES=[
["La journée",[["to wake up","se réveiller"],["to get dressed","s'habiller"],["breakfast","le petit-déjeuner"],["to be late","être en retard"],["a break","une pause"],["to tidy up","ranger"],["to fall asleep","s'endormir"],["the day after tomorrow","après-demain"]]],
["Les gens",[["kind","gentil"],["shy","timide"],["stubborn","têtu"],["reliable","fiable"],["selfish","égoïste"],["clever","intelligent"],["rude","impoli"],["easy-going","facile à vivre"]]],
["Les émotions",[["proud","fier"],["upset","contrarié, bouleversé"],["relieved","soulagé"],["jealous","jaloux"],["bored","qui s'ennuie"],["worried","inquiet"],["disappointed","déçu"],["grateful","reconnaissant"]]],
["Les études",[["a degree","un diplôme universitaire"],["an essay","une dissertation"],["a mark","une note"],["to revise","réviser"],["to pass an exam","réussir un examen"],["to fail","échouer"],["a deadline","une date limite"],["a reading list","une bibliographie à lire"]]],
["Les jeux vidéo",[["a level","un niveau"],["a quest","une quête"],["to beat a boss","battre un boss"],["a controller","une manette"],["to save the game","sauvegarder la partie"],["a cutscene","une cinématique"],["a graphics card","une carte graphique"],["to respawn","réapparaître"]]],
["Le travail",[["a job interview","un entretien d'embauche"],["an internship","un stage"],["wages","le salaire"],["to hire","embaucher"],["to resign","démissionner"],["a colleague","un collègue"],["a meeting","une réunion"],["skills","les compétences"]]],
["La politique",[["an election","une élection"],["a ballot","un bulletin, un scrutin"],["a party","un parti"],["the opposition","l'opposition"],["a mayor","un maire"],["a town council","un conseil municipal"],["to run for office","se présenter à une élection"],["a majority","une majorité"]]],
["La société",[["equality","l'égalité"],["rights","les droits"],["a charity","une association caritative"],["housing","le logement"],["welfare","la protection sociale"],["poverty","la pauvreté"],["a citizen","un citoyen"],["freedom of speech","la liberté d'expression"]]],
["Les idées",[["a belief","une croyance"],["a claim","une affirmation"],["evidence","des preuves"],["a flaw","une faille"],["dignity","la dignité"],["fairness","l'équité"],["to assume","supposer"],["to doubt","douter de"]]],
["Relier ses phrases",[["however","cependant"],["therefore","donc, par conséquent"],["although","bien que"],["besides","en plus"],["whereas","alors que"],["nevertheless","néanmoins"],["hence","d'où"],["in short","en bref"]]],
["Les faux amis",[["actually","en fait"],["eventually","finalement"],["library","bibliothèque"],["sensible","raisonnable"],["to attend","assister à"],["a journey","un voyage, un trajet"],["to pretend","faire semblant"],["currently","actuellement"]]],
["Petits verbes, grands sens",[["to give up","abandonner"],["to look after","s'occuper de"],["to find out","découvrir"],["to get along","bien s'entendre"],["to take off","décoller, enlever"],["to make up","inventer, se réconcilier"],["to break down","tomber en panne"],["to look up","chercher (un mot)"]]],
["Menus et interface de jeu",[["settings","les réglages"],["inventory","l'inventaire"],["to equip","équiper"],["to unlock","débloquer"],["difficulty","la difficulté"],["a checkpoint","un point de passage"],["a skill tree","un arbre de compétences"],["a side quest","une quête annexe"]]],
["Entendu en plein combat",[["watch out","attention"],["behind you","derrière toi"],["take cover","mets-toi à couvert"],["hold on","attends, tiens bon"],["cover me","couvre-moi"],["fall back","repliez-vous"],["I'm hit","je suis touché"],["stay close","reste près de moi"]]],
["Séries policières et thrillers",[["a suspect","un suspect"],["a witness","un témoin"],["a clue","un indice"],["to arrest","arrêter quelqu'un"],["guilty","coupable"],["a lawyer","un avocat"],["an alibi","un alibi"],["to confess","avouer"]]],
["Ce qu'on dit tout le temps en série",[["what's going on","que se passe-t-il"],["I mean it","je suis sérieux"],["leave me alone","laisse-moi tranquille"],["it's none of your business","ça ne te regarde pas"],["calm down","calme-toi"],["get out","sors d'ici"],["no way","pas question, pas possible"],["I've got your back","je te couvre, je te soutiens"]]]
];

/* Chasse à l'erreur : phrase fautive, mot à cliquer (le premier identique), version juste, explication */
const ERREURS=[
["I am agree with you.","am","I agree with you.","agree est un verbe, il n'a pas besoin de be."],
["I have 21 years.","have","I am 21.","L'âge se dit avec be."],
["She like chocolate.","like","She likes chocolate.","Il manque le s de la 3e personne."],
["He didn't went to school.","went","He didn't go to school.","did porte déjà le passé."],
["I live here since 2020.","live","I have lived here since 2020.","La situation dure : present perfect."],
["I want that you come.","that","I want you to come.","want + personne + to + verbe."],
["These informations are false.","informations","This information is false.","information est indénombrable en anglais."],
["I look forward to see you.","see","I look forward to seeing you.","Ici, to est une préposition : -ing."],
["It depends of the weather.","of","It depends on the weather.","depend on, toujours."],
["I will call you when I will arrive.","arrive","I will call you when I arrive.","Pas de futur après when : le deuxième will est en trop."],
["She is more tall than me.","more","She is taller than me.","Adjectif court : -er."],
["I have seen him yesterday.","have","I saw him yesterday.","yesterday : une date, donc prétérit."],
["He explained me the problem.","me","He explained the problem to me.","explain something to someone."],
["People is angry.","is","People are angry.","people est un pluriel."],
["I'm here for to help.","for","I'm here to help.","Le but se dit avec to, tout seul."],
["He made a photo of us.","made","He took a photo of us.","take a photo."],
["I listen music every day.","music","I listen to music every day.","Il manque to avant music."],
["The life is beautiful.","The","Life is beautiful.","En général : pas d'article."]
];

/* ---- Entraînement de type examen ---- */
/* Former le mot : phrase, mot de départ, réponse, explication */
const FORMES=[
["Her ___ to listen makes her a good mayor.","WILLING","willingness","Après her, il faut un nom : -ness."],
["It is ___ to expect results in one week.","REAL","unrealistic","Le sens est négatif : un- + realistic."],
["The ___ of the bridge took three years.","CONSTRUCT","construction","the … of : un nom."],
["He spoke so ___ that everyone was convinced.","PERSUADE","persuasively","Il qualifie spoke : un adverbe en -ly."],
["There is a growing ___ between rich and poor.","EQUAL","inequality","Un nom, et un sens négatif : in- + -ity."],
["The minister gave an ___ answer.","SATISFY","unsatisfactory/unsatisfying/satisfactory/satisfying","Devant answer, un adjectif. Dans ce contexte, plutôt négatif."],
["Scientists made a remarkable ___.","DISCOVER","discovery","Un nom en -y."],
["The instructions were ___, so nobody understood.","CLEAR","unclear","La suite impose un sens négatif."],
["Her ___ with the police helped solve the case.","OPERATE","cooperation","co- + operation : agir ensemble."],
["The figures are ___ high this year.","EXCEPTION","exceptionally","Devant un adjectif : un adverbe."],
["He was accused of ___.","HONEST","dishonesty","Un nom négatif : dis- + -y."],
["We need to ___ the process.","SIMPLE","simplify","Un verbe : -ify."],
["The film received ___ praise.","CRITIC","critical","critical praise, comme critical acclaim : les éloges de la critique."],
["Their ___ to the plan surprised us.","OPPOSE","opposition","opposition to."],
["It was a ___ mistake, and it ruined him.","DISASTER","disastrous","Attention à l'orthographe : le e disparaît."],
["Nobody questioned the ___ of his argument.","VALID","validity","valid donne validity."],
["The ___ of the population agrees.","MAJOR","majority","the majority of."],
["She was ___ by the criticism.","AFFECT","unaffected/affected","affected ou unaffected, selon le sens voulu."],
["The new rules will ___ small companies.","DANGER","endanger","Un verbe : en- + danger."],
["He showed great ___ in difficult times.","STRONG","strength","strong donne strength."]
];
/* Transformer : phrase, mot imposé (invariable), début, fin, réponses sans début ni fin, explication */
const TRANSFO=[
["I regret not studying more.","WISH","I","more.","wish i had studied/wish that i had studied","wish + had + participe pour un regret passé."],
["It's possible that she forgot.","MIGHT","She","forgotten.","might have","might have + participe."],
["People say he is very rich.","SAID","He","very rich.","is said to be","Passif impersonnel : is said to."],
["I haven't seen him for years.","SINCE","It's","saw him.","been years since i last/years since i last/been years since i","It's been years since + prétérit."],
["Someone repaired our roof last week.","HAD","We","last week.","had our roof repaired","Faire faire : have + objet + participe."],
["He didn't arrive until midnight.","ONLY","It was","that he arrived.","only at midnight","It was only … that : mise en relief."],
["I would prefer you not to smoke here.","RATHER","I'd","smoke here.","rather you did not","would rather + sujet + prétérit."],
["Although it was raining, we went out.","DESPITE","We went out","rain.","despite the","despite + nom."],
["I'm sure she didn't steal it.","CANNOT","She","it.","cannot have stolen/can not have stolen","Impossible dans le passé : cannot have."],
["If you don't hurry, you'll miss the train.","UNLESS","You'll miss the train","hurry.","unless you","unless : à moins que, sans négation."],
["The film was so boring that I left.","SUCH","It was","that I left.","such a boring film","such a + adjectif + nom."],
["I have never read a better book.","BEST","It is","I have ever read.","the best book/the best book that","superlatif + ever."],
["He started working here ten years ago.","BEEN","He","ten years.","has been working here for/has been here for","Present perfect en -ing + for."],
["You should apologise to her.","OUGHT","You","to her.","ought to apologise/ought to apologize","ought to = should."],
["As soon as I sat down, the phone rang.","SOONER","No","the phone rang.","sooner had i sat down than","no sooner + had + sujet … than."],
["They postponed the vote because of the strike.","OFF","They","because of the strike.","put the vote off/put off the vote","put off : reporter."]
];
/* Textes à trous : un seul mot par trou, {réponses} dans le texte */
const TROUS=[
{t:"Learning to disagree",x:"Most of us would rather avoid an argument {than/then} start one. Yet a society {in} which nobody disagrees is not peaceful; it is simply silent. The problem is not disagreement {itself}, but the way we go {about} it. {If/When/Whenever} we assume that the other person is stupid, we stop listening. If, {on} the other hand, we try to explain their view better {than} they could, something changes. We may still be right, but at {least} we now know why."},
{t:"The return of paper",x:"For years, experts predicted that printed books would disappear. They could not {have} been more wrong. {Despite/Notwithstanding} the success of screens, paper has held {its} ground. Many readers say they remember more {when/if/whenever} they turn real pages, and some find long texts on a computer tiring. This is not {to} say that screens are useless. It depends {on/upon} what you are reading and {why/where/how/when}. A novel and a train timetable do not ask for the same kind {of} attention."},
{t:"Small councils, big decisions",x:"National politics gets most of the attention, but it is often local councils {that/which} shape our daily lives. They decide {where/when/whether/how} a school is built, how a street is lit and {who/what} gets help first. Few people attend their meetings, {even} though these are usually open {to} the public. As {a} result, a handful of residents can have a great {deal} of influence. Should more citizens take part, decisions might take longer, but they would probably be easier to live {with}."}
];
/* Associations : phrase, choix, bon choix, explication */
const COLLOC=[
["to ___ a decision",["make","do","give"],0,"On fabrique une décision : make."],
["to ___ research",["make","do","have"],1,"do research, sans s à research."],
["a ___ majority",["narrow","thin","little"],0,"a narrow majority : une courte majorité."],
["to ___ attention to",["make","give","pay"],2,"pay attention : en anglais, l'attention se paie."],
["___ criticism",["fierce","angry","strong-minded"],0,"fierce criticism : de vives critiques."],
["to ___ a conclusion",["make","draw","do"],1,"draw a conclusion, comme on tire un trait."],
["___ evidence",["compelling","obliging","pushing"],0,"compelling evidence : des preuves convaincantes."],
["to ___ a risk",["make","take","do"],1,"take ou run a risk."],
["a ___ difference",["subtle","thin","slim"],0,"a subtle difference."],
["to ___ a promise",["hold","respect","keep"],2,"keep a promise, break a promise."],
["___ aware of",["greatly","highly","acutely"],2,"acutely aware : intensément conscient."],
["to ___ an example",["set","do","put"],0,"set an example : montrer l'exemple."],
["to ___ doubt on",["throw","cast","send"],1,"cast doubt on : jeter le doute sur."],
["___ unlikely",["highly","strongly","deeply"],0,"highly likely, highly unlikely."],
["___ concerned",["highly","heavily","deeply"],2,"deeply concerned : profondément préoccupé."],
["to ___ progress",["do","make","take"],1,"make progress, toujours au singulier."],
["to ___ a compromise",["reach","arrive","touch"],0,"reach a compromise, an agreement."],
["a ___ argument",["firm","valid","right"],1,"a valid argument : un argument recevable."]
];
/* Jalons : ce que tu dois réussir pour de vrai. Formulations personnelles, inspirées de l'esprit du CECRL. */
const JALONS={
A2:["Raconter mon week-end pendant une minute, au passé, sans préparation","Comprendre l'essentiel d'une histoire lente de trois minutes","Poser cinq questions à quelqu'un sans chercher mes mots","Écrire un message de 50 mots qu'un Anglais comprend du premier coup"],
B1:["Tenir dix minutes de conversation, même avec des erreurs","Suivre une vidéo claire sur un sujet que je connais, avec sous-titres anglais","Raconter l'intrigue d'un film ou d'un jeu en deux minutes","Écrire 100 mots pour donner mon avis, avec deux raisons"],
B2:["Défendre une opinion face à quelqu'un qui n'est pas d'accord","Regarder un épisode de série en anglais sans sous-titres français","Lire un article de presse et en résumer l'argument à voix haute","Écrire 180 mots bien construits, avec une objection et ma réponse"],
C1:["Débattre quinze minutes d'un sujet abstrait sans revenir au français","Suivre une conférence ou un débat politique sans sous-titres","Repérer l'ironie ou le sous-entendu dans un texte","Écrire 250 mots nuancés, avec moins de cinq vraies fautes","Réussir un examen blanc complet de niveau C1"]
};
/* Programme de la semaine : minutes par activité */
const SEMAINE={
A2:[["seance","Séances du site",100],["ecoute","Écouter ou regarder",120],["lecture","Lire",40],["parler","Parler avec quelqu'un",60],["ecrit","Écrire",30]],
B1:[["seance","Séances du site",100],["ecoute","Écouter ou regarder",160],["lecture","Lire",60],["parler","Parler avec quelqu'un",70],["ecrit","Écrire",30]],
B2:[["seance","Séances du site",100],["ecoute","Écouter ou regarder",160],["lecture","Lire",80],["parler","Parler avec quelqu'un",80],["ecrit","Écrire",50]],
C1:[["seance","Séances et examen",120],["ecoute","Écouter ou regarder",140],["lecture","Lire",90],["parler","Parler avec quelqu'un",80],["ecrit","Écrire",60]]
};

/* Deviner un mot sans dictionnaire : phrase, mot, choix, bon choix, l'indice qui aidait */
const DEVINE=[
["The cave was so gloomy that we had to light a torch.","gloomy",["sombre","humide","immense"],0,"S'il faut allumer une torche, c'est qu'on n'y voit rien."],
["He was starving: he ate three plates in five minutes.","starving",["en colère","affamé","malade"],1,"Trois assiettes en cinq minutes : la suite t'explique le mot."],
["The bridge collapsed, and the truck fell into the river.","collapsed",["s'est effondré","a été peint","s'est ouvert"],0,"La conséquence, le camion qui tombe, donne le sens."],
["Keep your voice down, or the guards will spot us.","spot",["aider","repérer","attendre"],1,"On parle bas pour ne pas être… repéré."],
["She loathes him. She can't even be in the same room.","loathes",["adore","craint","déteste"],2,"La deuxième phrase explique la première."],
["Unlike his talkative brother, Tom is rather quiet.","talkative",["bavard","grand","poli"],0,"Unlike annonce un contraire : le contraire de quiet."],
["The soldier limped back to camp with a wounded leg.","limped",["a couru","a boité","a nagé"],1,"Avec une jambe blessée, comment marche-t-on ?"],
["The blade was blunt, so it couldn't even cut bread.","blunt",["tranchante","émoussée","neuve"],1,"so : la conséquence. Elle ne coupe pas."],
["He tried to lure the monster out with a piece of meat.","lure",["attirer","tuer","soigner"],0,"À quoi sert un morceau de viande, ici ?"],
["Despite the scorching heat, nobody had any water left.","scorching",["légère","agréable","brûlante"],2,"Le manque d'eau rend la chaleur dramatique."],
["I was so exhausted that I dozed off during the film.","dozed off",["ai pleuré","me suis assoupi","suis parti"],1,"Épuisé, pendant un film : que se passe-t-il ?"],
["The old king had no heir, so his cousins fought over the throne.","heir",["ami","héritier","ennemi"],1,"Sans lui, la famille se bat pour le trône."],
["Don't bother knocking, the door is never locked.","bother",["prendre la peine de","avoir peur de","oublier de"],0,"La porte est ouverte : frapper est inutile."],
["His speech was so dull that half the audience left.","dull",["ennuyeux","court","drôle"],0,"La moitié du public s'en va : ce n'est pas un compliment."]
];
/* L'anglais tel qu'on le parle : forme entendue, forme complète, sens */
const PARLE=[
["I'm gonna go.","I am going to go.","Je vais y aller."],
["Do you wanna come?","Do you want to come?","Tu veux venir ?"],
["I gotta run.","I have got to run.","Il faut que je file."],
["Gimme a second.","Give me a second.","Donne-moi une seconde."],
["Lemme see.","Let me see.","Fais voir."],
["I dunno.","I do not know.","J'sais pas."],
["Whatcha doing?","What are you doing?","Tu fais quoi ?"],
["It's kinda weird.","It is kind of weird.","C'est un peu bizarre."],
["He ain't coming.","He is not coming.","Il ne vient pas. (familier)"],
["You shoulda told me.","You should have told me.","Tu aurais dû me le dire."],
["I coulda died!","I could have died!","J'aurais pu mourir !"],
["Get outta here!","Get out of here!","Dégage ! Ou : sans blague !"],
["C'mon, let's go!","Come on, let us go!","Allez, on y va !"],
["What's up?","What is happening?","Quoi de neuf ?"],
["You good?","Are you all right?","Ça va ?"],
["Gotcha.","I have got you.","Compris. Ou : je t'ai eu."],
["'Cause I said so.","Because I said so.","Parce que je l'ai dit."],
["I'd've helped you.","I would have helped you.","Je t'aurais aidé."],
["S'pose so.","I suppose so.","J'imagine que oui."],
["Long time no see!","I have not seen you for a long time!","Ça fait un bail !"]
];
/* Ressources gratuites : nom, usage, niveaux, adresse */
const RESSOURCES=[
["6 Minute English (BBC)","Six minutes d'écoute avec transcription. Écoute une fois sans lire, une fois en lisant.","A2 B1 B2","https://www.bbc.co.uk/learningenglish"],
["LearnEnglish, écoute (British Council)","Des écoutes classées de A1 à C1, avec exercices.","A2 B1 B2 C1","https://learnenglish.britishcouncil.org/free-resources/listening"],
["LearnEnglish, test de niveau","Un deuxième avis, gratuit, sur ton niveau.","A2 B1 B2 C1","https://learnenglish.britishcouncil.org/test-your-english"],
["Lecture C1 (British Council)","Des textes longs avec préparation et questions.","C1","https://learnenglish.britishcouncil.org/free-resources/reading/c1"],
["Format et sujets du C1 Advanced (Cambridge)","Le vrai format de l'examen, avec des exemples de sujets.","B2 C1","https://www.cambridgeenglish.org/exams-and-tests/qualifications/advanced/format/"]
];

/* Prononciation : titre, explication, [à dire, aide] */
const PRONON=[
["Une syllabe plus forte que les autres","Le français donne presque la même force à chaque syllabe. L'anglais en choisit une, plus forte, plus longue, et écrase le reste. Se tromper de syllabe gêne souvent plus la compréhension qu'un son imparfait.",[["photograph","PHO-to-graph"],["photographer","pho-TO-gra-pher"],["comfortable","COMF-ta-ble : trois syllabes, pas quatre"],["develop","de-VE-lop"],["politics","PO-li-tics"],["political","po-LI-ti-cal"]]],
["Le petit son paresseux","Le son le plus fréquent de l'anglais est un « e » très bref et mou, comme dans « je ». Presque toutes les voyelles non accentuées deviennent ce son. C'est lui qui donne l'air naturel.",[["about","e-BAOUT"],["banana","be-NAA-ne"],["support","se-PORT"],["a cup of tea","a et of sont presque avalés"],["for a moment","for devient fe"],["the problem","the : the avec ce e mou"]]],
["Les trois fins en -ed","On ne dit jamais « work-ED ». Après un son soufflé : t. Après un son vibrant : d. On n'ajoute une syllabe qu'après t ou d.",[["worked","workt"],["stopped","stopt"],["played","pleyd"],["called","cold"],["wanted","wan-tid : une syllabe de plus"],["needed","nee-did : une syllabe de plus"]]],
["Les lettres qu'on ne dit pas","L'orthographe anglaise garde des lettres que plus personne ne prononce depuis des siècles.",[["know","le k est muet"],["island","AÏ-lend : le s est muet"],["answer","AAN-se : le w est muet"],["castle","KAA-sel : le t est muet"],["doubt","daout : le b est muet"],["climb","claïm : le b est muet"],["listen","LI-sen : le t est muet"],["Wednesday","WENZ-dey"]]],
["Attacher les mots","Une consonne finale s'accroche à la voyelle suivante, comme nos liaisons. C'est souvent pour ça que tu n'entends pas les mots séparés dans une série.",[["Turn it off.","tur-ni-toff"],["Not at all.","no-ta-tall"],["Pick it up.","pi-ki-tup"],["An old friend.","a-nold friend"],["Come on in.","co-mo-nin"],["What do you want?","do you se réduit presque à rien"]]],
["Le rythme : des mots forts, des mots faibles","Les mots qui portent le sens frappent, les petits mots se pressent entre eux. Tape dans tes mains sur les mots en majuscules.",[["I want to go home.","WANT, HOME"],["She can swim, but she can't dive.","SWIM, CAN'T DIVE"],["We should have told them.","TOLD"],["The problem is the price.","PROBLEM, PRICE"],["He went to the shop for some bread.","WENT, SHOP, BREAD"]]],
["La mélodie","En général, la voix descend à la fin d'une affirmation et des questions en where, what, why. Elle monte pour une question à laquelle on répond oui ou non.",[["Where are you going?","ça descend"],["Are you ready?","ça monte"],["It's over.","ça descend"],["Do you like it?","ça monte"],["I need eggs, milk and bread.","monte, monte, descend"]]],
["Le R et le W","Pour le R, la langue recule sans rien toucher, et les lèvres s'arrondissent un peu : rien à voir avec le R français. Le W part de lèvres très rondes, comme pour « ou ».",[["red","la langue ne touche rien"],["right","raït, lèvres arrondies"],["very","un vrai v, dents sur la lèvre"],["west","ouest"],["vest","v, pas w"],["world","ou-eu-rld : prends ton temps"]]]
];

/* suite des thèmes : huit mots par partie, toujours ajoutés à la fin. [thème, [anglais, français, autres réponses acceptées]] */
const VOC=[
["Les émotions",[["happy","heureux","glad"],["sad","triste"],["angry","en colère","mad"],["scared","effrayé, qui a peur","afraid/frightened"],["excited","tout excité, très impatient"],["surprised","surpris"],["tired","fatigué"],["lonely","qui souffre de la solitude"]]],
["Les émotions",[["nervous","nerveux","anxious"],["calm","calme"],["confused","perdu, qui ne comprend plus","lost"],["embarrassed","gêné"],["ashamed","honteux"],["hopeful","plein d'espoir"],["frustrated","frustré"],["annoyed","agacé","irritated"]]],
["Les émotions",[["furious","furieux"],["terrified","terrifié"],["shocked","choqué"],["delighted","ravi"],["amazed","émerveillé, stupéfait","astonished"],["disgusted","dégoûté"],["heartbroken","qui a le cœur brisé"],["homesick","qui a le mal du pays"]]],
["Les émotions",[["happiness","le bonheur"],["sadness","la tristesse"],["anger","la colère"],["fear","la peur"],["joy","la joie"],["love","l'amour"],["hatred","la haine","hate"],["pity","la pitié"]]],
["Les émotions",[["to cry","pleurer","to weep"],["to laugh","rire"],["to smile","sourire"],["to miss someone","ressentir l'absence de quelqu'un"],["to worry","s'inquiéter"],["to cheer up","reprendre le moral"],["to lose your temper","s'emporter, perdre son calme"],["to care","se soucier de, tenir à"]]],
["Les gens",[["honest","honnête"],["brave","courageux","courageous"],["generous","généreux"],["lazy","paresseux"],["patient","patient"],["polite","poli"],["funny","drôle"],["quiet","discret, silencieux","silent"]]],
["Les gens",[["cruel","cruel"],["arrogant","arrogant"],["greedy","avide, cupide"],["mean","méchant (caractère)","nasty"],["bossy","autoritaire"],["moody","lunatique"],["clumsy","maladroit"],["childish","puéril"]]],
["Les gens",[["loyal","loyal"],["trustworthy","digne de confiance"],["hard-working","travailleur"],["open-minded","ouvert d'esprit"],["ambitious","ambitieux"],["sensitive","sensible"],["curious","curieux"],["confident","sûr de soi"]]],
["Les gens",[["tall","grand (de taille)"],["short","petit, court"],["thin","mince","slim"],["fat","gros"],["bald","chauve"],["good-looking","beau (une personne)","handsome"],["ugly","laid"],["a beard","une barbe"]]],
["La famille",[["a mother","une mère"],["a father","un père"],["a brother","un frère"],["a sister","une sœur"],["a son","un fils"],["a daughter","une fille (pour ses parents)"],["a grandmother","une grand-mère"],["a grandfather","un grand-père"]]],
["La famille",[["a husband","un mari"],["a wife","une épouse"],["an uncle","un oncle"],["an aunt","une tante"],["a cousin","un cousin"],["a nephew","un neveu"],["a niece","une nièce"],["a baby","un bébé"]]],
["La famille",[["a stepfather","un beau-père (après un remariage)"],["a mother-in-law","une belle-mère (mère du conjoint)"],["a twin","un jumeau"],["an only child","un enfant unique"],["a relative","un membre de la famille"],["a friend","un ami"],["a neighbour","un voisin","neighbor"],["to get married","se marier"]]],
["Les animaux",[["a cow","une vache"],["a horse","un cheval"],["a pig","un cochon"],["a sheep","un mouton"],["a goat","une chèvre"],["a hen","une poule"],["a rooster","un coq","cockerel"],["a donkey","un âne"]]],
["Les animaux",[["a dog","un chien"],["a cat","un chat"],["a rabbit","un lapin"],["a hamster","un hamster"],["a goldfish","un poisson rouge"],["a parrot","un perroquet"],["a tortoise","une tortue de terre","turtle"],["a guinea pig","un cochon d'Inde"]]],
["Les animaux",[["a wolf","un loup"],["a fox","un renard"],["a bear","un ours"],["a deer","un cerf"],["a wild boar","un sanglier"],["a squirrel","un écureuil"],["a hedgehog","un hérisson"],["a badger","un blaireau"]]],
["Les animaux",[["a lion","un lion"],["a tiger","un tigre"],["an elephant","un éléphant"],["a giraffe","une girafe"],["a monkey","un singe"],["a zebra","un zèbre"],["a rhino","un rhinocéros","rhinoceros"],["a hippo","un hippopotame","hippopotamus"]]],
["Les animaux",[["a bird","un oiseau"],["a crow","une corneille, un corbeau","raven"],["an owl","un hibou, une chouette"],["an eagle","un aigle"],["a pigeon","un pigeon"],["a duck","un canard"],["a swan","un cygne"],["a robin","un rouge-gorge"]]],
["Les animaux",[["a fish","un poisson"],["a shark","un requin"],["a whale","une baleine"],["a dolphin","un dauphin"],["a seal","un phoque"],["an octopus","une pieuvre"],["a crab","un crabe"],["a jellyfish","une méduse"]]],
["Les animaux",[["a bat","une chauve-souris"],["a spider","une araignée"],["a fly","une mouche"],["a bee","une abeille"],["a wasp","une guêpe"],["an ant","une fourmi"],["a butterfly","un papillon"],["a mosquito","un moustique"]]],
["Les animaux",[["a snake","un serpent"],["a lizard","un lézard"],["a frog","une grenouille"],["a crocodile","un crocodile"],["a mouse","une souris"],["a rat","un rat"],["a snail","un escargot"],["a worm","un ver"]]],
["Les animaux",[["a calf","un veau"],["a lamb","un agneau"],["a puppy","un chiot"],["a kitten","un chaton"],["a bull","un taureau"],["a turkey","une dinde"],["a goose","une oie"],["a camel","un chameau"]]],
["Les animaux",[["a kangaroo","un kangourou"],["a panda","un panda"],["a leopard","un léopard"],["a penguin","un manchot"],["a polar bear","un ours polaire"],["a gorilla","un gorille"],["an ostrich","une autruche"],["a lobster","un homard"]]],
["Les animaux",[["a paw","une patte (de chien, de chat)"],["a tail","une queue"],["a wing","une aile"],["a feather","une plume"],["fur","la fourrure"],["a claw","une griffe"],["a beak","un bec"],["a horn","une corne"]]],
["Le corps",[["the head","la tête"],["the face","le visage"],["an eye","un œil"],["an ear","une oreille"],["the nose","le nez"],["the mouth","la bouche"],["a tooth","une dent"],["the hair","les cheveux"]]],
["Le corps",[["the neck","le cou"],["a shoulder","une épaule"],["an arm","un bras"],["an elbow","un coude"],["a hand","une main"],["a finger","un doigt"],["the chest","la poitrine, le torse"],["the back","le dos"]]],
["Le corps",[["the stomach","l'estomac, le ventre","belly"],["a leg","une jambe"],["a knee","un genou"],["a foot","un pied"],["a toe","un orteil"],["the skin","la peau"],["the blood","le sang"],["a bone","un os"]]],
["Le corps",[["the heart","le cœur"],["the brain","le cerveau"],["the lungs","les poumons"],["a muscle","un muscle"],["the throat","la gorge"],["the tongue","la langue (dans la bouche)"],["a wrist","un poignet"],["an ankle","une cheville"]]],
["La santé",[["ill","malade","sick"],["a headache","un mal de tête"],["a cold","un rhume"],["a cough","une toux"],["a fever","de la fièvre"],["an injury","une blessure","wound"],["a doctor","un médecin"],["a nurse","une infirmière"]]],
["La santé",[["a hospital","un hôpital"],["a medicine","un médicament"],["a pill","un comprimé","tablet"],["a prescription","une ordonnance"],["a pharmacy","une pharmacie","chemist's/chemist"],["to hurt","faire mal"],["to heal","guérir, cicatriser"],["an ambulance","une ambulance"]]],
["La maison",[["a house","une maison"],["a flat","un appartement","apartment"],["a room","une pièce (de la maison)"],["the kitchen","la cuisine"],["the bathroom","la salle de bains"],["the bedroom","la chambre"],["the living room","le salon","lounge"],["the stairs","l'escalier"]]],
["La maison",[["a door","une porte"],["a window","une fenêtre"],["a wall","un mur"],["the floor","le sol (à l'intérieur)"],["the ceiling","le plafond"],["the roof","le toit (d'une maison)"],["a key","une clé"],["the garden","le jardin"]]],
["La maison",[["furniture","les meubles"],["a bed","un lit"],["a table","une table"],["a chair","une chaise"],["a shelf","une étagère"],["a wardrobe","une armoire"],["a lamp","une lampe"],["a mirror","un miroir"]]],
["La maison",[["a plate","une assiette"],["a glass","un verre"],["a knife","un couteau"],["a fork","une fourchette"],["a spoon","une cuillère"],["a bowl","un bol"],["a fridge","un frigo"],["an oven","un four"]]],
["La maison",[["to clean","nettoyer"],["to cook","cuisiner"],["to do the washing-up","faire la vaisselle","do the dishes"],["to sweep","balayer"],["rubbish","les ordures","garbage/trash"],["a bin","une poubelle"],["a towel","une serviette de bain"],["soap","du savon"]]],
["La nourriture",[["bread","du pain"],["butter","du beurre"],["cheese","du fromage"],["milk","du lait"],["an egg","un œuf"],["meat","de la viande"],["rice","du riz"],["pasta","des pâtes"]]],
["La nourriture",[["an apple","une pomme"],["a pear","une poire"],["a banana","une banane"],["an orange","une orange"],["a strawberry","une fraise"],["a lemon","un citron"],["a cherry","une cerise"],["a peach","une pêche (le fruit)"]]],
["La nourriture",[["a potato","une pomme de terre"],["a carrot","une carotte"],["a tomato","une tomate"],["an onion","un oignon"],["garlic","de l'ail"],["a mushroom","un champignon"],["a lettuce","une laitue"],["green beans","des haricots verts"]]],
["La nourriture",[["water","de l'eau"],["tea","du thé"],["coffee","du café"],["juice","du jus"],["beer","de la bière"],["wine","du vin"],["a bottle","une bouteille"],["a cup","une tasse"]]],
["La nourriture",[["chicken","du poulet"],["beef","du bœuf"],["pork","du porc"],["ham","du jambon"],["salt","du sel"],["pepper","du poivre"],["sugar","du sucre"],["oil","de l'huile"]]],
["La nourriture",[["sweet","sucré"],["salty","salé"],["bitter","amer"],["spicy","épicé","hot"],["raw","cru"],["fresh","frais (un aliment)"],["hungry","qui a faim"],["thirsty","qui a soif"]]],
["La nourriture",[["a menu","une carte (au restaurant)"],["the bill","l'addition"],["a waiter","un serveur"],["a starter","une entrée (au restaurant)"],["a dessert","un dessert"],["lunch","le déjeuner"],["dinner","le dîner"],["a snack","un en-cas"]]],
["Les vêtements",[["a shirt","une chemise"],["trousers","un pantalon","pants"],["a dress","une robe"],["a skirt","une jupe"],["a coat","un manteau"],["a jacket","une veste"],["shoes","des chaussures"],["socks","des chaussettes"]]],
["Les vêtements",[["a hat","un chapeau"],["gloves","des gants"],["a scarf","une écharpe"],["a belt","une ceinture"],["a jumper","un pull","sweater/pullover"],["boots","des bottes"],["a tie","une cravate"],["a pocket","une poche"]]],
["Les vêtements",[["to wear","porter (un vêtement)"],["to put on","enfiler, mettre (un vêtement)"],["to try on","essayer (un vêtement)"],["to fit","être à la bonne taille"],["tight","serré"],["loose","ample"],["a size","une taille (de vêtement)"],["comfortable","confortable"]]],
["La météo et les saisons",[["the weather","le temps (la météo)"],["the sun","le soleil"],["the rain","la pluie"],["the snow","la neige"],["the wind","le vent"],["a cloud","un nuage"],["a storm","une tempête, un orage"],["fog","le brouillard"]]],
["La météo et les saisons",[["hot","chaud, brûlant"],["cold","froid"],["warm","doux, agréablement chaud"],["freezing","glacial"],["wet","mouillé"],["dry","sec"],["lightning","les éclairs, la foudre"],["thunder","le tonnerre"]]],
["La météo et les saisons",[["spring","le printemps"],["summer","l'été"],["autumn","l'automne","fall"],["winter","l'hiver"],["a heatwave","une canicule"],["a flood","une inondation"],["a drought","une sécheresse"],["a rainbow","un arc-en-ciel"]]],
["La nature",[["a tree","un arbre"],["a leaf","une feuille (d'arbre)"],["a flower","une fleur"],["grass","l'herbe"],["a forest","une forêt"],["a mountain","une montagne"],["a river","une rivière, un fleuve"],["a lake","un lac"]]],
["La nature",[["the sea","la mer"],["a beach","une plage"],["an island","une île"],["a hill","une colline"],["a valley","une vallée"],["a desert","un désert"],["a field","un champ"],["a cave","une grotte"]]],
["La nature",[["the sky","le ciel"],["the moon","la lune"],["a star","une étoile"],["the Earth","la Terre"],["a root","une racine"],["a branch","une branche"],["a stone","une pierre"],["the shore","le rivage"]]],
["La ville",[["a street","une rue"],["a building","un bâtiment"],["a shop","un magasin","store"],["a bridge","un pont"],["a square","une place (en ville)"],["a church","une église"],["a school","une école"],["a town hall","une mairie"]]],
["La ville",[["a pavement","un trottoir","sidewalk"],["a crossroads","un carrefour"],["traffic lights","les feux de circulation"],["a station","une gare"],["a bank","une banque"],["a post office","un bureau de poste"],["a police station","un commissariat"],["a car park","un parking","parking lot"]]],
["La ville",[["left","gauche"],["right","droite"],["straight ahead","tout droit","straight on"],["near","près de"],["far","loin"],["opposite","en face de"],["next to","à côté de"],["around the corner","juste au coin de la rue"]]],
["Les transports et les voyages",[["a car","une voiture"],["a bus","un bus"],["a train","un train"],["a plane","un avion"],["a bike","un vélo","bicycle"],["a boat","un bateau"],["a lorry","un camion","truck"],["a motorbike","une moto","motorcycle"]]],
["Les transports et les voyages",[["an airport","un aéroport"],["a ticket","un billet, un ticket"],["a suitcase","une valise"],["a passport","un passeport"],["a flight","un vol (en avion)"],["a platform","un quai (de gare)"],["a delay","un retard"],["a seat","une place assise, un siège"]]],
["Les transports et les voyages",[["to drive","conduire"],["to fly","voler, prendre l'avion"],["to arrive","arriver"],["to leave","partir"],["to miss the train","rater le train"],["to turn","tourner"],["to cross","traverser"],["to park","se garer"]]],
["Les verbes de tous les jours",[["to go","aller"],["to come","venir"],["to eat","manger"],["to drink","boire"],["to sleep","dormir"],["to see","voir"],["to hear","entendre"],["to speak","parler","to talk"]]],
["Les verbes de tous les jours",[["to say","dire (quelque chose)"],["to tell","raconter, dire à quelqu'un"],["to ask","demander"],["to answer","répondre","to reply"],["to know","savoir, connaître"],["to think","penser"],["to understand","comprendre"],["to forget","oublier"]]],
["Les verbes de tous les jours",[["to buy","acheter"],["to sell","vendre"],["to pay","payer"],["to give","donner"],["to take","prendre"],["to bring","apporter"],["to keep","garder"],["to lose","perdre"]]],
["Les verbes de tous les jours",[["to open","ouvrir"],["to close","fermer","to shut"],["to start","commencer","to begin"],["to stop","arrêter"],["to wait","attendre"],["to help","aider"],["to try","essayer (de faire)"],["to need","avoir besoin de"]]],
["Les verbes de tous les jours",[["to write","écrire"],["to read","lire"],["to learn","apprendre"],["to teach","enseigner"],["to show","montrer"],["to choose","choisir"],["to build","construire"],["to break","casser"]]],
["Les verbes de tous les jours",[["to run","courir"],["to walk","marcher"],["to jump","sauter"],["to climb","grimper"],["to fall","tomber"],["to sit down","s'asseoir"],["to stand up","se mettre debout"],["to swim","nager"]]],
["Les verbes de tous les jours",[["to want","vouloir"],["to like","aimer bien"],["to love","adorer, aimer d'amour"],["to hope","espérer"],["to remember","se souvenir"],["to believe","croire"],["to feel","ressentir, se sentir"],["to seem","sembler"]]],
["Les adjectifs utiles",[["big","grand, gros","large"],["small","petit","little"],["long","long"],["low","bas"],["high","haut"],["heavy","lourd"],["light","léger"],["fast","rapide","quick"]]],
["Les adjectifs utiles",[["slow","lent"],["easy","facile"],["difficult","difficile","hard"],["new","nouveau, neuf"],["old","vieux"],["young","jeune"],["cheap","bon marché"],["expensive","cher"]]],
["Les adjectifs utiles",[["good","bon"],["bad","mauvais"],["beautiful","beau, magnifique"],["strong","fort"],["weak","faible"],["rich","riche"],["poor","pauvre"],["dangerous","dangereux"]]],
["Les adjectifs utiles",[["clean","propre"],["dirty","sale"],["full","plein"],["empty","vide"],["open","ouvert"],["closed","fermé","shut"],["loud","bruyant","noisy"],["safe","en sécurité, sûr"]]],
["Les adjectifs utiles",[["true","vrai"],["false","faux"],["wrong","qui a tort, erroné"],["strange","étrange","weird"],["useful","utile"],["useless","inutile"],["broken","cassé"],["ready","prêt"]]],
["Les couleurs et les formes",[["red","rouge"],["blue","bleu"],["green","vert"],["yellow","jaune"],["black","noir"],["white","blanc"],["grey","gris","gray"],["brown","marron"]]],
["Les couleurs et les formes",[["pink","rose"],["purple","violet"],["orange","orange (la couleur)"],["dark","sombre, foncé"],["bright","vif, lumineux"],["a circle","un cercle"],["a triangle","un triangle"],["a line","une ligne"]]],
["Le temps qui passe",[["today","aujourd'hui"],["tomorrow","demain"],["yesterday","hier"],["tonight","ce soir"],["now","maintenant"],["soon","bientôt"],["early","tôt"],["late","tard"]]],
["Le temps qui passe",[["a day","un jour"],["a week","une semaine"],["a month","un mois"],["a year","un an, une année"],["a century","un siècle"],["an hour","une heure"],["a minute","une minute"],["midnight","minuit"]]],
["Le temps qui passe",[["always","toujours, à chaque fois"],["often","souvent"],["sometimes","parfois"],["never","jamais"],["rarely","rarement","seldom"],["usually","d'habitude"],["already","déjà"],["still","encore, toujours (ça continue)"]]],
["Le temps qui passe",[["before","avant"],["after","après"],["during","pendant (un événement)"],["since","depuis (une date)"],["until","jusqu'à","till"],["ago","il y a (deux ans, trois jours)"],["again","à nouveau"],["at last","enfin","finally"]]],
["Le temps qui passe",[["Monday","lundi"],["Tuesday","mardi"],["Wednesday","mercredi"],["Thursday","jeudi"],["Friday","vendredi"],["Saturday","samedi"],["Sunday","dimanche"],["the weekend","le week-end"]]],
["Le temps qui passe",[["January","janvier"],["February","février"],["March","mars"],["April","avril"],["May","mai"],["June","juin"],["July","juillet"],["August","août"]]],
["Le temps qui passe",[["September","septembre"],["October","octobre"],["November","novembre"],["December","décembre"],["a birthday","un anniversaire"],["Christmas","Noël"],["New Year's Eve","le réveillon du Nouvel An"],["a bank holiday","un jour férié","public holiday"]]],
["Les petits mots indispensables",[["who","qui"],["what","quoi, que"],["where","où"],["when","quand"],["why","pourquoi"],["how","comment"],["which","lequel, quel (parmi plusieurs)"],["how much","combien (quantité, prix)"]]],
["Les petits mots indispensables",[["with","avec"],["without","sans"],["under","sous"],["on","sur"],["between","entre"],["behind","derrière"],["in front of","devant"],["inside","à l'intérieur"]]],
["Les petits mots indispensables",[["but","mais"],["because","parce que"],["if","si"],["then","ensuite, puis"],["also","aussi","too"],["maybe","peut-être","perhaps"],["only","seulement"],["enough","assez"]]],
["Les jeux vidéo",[["a weapon","une arme"],["a sword","une épée"],["a shield","un bouclier"],["a gun","une arme à feu"],["a bullet","une balle (d'arme à feu)"],["a bow","un arc"],["an arrow","une flèche"],["armour","une armure","armor"]]],
["Les jeux vidéo",[["an enemy","un ennemi"],["an ally","un allié"],["a villain","un méchant (dans une histoire)"],["a hero","un héros"],["a guard","un garde"],["a thief","un voleur"],["a prisoner","un prisonnier"],["a king","un roi"]]],
["Les jeux vidéo",[["to fight","se battre"],["to shoot","tirer (avec une arme)"],["to hide","se cacher"],["to escape","s'échapper"],["to chase","poursuivre"],["to kill","tuer"],["to protect","protéger"],["to attack","attaquer"]]],
["Les jeux vidéo",[["a castle","un château"],["a dungeon","un donjon, un cachot"],["a tunnel","un tunnel"],["a tower","une tour"],["a trap","un piège"],["a treasure","un trésor"],["a map","une carte (pour se repérer)"],["a rope","une corde"]]],
["Les jeux vidéo",[["a spell","un sort (magique)"],["a witch","une sorcière"],["a ghost","un fantôme"],["a monster","un monstre"],["a dragon","un dragon"],["a curse","une malédiction"],["a potion","une potion"],["a wizard","un magicien, un sorcier"]]],
["Les jeux vidéo",[["a mask","un masque"],["a cape","une cape"],["a rooftop","un toit d'immeuble (où l'on marche)"],["a hostage","un otage"],["a bomb","une bombe"],["a crime","un crime"],["a gadget","un gadget"],["a gang","un gang"]]],
["Séries policières et thrillers",[["a murder","un meurtre"],["a victim","une victime"],["a detective","un détective, un inspecteur"],["a trial","un procès"],["a judge","un juge"],["a prison","une prison","jail"],["handcuffs","des menottes"],["a lie","un mensonge"]]],
["Les études",[["a teacher","un professeur"],["a pupil","un élève"],["a student","un étudiant"],["a lesson","une leçon"],["homework","les devoirs"],["a classroom","une salle de classe"],["a book","un livre"],["a pen","un stylo"]]],
["Les études",[["history","l'histoire (la matière)"],["geography","la géographie"],["maths","les maths","math"],["science","les sciences"],["philosophy","la philosophie"],["a subject","une matière, un sujet"],["research","la recherche, les recherches"],["a lecture","un cours magistral"]]],
["Le travail",[["a job","un emploi"],["a boss","un patron"],["an employee","un salarié, un employé"],["a company","une entreprise"],["an office","un bureau (le lieu)"],["a contract","un contrat"],["a strike","une grève"],["unemployment","le chômage"]]],
["Le travail",[["a builder","un ouvrier du bâtiment"],["a baker","un boulanger"],["a farmer","un agriculteur"],["a firefighter","un pompier","fireman"],["a police officer","un policier"],["an engineer","un ingénieur"],["a hairdresser","un coiffeur"],["a cleaner","un agent d'entretien"]]],
["La politique",[["a government","un gouvernement"],["a law","une loi"],["a minister","un ministre"],["a member of parliament","un député","MP"],["a vote","un vote"],["a voter","un électeur"],["a campaign","une campagne (électorale)"],["a speech","un discours"]]],
["La politique",[["the state","l'État"],["democracy","la démocratie"],["a republic","une république"],["a tax","un impôt, une taxe"],["a budget","un budget"],["a bill","un projet de loi"],["a debate","un débat"],["a policy","une politique (une ligne, une mesure)"]]],
["La société",[["freedom","la liberté","liberty"],["justice","la justice"],["peace","la paix"],["war","la guerre"],["a refugee","un réfugié"],["racism","le racisme"],["a protest","une manifestation","demonstration"],["a trade union","un syndicat","union"]]],
["L'argent et les achats",[["money","l'argent"],["a coin","une pièce de monnaie"],["a note","un billet de banque","banknote"],["change","la monnaie (qu'on te rend)"],["a price","un prix"],["the sales","les soldes"],["a receipt","un ticket de caisse"],["a debt","une dette"]]],
["L'argent et les achats",[["to spend","dépenser"],["to save money","économiser, mettre de côté"],["to borrow","emprunter"],["to lend","prêter"],["to afford","avoir les moyens de"],["to cost","coûter"],["to earn","gagner (sa vie, un salaire)"],["free","gratuit, libre"]]],
["La technologie",[["a computer","un ordinateur"],["a screen","un écran"],["a keyboard","un clavier"],["a laptop","un ordinateur portable"],["a phone","un téléphone"],["a charger","un chargeur"],["a headset","un casque avec micro"],["a password","un mot de passe"]]],
["La technologie",[["to download","télécharger"],["to upload","mettre en ligne"],["to click","cliquer"],["to delete","supprimer, effacer"],["a file","un fichier"],["a website","un site internet"],["a search engine","un moteur de recherche"],["an update","une mise à jour"]]],
["Le sport et les loisirs",[["football","le football","soccer"],["tennis","le tennis"],["swimming","la natation"],["cycling","le cyclisme"],["running","la course à pied"],["a team","une équipe"],["a match","un match","game"],["a player","un joueur"]]],
["Le sport et les loisirs",[["to win","gagner (un match, une partie)"],["to score","marquer un point, un but"],["to train","s'entraîner"],["a referee","un arbitre"],["a goal","un but"],["the gym","la salle de sport"],["a race","une course (pour arriver premier)"],["a coach","un entraîneur"]]],
["Le sport et les loisirs",[["music","la musique"],["a song","une chanson"],["a film","un film","movie"],["a painting","un tableau, une peinture"],["a play","une pièce de théâtre"],["a concert","un concert"],["a novel","un roman"],["to draw","dessiner"]]],
["Petits verbes, grands sens",[["to get up","se lever (du lit)"],["to go out","sortir"],["to come back","revenir"],["to turn on","allumer"],["to turn off","éteindre"],["to put down","poser"],["to pick up","ramasser"],["to throw away","jeter à la poubelle"]]],
["Petits verbes, grands sens",[["to run away","s'enfuir"],["to run out of","ne plus avoir de"],["to hurry up","se dépêcher"],["to carry on","continuer","to go on"],["to grow up","grandir"],["to break into","entrer par effraction"],["to get rid of","se débarrasser de"],["to deal with","gérer (un problème)"]]],
["Petits verbes, grands sens",[["to figure out","trouver la solution, comprendre enfin","to work out"],["to show up","se pointer"],["to set up","mettre en place, installer"],["to put off","remettre à plus tard"],["to turn into","se transformer en"],["to let down","laisser tomber (quelqu'un), décevoir"],["to catch up","rattraper son retard"],["to point out","faire remarquer"]]],
["Les faux amis",[["to rest","se reposer"],["a location","un lieu, un emplacement"],["to achieve","accomplir, atteindre (un but)"],["comprehensive","complet, exhaustif"],["deception","la tromperie"],["to support","soutenir"],["to demand","exiger"],["an issue","un problème, une question"]]]
];
LISTES.forEach(l=>l[2]=l[0]);
VOC.forEach(v=>LISTES.push([v[0]+", partie "+(LISTES.filter(l=>l[2]===v[0]).length+1),v[1],v[0]]));
/* un thème et ses parties, dans l'ordre */
const THEMES=[...new Set(LISTES.map(l=>l[2]))].map(t=>[t,LISTES.map((l,i)=>i).filter(i=>LISTES[i][2]===t)]);
