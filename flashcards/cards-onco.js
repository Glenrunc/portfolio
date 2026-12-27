// Cartes UE9 — Cancérologie, onco-hématologie.
// Format : "# groupe", "## numéro | titre", puis des cartes "Q:" / "A:" / "!:" (astuce ou piège),
// séparées par une ligne vide. Dans une réponse, une ligne qui commence par "- " devient une puce.
window.CARD_SOURCES = window.CARD_SOURCES || [];
window.CARD_SOURCES.push(String.raw`
# UE9 · Cancérologie

## 290 | Épidémiologie, facteurs de risque, prévention et dépistage des cancers
Q: Comment sont obtenues les données d'incidence et de mortalité des cancers en France ?
A: - **Incidence** : registres des cancers (réseau Francim, registres généraux et spécialisés), extrapolés à la France entière par **modélisation statistique** (ajustement sur l'âge et l'année)
- **Mortalité** : certificats de décès, centralisés par le **CépiDc** (Inserm)

Q: Quel est le poids global du cancer en France (ordres de grandeur) ?
A: - **1re cause de mortalité**, devant les maladies cardiovasculaires
- ≈ 400 000 nouveaux cas et ≈ 150 000 décès par an (plus d'hommes que de femmes)
- Le nombre de cas augmente surtout du fait de l'**augmentation et du vieillissement de la population**
!: Les taux de mortalité baissent plus vite chez l'homme, grâce au recul du tabac et de l'alcool.

Q: Cancers les plus fréquents : tous sexes confondus, chez l'homme, chez la femme ?
A: - Tous sexes : **sein, poumon, prostate, côlon-rectum**
- Homme : **prostate**, puis poumon, puis côlon-rectum
- Femme : **sein**, puis côlon-rectum, puis poumon

Q: Cancers qui tuent le plus : tous sexes confondus, chez l'homme, chez la femme ?
A: - Tous sexes : **poumon** (1er), puis côlon-rectum
- Homme : poumon, côlon-rectum, prostate (3e)
- Femme : **sein** (1er), poumon, côlon-rectum

Q: Cancer du sein : ordres de grandeur épidémiologiques ?
A: ≈ 58 000 nouveaux cas et ≈ 12 000 décès par an. 1er cancer et 1re cause de décès par cancer chez la femme ; 2e cancer tous sexes confondus.

Q: Cancer de la prostate : épidémiologie et place du dépistage ?
A: 1er cancer de l'homme (≈ 50 000 cas/an), 3e cause de décès par cancer chez l'homme (≈ 8 000), décès surtout après 75 ans.
Son incidence dépend largement de l'usage du **PSA**. Le dépistage de masse n'est **pas recommandé** : pas de baisse démontrée de la mortalité spécifique, et surdiagnostic.

Q: Cancer colorectal : épidémiologie ?
A: ≈ 45 000 nouveaux cas (3e cancer) et ≈ 17 000 décès par an : **2e cause de décès par cancer** tous sexes confondus.

Q: Cancer du poumon : épidémiologie ?
A: ≈ 50 000 nouveaux cas (2e cancer tous sexes) et ≈ 31 000 décès : **1re cause de décès par cancer**. Chez la femme : 3e cancer, 2e cause de décès par cancer.

Q: Qu'est-ce que le risque attribuable à un facteur de risque ?
A: La **proportion des cancers qui seraient évités** si l'on supprimait ce facteur dans la population. Les facteurs sont évalués et classés par niveau de preuve par le **CIRC**.

Q: À quoi servent les niveaux de risque moyen, élevé et très élevé ?
A: À **choisir la stratégie de dépistage** : dépistage organisé pour le risque moyen, suivi individuel (souvent plus précoce et par un examen plus performant) pour le risque élevé, consultation d'oncogénétique et suivi spécialisé pour le risque très élevé.

Q: Part des cancers évitables et principaux facteurs de risque, par ordre décroissant ?
A: ≈ **40 %** des cancers sont évitables.
1. **Tabac** (≈ 20 %)
2. **Alcool** (≈ 8 %)
3. Alimentation déséquilibrée et surpoids/obésité (≈ 5 % chacun)
4. Infections (HPV, H. pylori, VHB, VHC ; ≈ 4 %)
5. Expositions professionnelles, UV, radiations ionisantes, sédentarité

Q: Quels facteurs le CIRC classe-t-il comme cancérogènes certains ou probables ?
A: Tabac (y compris passif), alcool, alimentation, surpoids et obésité, activité physique insuffisante, hormones exogènes, allaitement trop court, infections, radiations ionisantes, pollution de l'air, UV, expositions professionnelles et chimiques.
!: Les inégalités sociales augmentent à la fois l'exposition aux facteurs de risque et les retards de soins.

Q: Quelle part des cancers est liée à une prédisposition génétique ?
A: ≈ **5 à 10 %**. Exemples : BRCA1/2 (sein, ovaire), gènes MMR du syndrome de Lynch (côlon, endomètre).

Q: Facteurs de risque du cancer du col de l'utérus ?
A: Cause nécessaire : infection persistante par un **HPV oncogène**.
Cofacteurs : tabac, immunodépression (VIH), rapports précoces, partenaires multiples, exposition in utero au distilbène, contraception œstroprogestative prolongée.

Q: Facteurs de risque des cancers de l'endomètre et de l'ovaire ?
A: - **Endomètre** : obésité, diabète, tamoxifène, syndrome de Lynch (hyperœstrogénie)
- **Ovaire** : BRCA, antécédents familiaux sein/ovaire, nulliparité, puberté précoce, ménopause tardive, endométriose ; plus accessoirement tabac, amiante, THM, obésité

Q: Facteurs de risque du cancer colorectal, des plus forts aux plus faibles ?
A: - **Âge** (> 50 ans)
- Antécédent personnel ou familial d'**adénome** ou de CCR ; **MICI**
- Génétique : **PAF** (cancer quasi certain avant 40 ans sans traitement), **Lynch** (≈ 40 % de risque à 70 ans)
- Plus faibles : viande rouge, alcool, tabac, sédentarité, surpoids, alimentation pauvre en fibres

Q: Facteurs de risque du cancer de la prostate ?
A: - **Âge** (rare avant 50 ans)
- **Antécédents familiaux** : risque × 2 à 3,5 si un apparenté du 1er degré, beaucoup plus dans les formes héréditaires
- **Origine afro-antillaise**
- Environnement : impact plus limité

Q: Niveaux de risque du cancer du sein qui guident le dépistage ?
A: - **Très élevé** : mutation BRCA1/2
- **Élevé** : antécédent personnel de cancer du sein ou de CCIS, irradiation thoracique à forte dose (Hodgkin), lésions frontières (hyperplasie atypique, CLIS), antécédents familiaux selon l'oncogénéticien
- **Moyen** : toutes les femmes de 50 à 74 ans, et les apparentées testées négatives d'une famille BRCA

Q: Cancer du poumon : comment le risque lié au tabac dépend-il de la dose et de la durée ?
A: Le tabac explique **85–90 %** des cancers du poumon. **La durée compte bien plus que la dose** : doubler la consommation double l'excès de risque, doubler la durée le multiplie par environ 20.

Q: Amiante et cancer du poumon : quelle interaction avec le tabac ?
A: Effet **multiplicatif** : risque × 5 chez un non-fumeur exposé, × 50 chez un fumeur exposé.
Autres cancérogènes professionnels : diesel, radon, silice, arsenic, nickel, chrome, cadmium, HAP, rayonnements ionisants.

Q: Facteurs de risque professionnels du mésothéliome ?
A: Le **seul** facteur professionnel reconnu est l'**amiante**.

Q: Définir les préventions primaire, secondaire, tertiaire et quaternaire.
A: - **Primaire** : réduire l'incidence en agissant sur les causes (tabac, vaccination)
- **Secondaire** : détecter et traiter tôt pour réduire la prévalence (dépistage)
- **Tertiaire** : limiter complications, séquelles et récidives
- **Quaternaire** : éviter la surmédicalisation (ex. ne pas dépister une personne à espérance de vie courte)

Q: Prévention universelle, sélective et ciblée : différences ?
A: - **Universelle** : toute la population (messages sur le tabac)
- **Sélective** : un sous-groupe exposé à un facteur de risque (tranche d'âge, profession)
- **Ciblée** : des personnes présentant déjà un risque identifié ou des signes précoces

Q: HPV oncogènes et non oncogènes ?
A: - **HPV 16 et 18** : les plus oncogènes, ≈ 75 % des cancers du col et de l'anus
- **HPV 6 et 11** : condylomes, non cancéreux
!: La plupart des infections sont transitoires (8 à 18 mois) ; moins de 0,3 % évoluent vers un cancer.

Q: Vaccination anti-HPV : qui, quel vaccin, quel schéma ?
A: Filles **et** garçons de 11 à 14 ans : **2 doses** espacées de 6 mois ; rattrapage jusqu'à 19 ans révolus en **3 doses** (0, 2, 6 mois) ; HSH jusqu'à 26 ans.
Vaccin **nonavalent** (6, 11, 16, 18, 31, 33, 45, 52, 58). Effets indésirables surtout locaux ; pas d'augmentation des maladies auto-immunes.
!: Le préservatif réduit mais n'empêche pas la transmission (contact cutané).

Q: Dépistage organisé vs individuel ?
A: - **Organisé** : mesure de santé publique, population cible définie, invitation par les autorités, qualité contrôlée et programme évalué
- **Individuel** (opportuniste) : à l'initiative du médecin, selon le profil du patient, en décision partagée
!: Le dépistage ne concerne que les personnes **asymptomatiques**. Un symptôme (nodule, rectorragie…) relève d'une démarche diagnostique.

Q: Quel est le critère de jugement d'un dépistage, et quels biais faussent la survie ?
A: Critère : la baisse de la **mortalité spécifique** dans la population dépistée (parfois de l'incidence, quand on traite des lésions précancéreuses comme pour le col).
Biais qui gonflent la survie des dépistés : **avance au diagnostic**, biais de **durée** (on détecte surtout les cancers lents), **surdiagnostic**.

Q: Conditions pour mettre en place un dépistage organisé ?
A: - Maladie fréquente et grave, à longue phase préclinique, avec un traitement plus efficace tôt
- Test validé, très **sensible** et assez **spécifique**, acceptable
- Population cible et objectifs définis, efficacité prouvée
- Assurance qualité, information éclairée, équité d'accès
- Évaluation planifiée, balance bénéfice-risque favorable

Q: Dépistage du cancer du sein chez une femme à risque moyen ?
A: **Mammographie bilatérale, 2 incidences, tous les 2 ans, de 50 à 74 ans**, sur invitation, avec **seconde lecture** des clichés normaux. Gratuit.
Baisse de mortalité spécifique estimée à 15–21 %, au prix d'un surdiagnostic.
!: L'autopalpation n'est pas recommandée (pas de baisse de mortalité). Un examen clinique annuel est proposé à partir de 25 ans.

Q: Dépistage du cancer colorectal selon le niveau de risque ?
A: - **Moyen** (50–74 ans) : **test immunologique fécal tous les 2 ans** ; positif → coloscopie ; coloscopie normale → nouveau test 5 ans plus tard
- **Élevé** (antécédent personnel ou familial d'adénome ou de CCR, MICI) : coloscopie, suivi chez le gastro-entérologue
- **Très élevé** (PAF, Lynch) : oncogénétique et chromocoloscopie

Q: Dépistage du cancer du col de l'utérus ?
A: - **25–29 ans** : cytologie, 2 frottis à 1 an d'intervalle puis tous les 3 ans
- **30–65 ans** : **test HPV**, 3 ans après la dernière cytologie normale, puis tous les 5 ans si négatif
- Pas avant 25 ans ; les femmes vaccinées sont dépistées aussi
- Suivi plus rapproché : exposition au distilbène, VIH, immunosuppression
!: Sortent du dépistage organisé : antécédent de frottis anormal (tant que HPV+), suspicion clinique de cancer, hystérectomie totale pour une autre cause.

## 291 | Cancérogenèse, oncogénétique
Q: Quelles sont les 4 étapes de la cancérogenèse ?
A: 1. **Initiation** : lésion irréversible de l'ADN qui crée une cellule « initiée »
2. **Promotion** : étape réversible, surtout des changements d'expression des gènes → lésion prénéoplasique (dysplasie)
3. **Progression** : acquisition des propriétés malignes ; **carcinome in situ** (membrane basale intacte)
4. **Invasion** : franchissement de la membrane basale (**carcinome invasif**), puis dissémination par contiguïté, voie lymphatique ou sanguine

Q: Analyse somatique (tumorale) vs analyse constitutionnelle (oncogénétique) ?
A: - **Somatique** : sur la tumeur ; sert au diagnostic, au pronostic, au choix d'une thérapie ciblée ou d'une immunothérapie, au suivi de la maladie résiduelle
- **Constitutionnelle** : sur le sang ou un frottis buccal ; recherche une prédisposition héréditaire, pour le patient et ses apparentés ; encadrée par les lois de bioéthique (information, consentement)
!: Les deux analyses doivent être coordonnées : une mutation BRCA trouvée dans la tumeur peut être constitutionnelle.

Q: Comment l'environnement favorise-t-il les cancers sporadiques ?
A: Des **agents mutagènes** (UV, tabac, amiante, solvants, radon) créent des lésions de l'ADN et accélèrent initiation et promotion. L'**inflammation chronique** (gastrite, reflux) et certaines **infections** (HPV) favorisent les dysplasies.
!: Le mélanome a l'une des charges mutationnelles les plus élevées, du fait des UV.

Q: Combien d'altérations faut-il pour transformer une cellule, et selon quel modèle ?
A: Modèle « **multi-hit** » : environ **5 à 10 altérations oncogéniques** dans une même cellule, qui lui donnent un avantage sélectif et aboutissent à un clone tumoral.

Q: Caractéristiques des cellules cancéreuses (et une cible thérapeutique pour certaines) ?
A: - Autosuffisance en signaux de prolifération (oncogènes)
- Résistance aux signaux antiprolifératifs (gènes suppresseurs)
- Résistance à l'apoptose
- Réplication illimitée (télomérase)
- Échappement immunitaire (**PD-1/PD-L1**)
- Métabolisme dérégulé
- Invasion et métastases
- **Néoangiogenèse** (VEGF/VEGFR)

Q: Cellules souches cancéreuses et transition épithélio-mésenchymateuse ?
A: - **Cellules souches cancéreuses** : sous-population capable d'auto-renouvellement, moins sensible aux traitements, impliquée dans les résistances et les rechutes
- **Transition épithélio-mésenchymateuse** : les cellules épithéliales tumorales acquièrent des propriétés mésenchymateuses (mobilité), ce qui favorise migration, métastases et résistance

Q: Oncogène vs gène suppresseur de tumeur ?
A: - **Oncogène** (BRAF, EGFR, KRAS, MYC, HER2) : activation par un **événement unique** (gain de fonction, effet dominant)
- **Suppresseur** (TP53, BRCA1/2, CDKN2A, APC, RB1) : inactivation des **2 allèles** (modèle de Knudson)
!: Hériter d'un allèle déjà inactivé ne laisse qu'un « hit » à acquérir : c'est le sur-risque des syndromes de prédisposition.

Q: Qu'est-ce que l'hétérogénéité tumorale et quelle conséquence thérapeutique ?
A: L'évolution tumorale est « branchée » : la tumeur contient **plusieurs sous-clones** aux altérations différentes, encore diversifiés par les métastases.
Sous traitement, les clones sensibles disparaissent et les **clones résistants** sont sélectionnés (surtout avec une thérapie ciblée seule).
!: Les altérations précoces (présentes dans tous les clones) sont les meilleures cibles.

Q: Cancer sporadique, agrégation familiale, syndrome de prédisposition : proportions ?
A: - Très majoritairement **sporadiques**
- Histoire familiale retrouvée dans **10–20 %**
- Syndrome de prédisposition génétique (souvent monogénique) dans **5–10 %**
!: Une mutation trouvée chez le cas index permet un **test prédictif** chez les apparentés. Un cancer solide de l'adulte avant 40 ans doit faire chercher une histoire familiale.

Q: Syndrome héréditaire sein-ovaire : gènes, mécanisme, cancers ?
A: **BRCA1/BRCA2**, transmission **autosomique dominante**, réparation des cassures double brin par recombinaison homologue.
Risques : cancer du sein précoce ou controlatéral, cancer de l'ovaire ; **BRCA2** : aussi prostate, pancréas, mélanome.

Q: Quand rechercher un syndrome sein-ovaire ?
A: - Plusieurs cancers du sein dans une même branche familiale
- Cancer du sein **avant 40 ans**
- Cancer du sein **bilatéral** ou multifocal
- **Cancer de l'ovaire** (consultation pour toutes, quel que soit l'âge)
- Cancer du sein chez un **homme**
!: Le **score d'Eisinger** gradue le risque à partir de l'arbre généalogique. Le statut BRCA conditionne aussi l'accès aux **anti-PARP**.

Q: Syndrome de Lynch : gènes, transmission, cancers ?
A: Gènes **MMR** (MLH1, MSH2, MSH6, PMS2), transmission **autosomique dominante**.
Cancers : **côlon-rectum**, **endomètre**, voies urinaires excrétrices, intestin grêle, estomac, voies biliaires, ovaire.

Q: Phénotype MSI / dMMR : est-ce toujours un syndrome de Lynch ?
A: **Non.** Le phénotype dMMR (instabilité microsatellitaire, perte d'expression d'une protéine MMR en IHC) existe aussi dans des cancers **sporadiques**, par **hyperméthylation du promoteur de MLH1**.
Démarche : éliminer cette inactivation somatique de MLH1, puis rechercher une mutation constitutionnelle en oncogénétique.
!: Le phénotype MSI prédit une très bonne réponse à l'immunothérapie.

Q: Quand faut-il analyser le statut MMR d'une tumeur (dépistage du Lynch) ?
A: - Cancer colorectal ou de l'endomètre **avant 60 ans** (pour le côlon, la recherche est désormais systématique au moins avant 70 ans)
- Plusieurs cancers du spectre de Lynch chez une même personne
- Antécédents familiaux : un apparenté au 1er degré avant 50 ans, ou deux apparentés au 1er ou 2e degré

Q: Polypose adénomateuse familiale ?
A: Mutation constitutionnelle d'**APC**, autosomique dominante : polypes adénomateux colorectaux (parfois duodénaux) multiples dès la 2e décennie, cancer quasi certain sans traitement.
Surveillance et **chirurgie prophylactique** précoce (colectomie ou coloproctectomie).

Q: Types d'anomalies génétiques des cellules cancéreuses ?
A: - Mutations ponctuelles (SNV) : faux-sens, non-sens (codon stop)
- Petites insertions/délétions (indels), avec ou sans décalage du cadre de lecture
- Anomalies d'épissage
- Variations du nombre de copies : **amplification** d'oncogène, **délétion** de suppresseur
- **Translocations** → gènes de fusion (ex. kinases activées)
- Anomalies **épigénétiques** (méthylation de promoteurs)
!: Anomalies « drivers » (rôle dans la tumeur) vs variants « passagers ».

Q: Qu'est-ce qu'un cancer professionnel et quelle surveillance pour un exposé ?
A: Cancer conséquence directe d'une exposition à un risque **physique, chimique ou biologique** au travail, ou des conditions de travail.
Exposé à un cancérogène : **surveillance individuelle renforcée** par la médecine du travail (examen au moins tous les 4 ans), puis **suivi post-professionnel** après la fin de l'emploi. Un cancer peut être reconnu en **maladie professionnelle**.

Q: Part des cancers d'origine professionnelle, globalement et par localisation ?
A: ≈ **4 %** de l'ensemble des cancers.
Par ordre décroissant : **mésothéliome** (~70 %), cavité nasale (~25 %), poumon (~15 %), leucémies (5–18 %), vessie (~2 %).

Q: Associer chaque cancer professionnel à ses principaux facteurs.
A: - **Poumon** : amiante, HAP (goudron, bitume), silice cristalline
- **Mésothéliome** : amiante
- **Vessie** : amines aromatiques, HAP
- **Leucémies** : benzène, rayonnements ionisants
- **Cavités nasosinusiennes** : poussières de bois, formaldéhyde, chrome
- **Peau** : arsenic, HAP, UV
- **Foie** : arsenic, VHB/VHC (soignants)

## 292 | Diagnostic des cancers : signes d'appel, investigations, stade, pronostic
Q: Quels terrains prédisposent au cancer ?
A: - **Expositions** professionnelles ou personnelles : tabac, alcool, infections chroniques, cancérogènes
- **Prédisposition génétique**, suspectée devant des antécédents personnels ou familiaux de cancer

Q: Quels sont les 3 grands syndromes liés à un cancer ?
A: - **Cachectique et inflammatoire** : altération de l'état général, inflammation
- **Tumoral** : signes liés à la masse primitive ou aux métastases (compression, envahissement)
- **Paranéoplasique** : sécrétion tumorale ou réaction auto-immune, à distance de la tumeur

Q: Trois circonstances de diagnostic d'un cancer ?
A: - **Dépistage** organisé (population asymptomatique)
- Découverte **fortuite** sur un examen fait pour autre chose
- **Signe d'appel** clinique ou radiologique

Q: Signes généraux devant faire évoquer un cancer ?
A: **Altération de l'état général** (asthénie, anorexie, amaigrissement, dénutrition, sarcopénie), **fièvre et sueurs nocturnes**, **douleur**.

Q: Anomalies biologiques évocatrices de cancer ?
A: - **Inflammation / cachexie** : albumine et préalbumine basses, CRP et fibrinogène élevés
- **Masse tumorale** : cholestase, diabète récent, **LDH élevées**, hypercalcémie par métastases osseuses, lyse tumorale spontanée
- **Paranéoplasique** : hypercalcémie par PTHrp, hyponatrémie (SIADH), anomalies hormonales, auto-anticorps

Q: Qu'est-ce qu'un syndrome paranéoplasique, et lequel est le plus fréquent ?
A: Manifestation à distance, **non due aux métastases**, liée à une substance sécrétée par la tumeur ou à une réaction auto-immune. Il régresse en général avec le traitement du cancer et peut précéder sa découverte.
Le plus fréquent : la **maladie thromboembolique veineuse** (pancréas, estomac ++).
!: Les syndromes sécrétants s'associent surtout au **cancer bronchique à petites cellules** et aux tumeurs neuroendocrines.

Q: Citer les principaux syndromes paranéoplasiques par catégorie.
A: - **Endocriniens** : SIADH, Cushing, hypercalcémie, syndrome carcinoïde, hypoglycémie, Zollinger-Ellison
- **Neurologiques** : Lambert-Eaton, ataxie cérébelleuse, encéphalite limbique, neuropathie sensitive (Denny-Brown)
- **Hématologiques** : MTEV, syndrome de Trousseau, CIVD, polyglobulie, anémie hémolytique, MAT
- **Rénal** : glomérulonéphrite extramembraneuse
- **Autres** : dermatomyosite, ostéoarthropathie hypertrophiante (Pierre-Marie), syndrome de Stauffer, fièvre

Q: Les marqueurs tumoraux : intérêt et limites ?
A: Utiles surtout au **suivi** (efficacité du traitement, récidive) ; parfois au diagnostic (**hCG, AFP** des tumeurs germinales) ; le PSA est le seul utilisé en détection précoce.
- ACE : côlon ; CA 125 : ovaire ; CA 19-9 : pancréas ; CA 15-3 : sein
!: Ils peuvent s'élever sans cancer (CA 19-9 et cholestase). Pour le poumon, ils sont inutiles ; on peut faire une **biopsie liquide** (ADN tumoral circulant).

Q: Quelle preuve est indispensable avant de traiter un cancer, et à quoi sert l'examen anatomopathologique ?
A: La **preuve anatomopathologique** (histologie ou cytologie, sur la tumeur ou une métastase), sauf rares exceptions (CHC sur cirrhose avec imagerie typique). Puis **RCP**.
L'examen répond à 3 questions :
1. **Diagnostic** (bénin/malin, tissu d'origine)
2. **Pronostic**
3. **Théranostic** (RH du sein, mutation d'EGFR, PD-L1…)

Q: Nomenclature des tumeurs selon le tissu d'origine ?
A: - Épithélium : **carcinome** ; mélanocytes : **mélanome**
- Tissu conjonctif : **sarcome** ; tissu nerveux : **gliome**, astrocytome
- Tissu hématopoïétique : **lymphome, myélome, leucémie**
- Tissu germinal ou embryonnaire : **séminome**, blastomes

Q: Grade histopronostique et stade : exemples et définitions schématiques ?
A: Grades : **Gleason** (prostate), **Elston-Ellis / SBR** (sein).
Stades schématiques : 0 = in situ ; 1 = petite tumeur localisée ; 2 = limitée à l'organe ; 3 = extension locorégionale ou ganglionnaire ; 4 = **métastases**.

Q: Bilan d'extension vs bilan préthérapeutique ?
A: - **Bilan d'extension** : préciser l'extension pour distinguer une situation **curable** d'une situation **palliative**
- **Bilan préthérapeutique** : évaluer le terrain, les comorbidités et les complications pour savoir quels traitements sont possibles

Q: Principes d'un bilan d'extension ?
A: Adapté au cancer, à l'histologie et au risque de métastases : au minimum **locorégional** (T, N, possibilité de chirurgie), à distance selon le risque, et orienté par les symptômes (douleur osseuse → imagerie ciblée).
Au stade métastatique, il sert surtout d'**imagerie de référence** (choix de cibles) ; examen le plus courant : **TDM thoraco-abdomino-pelvienne**.
!: Cancers des VADS : 10–15 % de cancers synchrones → TDM thoracique et panendoscopie.

Q: Échelle de performance status OMS (0 à 4) et conséquence pratique ?
A: - **0** : activité normale, asymptomatique
- **1** : symptomatique, travail léger possible
- **2** : autonome, ne peut plus travailler, alité **< 50 %** de la journée
- **3** : autonomie limitée, alité **> 50 %**
- **4** : grabataire, dépendant
Pronostique dans tous les cancers. En situation incurable, au-delà de **PS 2**, les traitements spécifiques sont souvent arrêtés.

Q: Patient âgé atteint de cancer : quelle évaluation ?
A: Après **70 ans**, dépistage de la fragilité (score **G8**) et, si besoin, **évaluation oncogériatrique** pour décider et adapter les traitements.

Q: Classification TNM : composantes et préfixes ?
A: - **T** : tumeur (T1–T4) ; **N** : ganglions (N0–N3) ; **M** : métastases (M0/M1) ; **x** : non évaluable
- Préfixes : **c** clinique ; **p** pathologique (pièce opératoire) ; **us** échographique ; **y** après traitement néoadjuvant (ypTNM)
- Objectifs : choisir le traitement, estimer le pronostic, comparer les essais

Q: Que signifient R0, R1 et R2 ?
A: Qualité de l'exérèse :
- **R0** : marges microscopiquement saines
- **R1** : marges atteintes au microscope
- **R2** : reliquat macroscopique

Q: Facteurs pronostiques au-delà du stade ?
A: - **Patient** : performance status, dénutrition, comorbidités
- **Retentissement du cancer** : métastases osseuses compliquées, saignement, dysfonction d'organe
- **Anatomopathologie** : invasion, différenciation, grade, marges
- **Moléculaire** : BRAF muté (mauvais pronostic du CCR métastatique), Ki-67 (tumeurs neuroendocrines)

## 293 | Examens d'anatomie et cytologie pathologiques
Q: Prélèvement cytologique vs tissulaire : de quoi s'agit-il ?
A: - **Tissulaire** (histopathologie) : biopsie, de la microbiopsie à la pièce opératoire
- **Cytologique** (cytopathologie) : cellules isolées, dans un liquide, par frottis (lésion de surface) ou par ponction à l'aiguille (lésion profonde)
!: La qualité et la quantité du prélèvement conditionnent toutes les analyses : diagnostiques, pronostiques et théranostiques.

Q: Dans quels cas faut-il envoyer un prélèvement à l'état frais, sans le fixer ?
A: - **Examen extemporané**
- Recherche de **graisses** dans le tissu
- **Immunofluorescence directe** (peau, rein non tumoraux)
- Étude **histoenzymatique** (biopsie musculaire)
- Tumeur nécessitant une **congélation** (lymphome, sarcome, tumeur pédiatrique, protocole de recherche)
Acheminement **immédiat** ; un petit fragment voyage sur une compresse imbibée de sérum physiologique, sans être immergé.

Q: Comment fixer un prélèvement tissulaire et un prélèvement cytologique ?
A: - **Tissu** : **formol tamponné à 10 %** (formaldéhyde 4 %), en volume suffisant, rapidement après le prélèvement
- **Cytologie** : séchage à l'air, alcool ou laque pour un frottis étalé ; ou liquide de préservation et étalement au laboratoire

Q: Que doit contenir la fiche de demande d'examen anatomopathologique ?
A: - Identité du **patient**, du **prescripteur** et du **préleveur**
- **Date et heure** du prélèvement
- **Nature et siège précis** de chaque prélèvement (numérotés s'il y en a plusieurs)
- **Degré d'urgence** (extemporané, résultat urgent)
- **Renseignements cliniques**, hypothèses diagnostiques, analyses particulières demandées
!: Sans fiche, le prélèvement n'est pas analysé. L'identité et le repérage figurent aussi sur le flacon.

Q: Étapes techniques d'un prélèvement tissulaire, de la fixation au compte rendu ?
A: Fixation → (macroscopie pour une pièce opératoire) → déshydratation et **inclusion en paraffine** → coupes de ~3 µm → coloration standard **HES** (hématoxyline-éosine-safran) → lecture par le pathologiste → compte rendu signé.
Délai : 1 jour (biopsie) à 2 jours (pièce), plus si des techniques complémentaires sont nécessaires.

Q: Immunohistochimie et hybridation in situ : principes et usages ?
A: - **Immunohistochimie** : un anticorps révèle une **protéine** dans les cellules ; usage qualitatif (type de tumeur) ou quantitatif (pronostic, théranostic : RE, HER2, PD-L1). ≈ 1 jour de plus.
- **Hybridation in situ** : une sonde révèle une **séquence d'ADN ou d'ARN** (amplification, réarrangement) sur la coupe. 1 à 2 jours de plus.

Q: Biologie moléculaire sur un prélèvement : intérêt et contraintes ?
A: Extraction d'ADN/ARN pour rechercher **mutations, réarrangements, gains ou pertes** ; plusieurs gènes en une seule analyse (utile si le prélèvement est petit, ex. biopsie bronchique).
- Il faut d'abord vérifier au microscope que le prélèvement est **riche en cellules tumorales**
- Le **formol fragmente les acides nucléiques** : la congélation (−80 °C) est préférable pour certaines analyses

Q: Examen extemporané : définition, indication, limites, réalisation ?
A: Résultat en **moins de 30 minutes**, justifié seulement s'il **modifie un geste en cours** : nature ou malignité d'une lésion, marges, ganglion sentinelle, matériel suffisant.
Prélèvement **frais**, demande écrite, coupe en **congélation** (parfois macroscopie ou cytologie).
!: Le résultat n'est jamais définitif et doit être confirmé sur tissu fixé.

Q: Quelles tumeurs doivent impérativement arriver à l'état frais au laboratoire ?
A: Selon l'INCa, pour congélation en vue d'analyses moléculaires :
- **Suspicion de lymphome**
- **Suspicion de sarcome**
- **Tumeurs pédiatriques**
Plus tout prélèvement destiné à un examen extemporané ou à un protocole de recherche.

Q: Que deviennent les lames et blocs après l'analyse ?
A: Ils sont **conservés** : nouvelles analyses diagnostiques ou théranostiques ultérieures, double lecture dans un réseau national pour les tumeurs rares, recherche (avec information et consentement du patient).

Q: Carcinome, adénocarcinome, carcinome épidermoïde, sarcome : définitions ?
A: - **Carcinome** : tumeur maligne épithéliale
- **Adénocarcinome** : épithélium glandulaire
- **Carcinome épidermoïde** : épithélium malpighien
- **Sarcome** : tissu conjonctif (mésenchymateux)

## 294 | Traitement des cancers : modalités, classes thérapeutiques
Q: Quelles sont les grandes modalités de traitement d'un cancer, et qui décide ?
A: **Chirurgie, radiothérapie, traitements médicaux** (chimiothérapie, thérapies ciblées, hormonothérapie, immunothérapie), isolés ou associés, avec les **soins de support dès le diagnostic**.
La décision est toujours prise en **RCP**.

Q: Les 3 types de radiothérapie ?
A: - **Externe** : accélérateur linéaire, source à distance ; la plus utilisée (conformationnelle, modulation d'intensité, stéréotaxie)
- **Curiethérapie** : sources radioactives au contact ou dans la tumeur (iridium 192) ; forte dose dans un très petit volume
- **Radiothérapie interne vectorisée** : médicament radiopharmaceutique ciblant la tumeur (tumeurs neuroendocrines, PSMA du cancer de prostate ; iode 131 du cancer de la thyroïde)

Q: Unité de dose et fractionnement classique en radiothérapie ?
A: Le **Gray** (1 Gy = 1 joule absorbé par kg). Fractionnement conventionnel : **2 Gy par séance**, 5 séances par semaine, ce qui laisse aux tissus sains le temps de réparer.

Q: Facteurs qui influencent l'effet des rayons ?
A: - **Radiosensibilité intrinsèque** (capacité de réparation)
- **Phase du cycle** : maximale en G2/M, minimale en S
- **Oxygène** : indispensable ; une cellule **hypoxique** demande 2,5 à 3 fois plus de dose
- **Facteur temps** : fractionnement et étalement

Q: Doses de tolérance et doses tumoricides : quelques repères ?
A: - Tolérance : **moelle épinière ≈ 45 Gy**, poumon entier ≈ 20 Gy
- Contrôle tumoral : séminome ≈ 30 Gy, Hodgkin ≈ 40 Gy, sein 50–60 Gy, gros cancer ORL 70–80 Gy ; glioblastome > 100 Gy (non atteignable)

Q: Effets stochastiques vs déterministes des rayonnements ?
A: - **Stochastiques** : probabilité croissante avec la dose, sans seuil (cancers radio-induits, effets génétiques)
- **Déterministes** : au-delà d'une **dose-seuil**, gravité croissante avec la dose (effets tissulaires)

Q: Effets précoces vs tardifs de la radiothérapie ?
A: - **Précoces** (pendant et jusqu'à ~6 mois, réversibles) : radiodermite, mucite, diarrhée, cystite, asthénie
- **Tardifs** (au-delà de 6 mois, souvent définitifs) : fibrose, sténoses, xérostomie, ostéoradionécrose, rectite radique, cancers radio-induits

Q: Les 3 principes de la chimiothérapie cytotoxique ?
A: 1. Chaque cycle tue une **fraction constante** des cellules tumorales
2. Relation **dose-effet** : doses élevées à intervalles courts (dose-intensité)
3. Hypothèse de **Goldie-Coldman** : des cellules résistantes existent d'emblée → **polychimiothérapie**
!: Pas de chimiothérapie sans **preuve histologique** (exception : certaines tumeurs germinales).

Q: Définir néoadjuvant, adjuvant, concomitant, séquentiel, palliatif.
A: - **Néoadjuvant** : avant la chirurgie (réduire la tumeur, traiter les micrométastases, rendre opérable)
- **Adjuvant** : après la chirurgie (réduire le risque de rechute)
- **Concomitant** : en même temps que la radiothérapie (effet radiosensibilisant : radiochimiothérapie)
- **Séquentiel** : l'un après l'autre
- **Palliatif** : maladie non guérissable ; objectif de contrôle et de qualité de vie
!: Curatif ≠ localisé : une tumeur germinale métastatique se guérit ; un glioblastome localisé ne se guérit pas.

Q: Bilan et mesures avant de débuter une chimiothérapie ?
A: - **ALD 30** (par le médecin traitant)
- **Voie veineuse centrale** : chambre implantable, ou PICC-line si traitement court
- État nutritionnel (poids, albumine), ECG, **échographie cardiaque** si anthracycline ou trastuzumab
- Ionogramme, créatinine, bilan hépatique, NFS
- **EFR** si bléomycine ; **βhCG** chez la femme non ménopausée
- **Préservation de la fertilité** (CECOS)
- Dose selon la **surface corporelle** (ou la clairance pour le carboplatine)

Q: Contre-indications habituelles à une cure de chimiothérapie ?
A: - **PNN < 1 G/L** ou **plaquettes < 100 G/L** (sauf urgence carcinologique)
- Infection en cours
- **PS > 2** (hors forte chance de réponse)
- 1er trimestre de grossesse, allaitement
- Contre-indications propres à la molécule (ex. clairance < 60 mL/min pour le cisplatine)

Q: Grandes familles de chimiothérapie et leur mécanisme ?
A: - **Alkylants** (cyclophosphamide, ifosfamide, nitroso-urées, témozolomide) et **sels de platine** (cisplatine, carboplatine, oxaliplatine) : adduits sur l'ADN
- **Inhibiteurs de topo-isomérase I** (irinotécan, topotécan) et **II** (anthracyclines, étoposide)
- **Antimétabolites** (5-FU, capécitabine, méthotrexate, gemcitabine) : bloquent la synthèse des bases
- **Poisons du fuseau** (taxanes, vinca-alcaloïdes) : bloquent la mitose

Q: Toxicités communes des chimiothérapies ?
A: Asthénie, **hématotoxicité** (neutropénie, anémie, thrombopénie ; nadir vers J7–J15), nausées et vomissements, alopécie, mucite, toxicité gonadique.

Q: Toxicités spécifiques : anthracyclines, cisplatine, oxaliplatine, taxanes ?
A: - **Anthracyclines** : **cardiotoxicité cumulative**, nécrose cutanée en cas d'extravasation, très émétisantes
- **Cisplatine** : **rein**, oreille (ototoxicité), neuropathie, très émétisant
- **Oxaliplatine** : neuropathie aiguë **au froid** et cumulative
- **Taxanes** : neuropathie, hypersensibilité, alopécie

Q: Toxicités spécifiques : irinotécan, cyclophosphamide/ifosfamide, bléomycine, 5-FU ?
A: - **Irinotécan** : diarrhée, syndrome cholinergique
- **Cyclophosphamide, ifosfamide** : **cystite hémorragique** (prévention par mesna), alopécie
- **Bléomycine** : **fibrose pulmonaire**
- **5-FU, capécitabine** : syndrome main-pied, mucite, diarrhée ; **dépister le déficit en DPD** (uracilémie) avant

Q: Neutropénie fébrile : définition et conduite à tenir ?
A: PNN < 0,5 G/L (ou attendus sous ce seuil) et T ≥ 38,3 °C une fois ou ≥ 38 °C pendant 1 h.
**Urgence** : hémocultures puis antibiothérapie probabiliste à large spectre active sur Pseudomonas **dans l'heure** si haut risque.

Q: Syndrome de lyse tumorale : définition, terrain, prévention ?
A: Destruction massive de cellules tumorales : au moins 2 anomalies parmi **hyperkaliémie, hyperuricémie, hyperphosphatémie, hypocalcémie**. Clinique : insuffisance rénale aiguë, troubles du rythme, convulsions.
Terrain : tumeurs **volumineuses ou très prolifératives** (hémopathies, tumeurs germinales).
Prévention : **hyperhydratation**, **rasburicase**.

Q: Thérapies ciblées : cibles et nomenclature des anticorps ?
A: Elles visent une voie de croissance (angiogenèse) ou une **mutation conductrice** (EGFR du poumon, BRAF V600 du mélanome).
- **Anticorps** (-mab) : -omab murin, -ximab chimérique, -zumab humanisé, -umab humain ; sur le récepteur (cétuximab → EGFR), le ligand (bévacizumab → VEGF) ou la dimérisation (pertuzumab → HER2)
- **Petites molécules** (-nib) : inhibiteurs de tyrosine kinase intracellulaires

Q: Toxicités des thérapies ciblées anti-HER2, anti-EGFR, anti-VEGF ?
A: - **Trastuzumab** : cardiotoxicité (FEVG)
- **Anti-EGFR** : éruption acnéiforme ; seulement si **RAS sauvage** (côlon)
- **Bévacizumab** : HTA, protéinurie, perforation digestive, hémorragies, retard de cicatrisation

Q: Principes de l'hormonothérapie ?
A: Empêcher la stimulation hormonale de tumeurs hormonosensibles (sein, prostate, endomètre) :
- **Baisser la production** : agonistes ou antagonistes de la LH-RH (castration médicale), castration chirurgicale ou radique, **anti-aromatases** (femme ménopausée)
- **Bloquer le récepteur** : tamoxifène, anti-androgènes
!: Agoniste de la LH-RH : pic initial de testostérone (« flare-up ») → anti-androgène associé au début.

Q: Tamoxifène vs anti-aromatases ?
A: - **Tamoxifène** (avant ou après la ménopause) : **maladie thromboembolique**, **cancer de l'endomètre**, bouffées de chaleur
- **Anti-aromatases** (après la ménopause) : **arthralgies**, **ostéoporose** (ostéodensitométrie)

Q: Principe de l'immunothérapie par inhibiteurs de points de contrôle ?
A: PD-1 et CTLA-4 sont des freins des lymphocytes T ; la tumeur les détourne (expression de **PD-L1**). Les anticorps **anti-PD-1** (nivolumab, pembrolizumab), **anti-PD-L1** (atézolizumab, durvalumab) et **anti-CTLA-4** (ipilimumab) lèvent ce frein.
Autres immunothérapies : anticorps bispécifiques, **CAR-T cells**.

Q: Toxicités de l'immunothérapie ?
A: **Auto-immunes** : colite, hépatite, thyroïdite, hypophysite, pneumopathie, dermatite, diabète, myocardite (rare et grave).
Traitement : **corticoïdes** et suspension selon le grade.

Q: Critères HAS d'une RCP ?
A: - Rattachée à un **réseau de cancérologie**
- Au moins **3 médecins de spécialités différentes**
- Tout dossier y passe : traitement initial, rechute, changement de ligne
- Un traitement standard peut débuter avant, mais le dossier est présenté ensuite
- Décision **tracée**, puis expliquée au patient (**PPS**)

Q: Fractionnement et étalement en radiothérapie : définitions et variantes ?
A: - **Fractionnement** : nombre de séances (classique : 2 Gy par jour)
- **Hyperfractionnement** (plus de fractions, plus petites) : traitements curatifs ; bifractionnement avec **au moins 6 h** entre 2 séances
- **Hypofractionnement** (moins de fractions, plus fortes) : traitements **palliatifs** (effet antalgique rapide), de plus en plus en curatif
- **Étalement** : durée totale ; le réduire (accélération) limite la repopulation tumorale
!: Augmenter la dose totale augmente la chance de stériliser la tumeur, dans la limite de la tolérance des tissus sains.

Q: Effets tardifs de la radiothérapie selon l'organe ?
A: - **Peau** : atrophie, sclérose, télangiectasies, radionécrose, cancers cutanés
- **Poumon** : fibrose ; **cœur** : péricardite constrictive, sténoses coronaires, troubles de conduction
- **Encéphale** : encéphalopathie radique (troubles cognitifs, démence), radionécrose ; **moelle** : myélite radique ; **nerfs** : plexite
- **Tube digestif** : sténoses, ulcérations ; **rectum** : rectite (rectorragies, sténose) ; **vessie** : cystite, atrophie
- **Rein** : néphropathie radique (HTA, insuffisance rénale) ; **ORL** : asialie, trismus, ostéoradionécrose ; **cristallin** : cataracte
!: Précoces : érythème, radiodermite, mucite, œdème cérébral (HTIC), signe de Lhermitte, œsophagite, diarrhée, cystite.

Q: Toxicités de chimiothérapie qui menacent le pronostic vital ?
A: - **Cœur** : spasme coronarien voire infarctus sous **5-FU** ; cardiomyopathie dilatée **cumulative** sous **anthracyclines**
- **Poumon** : fibrose sous **bléomycine** ; pneumopathie d'hypersensibilité sous **méthotrexate**
- **Rein** : insuffisance rénale tubulaire sous **méthotrexate** et **cisplatine**
- **Vessie** : cystite hémorragique sous **cyclophosphamide, ifosfamide**
- **Neurologique** : encéphalopathie sous **ifosfamide**
- **Anaphylaxie** : bléomycine, paclitaxel

Q: Déficit en DPD : conséquence et conduite ?
A: Le 5-FU est dégradé par la DPD : un **déficit complet** l'accumule → toxicité **mortelle** (contre-indication) ; un **déficit partiel** impose de **réduire la dose de moitié**. Dépistage **obligatoire** (uracilémie) avant 5-FU ou capécitabine depuis 2018.

Q: Voie veineuse pour la chimiothérapie : PICC-line ou chambre implantable ?
A: - **PICC-line** (cathéter central posé au pli du coude) si traitement de **moins de 3 mois**
- **Chambre implantable** au-delà
La voie centrale évite la toxicité veineuse et les nécroses par **extravasation**.

Q: Mécanisme des poisons du fuseau ?
A: Ils agissent sur les **microtubules** : les **vinca-alcaloïdes** (vinorelbine) et l'éribuline **empêchent la polymérisation** ; les **taxanes** (paclitaxel, docétaxel) **empêchent la dépolymérisation**.

Q: Qu'est-ce qu'un conjugué anticorps-médicament ?
A: Un anticorps monoclonal couplé à une **molécule cytotoxique** : l'anticorps amène la chimiothérapie spécifiquement aux cellules qui expriment sa cible (principe du « cheval de Troie »).

Q: Inhibiteurs de kinases : principes et limites ?
A: Petites molécules **orales** (suffixe -inib) qui entrent dans la cellule et bloquent le site de l'ATP de kinases (EGFR, ALK, BRAF, MEK, CDK4/6, mTOR…) ; certaines ciblent une protéine mutée (sotorasib : KRAS G12C).
Limites : **observance** (éducation nécessaire), apparition de **mutations de résistance**.

Q: Anti-androgènes et castration dans le cancer de la prostate ?
A: - **Agonistes de la LH-RH** : pic initial de testostérone (**flare-up**, dangereux si obstacle urinaire ou métastases vertébrales) → **anti-androgène associé** jusqu'au niveau de castration (testostérone **≤ 0,5 ng/mL**)
- **Antagonistes de la LH-RH** (dégarélix) : suppression immédiate, **sans flare-up**
- **Anti-androgènes** classiques (bicalutamide, cyprotérone) : bloquent le récepteur sans baisser la testostérone

Q: Hormonothérapies de nouvelle génération dans le cancer de la prostate ?
A: - **Enzalutamide, apalutamide, darolutamide** : anti-androgènes de très forte affinité
- **Abiratérone** : inhibe le CYP17 (synthèse des androgènes) → à associer à des **corticoïdes**
Toujours avec une **castration maintenue** ; indiquées dès la 1re ligne métastatique et à la résistance à la castration (remontée du PSA malgré une testostérone effondrée).

Q: Indications de l'hormonothérapie dans le cancer de la prostate ?
A: - Forme **localement avancée** non métastatique : associée à la **radiothérapie** (hormono-radiothérapie)
- Forme **métastatique** : seule ou avec radiothérapie, hormonothérapie de nouvelle génération ou chimiothérapie selon la gravité

Q: Effets indésirables de l'hormonothérapie du cancer de la prostate ?
A: Bouffées de chaleur, **gynécomastie**, prise de poids abdominale et **sarcopénie** (fatigue, chutes), arthromyalgies, troubles de l'humeur et cognitifs, **risque cardiovasculaire**, **ostéoporose**, baisse de la libido et de l'érection, **hyperglycémie** et insulinorésistance.

Q: Anti-œstrogènes et anti-aromatases : subtilités ?
A: - **Tamoxifène** (SERM) : antagoniste sur le sein, agoniste faible sur l'endomètre (cancer, MTEV) et sur l'**os** (protège de l'ostéoporose après la ménopause)
- **Fulvestrant** (SERD) : anti-œstrogène pur
- **Anti-aromatases** (anastrozole, létrozole, exémestane) : bloquent la synthèse périphérique d'œstrogènes ; **contre-indiquées seules avant la ménopause** (inefficaces sur l'ovaire)

Q: Prise en charge des toxicités de l'immunothérapie ?
A: Toxicités auto-immunes (endocriniennes : thyroïde, hypophyse ; digestives : colite, hépatite ; cutanées ; mais tout organe), surtout pendant l'induction mais parfois **retardées**.
**Diagnostic précoce**, **corticoïdes à forte dose** ± immunosuppresseur, avec les spécialistes d'organe et les internistes.

## 295 | Prise en charge d'un malade atteint de cancer à tous les stades
Q: Comment est organisée la cancérologie en France (grands repères) ?
A: - Parcours **pluridisciplinaire** : chirurgie, radiothérapie, oncologie médicale, soins de support, soins palliatifs
- **Plans Cancer** successifs depuis 2003, puis stratégie décennale de lutte contre les cancers
- **INCa** (Institut national du cancer), créé en 2005
!: Les soins palliatifs s'envisagent **tôt** dans les formes non curables, pas seulement en fin de vie.

Q: Les 4 temps du dispositif d'annonce ?
A: - **Médical** : annonce, proposition thérapeutique validée en RCP, remise du PPS
- **Soignant** : infirmière d'annonce ; écoute, reformulation, information sur les soins, orientation
- **Soins de support** : repérage des besoins (psychologue, assistante sociale, associations, précarité)
- **Médecine de ville** : médecin traitant informé en temps réel
!: Le patient sidéré retient peu de la première consultation : l'information doit être progressive et répétée.

Q: Qu'est-ce que le programme personnalisé de soins (PPS) ?
A: Document écrit, **remis au patient** au début de la prise en charge (et à chaque rechute), **validé en RCP**, détaillant les traitements prévus et leur calendrier, avec un volet soins de support et les contacts de l'équipe.

Q: Que faut-il évaluer systématiquement chez un patient atteint de cancer ?
A: En plus de l'examen et de l'imagerie tumorale :
- **Douleur** et consommation d'antalgiques
- **Poids**, appétit, signes de **dénutrition**
- **Performance status** (OMS/ECOG)
- Dimension psychologique et sociale

Q: Situations curative, intermédiaire et palliative : définitions ?
A: - **Curative** : cancer localisé accessible à un traitement local (chirurgie ± radiothérapie), ± traitement adjuvant
- **Intermédiaire** : maladie métastatique où une survie prolongée est possible (traitements médicaux ± ablation de métastases peu nombreuses)
- **Palliative** : maladie avancée ; priorité au confort et à la qualité de vie, les traitements antitumoraux servent surtout à contrôler les symptômes
!: Le rapport bénéfice/risque acceptable n'est pas le même dans ces trois situations.

Q: Comment évaluer une douleur en cancérologie, et quels mécanismes ?
A: Recherche **systématique** ; interrogatoire et auto-évaluation (**EVA**) ; caractère aigu ou chronique ; mécanisme ; retentissement (sommeil, humeur).
- **Nociceptive** (métastase osseuse), **neuropathique** (compression nerveuse), **mixte** (envahissement pariétal)
- Liée aux traitements : séquelles chirurgicales, neuropathie chimio-induite
- Céphalées d'HTIC, méningite carcinomateuse

Q: Que prescrire systématiquement avec un opioïde fort ?
A: Un **laxatif** (prévention de la constipation), un antiémétique si besoin, et une éducation à la reconnaissance du surdosage (somnolence, bradypnée ; antidote : naloxone).

Q: Définition des soins de support (INCa) ?
A: Ensemble des soins et soutiens nécessaires **tout au long de la maladie**, en plus des traitements spécifiques, pour la meilleure qualité de vie possible : douleur, nutrition, psychologie, social, activité physique adaptée, kinésithérapie, socio-esthétique, oncofertilité, soins palliatifs.
!: Besoins évalués dès l'annonce, puis régulièrement, quel que soit le lieu de soins.

Q: Nausées et vomissements chimio-induits : mécanismes et prévention selon le risque ?
A: - **Aigus** (< 24 h) : voie sérotoninergique → **anti-5HT3** (sétrons)
- **Retardés** : récepteurs NK1 → **anti-NK1** (les sétrons y sont peu efficaces)
- Les **corticoïdes** potentialisent les autres antiémétiques
Prévention :
- Risque élevé (anthracycline-cyclophosphamide, **cisplatine**) : anti-5HT3 + anti-NK1 + corticoïde
- Risque modéré (carboplatine, oxaliplatine) : anti-5HT3 + corticoïde
- Risque faible : métoclopramide ou anti-5HT3 seul

Q: Autres complications à prendre en charge en soins de support ?
A: Neutropénie (G-CSF selon le risque), anémie, mucite ou stomatite (bains de bouche, antalgiques), alopécie (casque réfrigérant, prothèse capillaire), fatigue (activité physique adaptée), toxicité cutanée, dénutrition ; proposer une **consultation d'oncofertilité**.

Q: Médecines complémentaires et alternatives : quels risques ?
A: Certaines aident à contrôler des symptômes (acupuncture pour les nausées). Risques :
- **Interactions** (millepertuis, inducteur enzymatique)
- **Jeûne** ou régimes restrictifs → dénutrition
- Abandon d'un traitement efficace, dérives sectaires
!: Acceptables en **complément**, jamais à la place du traitement.

Q: Phases du parcours de soins et intervenants ?
A: **Annonce → traitement → surveillance après traitement** (parfois diagnostic d'emblée palliatif ; une rechute métastatique est le plus souvent incurable).
- Hôpital : spécialistes d'organe, chirurgien, oncologue radiothérapeute, équipes douleur et soins palliatifs, IDE d'annonce, psychologue, diététicienne
- Ville : médecin traitant, IDE, HAD, réseaux de soins palliatifs

Q: Qu'est-ce que le programme personnalisé de l'après-cancer (PPAC) ?
A: Document remis **en fin de traitement** au patient et adressé au médecin traitant : calendrier de surveillance, prévention des séquelles, et volet social (retour à l'emploi, droits).

Q: Loi Claeys-Leonetti (2016) : points clés ?
A: - Refus de l'**obstination déraisonnable**
- **Directives anticipées** contraignantes (sauf urgence ou si manifestement inappropriées)
- **Personne de confiance**
- Droit à une **sédation profonde et continue** jusqu'au décès dans certaines situations

Q: Quelle obligation avant un traitement gonadotoxique ?
A: Informer et proposer la **préservation de la fertilité** (CECOS) : autoconservation de sperme, d'ovocytes ou de tissu ovarien ou testiculaire.

Q: Compression médullaire néoplasique : conduite à tenir ?
A: **Urgence** : corticoïdes à forte dose, **IRM de tout le rachis**, puis radiothérapie et/ou chirurgie de décompression après discussion rapide.

Q: Quelle prise en charge sociale pour un patient atteint de cancer ?
A: **ALD 30** (prise en charge à 100 %, demandée par le médecin traitant), assistante sociale, aménagement du travail (temps partiel thérapeutique), droit à l'oubli pour les emprunts.

Q: Co-antalgiques utiles dans la douleur cancéreuse ?
A: - **Corticoïdes** (~1 mg/kg/j de prednisone) : HTIC, douleurs de compression
- **AINS** : métastases osseuses (prudence chez ces patients fragiles)
- **Bisphosphonates, dénosumab** : préviennent les fractures et soulagent les douleurs osseuses
- **Antibiotiques** si surinfection tumorale (pelvis, ORL) ; topiques pour douleur neuropathique localisée
!: Penser aussi à la radiothérapie antalgique et à la radiologie interventionnelle (cimentoplastie, radiofréquence, embolisation) ; algologue si douleur complexe.

Q: Chronologie des cytopénies après chimiothérapie ?
A: - **Neutropénie** : nadir vers **J8** ; sévère si PNN **< 500/mm³** (risque de neutropénie fébrile)
- **Thrombopénie** : plus tardive (**après J10**), plus rare dans les tumeurs solides ; transfusion si plaquettes **< 20 000/mm³** ou saignement
- **Anémie** : dans les semaines suivantes, souvent multifactorielle (carence martiale, inflammation)

Q: Indications du G-CSF après chimiothérapie ?
A: - **Prophylaxie primaire** si risque de neutropénie fébrile **> 20 %** ; à discuter entre **10 et 20 %** selon le terrain (âge, comorbidités, isolement)
- **Prophylaxie secondaire** après une neutropénie < 500/mm³ ou une neutropénie fébrile au cycle précédent

Q: Anémie chimio-induite : conduite à tenir ?
A: 1. Rechercher et corriger une **carence martiale** (ferritine + CST ; en contexte inflammatoire : CST < 20 % avec ferritine élevée) → **fer IV** de préférence
2. **EPO** seulement sous chimiothérapie, si Hb **< 10 g/dL**, cible **12 g/dL** (risque thromboembolique)
3. **Transfusion** si anémie sévère (< 8 g/dL) ou mal tolérée
!: La tolérance clinique prime sur le chiffre.

Q: Fatigue chronique en cancérologie : causes à rechercher et prise en charge ?
A: Touche 50 à 80 % des patients. Rechercher : **anémie et carence martiale**, **dépression**, **hypothyroïdie** (fréquente après cancer du sein ou ORL), dénutrition, carence en vitamine D.
Souvent aucune cause : l'**activité physique adaptée** améliore nettement.

Q: Alopécie et mucite sous chimiothérapie : prévention ?
A: - **Alopécie** : **casque réfrigérant** pendant la séance ; prescrire une **prothèse capillaire** (remboursée)
- **Mucite** : hygiène bucco-dentaire, **soins dentaires avant** radiothérapie ORL, **bains de bouche bicarbonatés** ; antifongique local si surinfection, penser à l'**herpès**

Q: Toxicité cutanée des inhibiteurs de l'EGFR ?
A: **Éruption acnéiforme**, rash, xérose, irritation palmo-plantaire → **éducation thérapeutique** (produits de toilette doux, émollients), soins de support esthétiques.

Q: Préservation de la fertilité avant traitement d'un cancer ?
A: À proposer **avant tout traitement**, surtout chez l'enfant et l'adulte jeune sans enfant : congélation de **sperme**, d'ovocytes… Décision en **consultation d'oncofertilité** (chez la femme : selon cancer, âge, réserve ovarienne). Parfois impossible (urgence, état général altéré).

Q: Prévention tertiaire après un cancer ?
A: Dépister les **seconds cancers** et leurs facteurs de risque (**sevrage tabagique**), prévenir les complications iatrogènes, contrôler les facteurs de risque cardiovasculaire (activité physique, poids), adresser en **oncogénétique** si une histoire familiale apparaît.

Q: Quand arrêter les traitements anticancéreux actifs ?
A: - Espérance de vie **< 3 mois** (la chimiothérapie dégrade alors la qualité de vie et la survie)
- **Souhait** du patient
- État général **OMS 3 ou 4**
- Rapport bénéfice/risque défavorable, **inefficacité** des lignes antérieures
!: Les soins de support/palliatifs se proposent dès le diagnostic de maladie métastatique.

Q: Où peuvent être dispensés les soins palliatifs ?
A: - Dans le service habituel avec une **équipe mobile de soins palliatifs** (EMSP), ou des **lits identifiés**
- En **unité de soins palliatifs** (USP)
- À **domicile** (médecin traitant, réseaux ou équipes d'appui, **HAD**) si l'entourage le permet

## 297 | Cancer de l'enfant
Q: Épidémiologie des cancers de l'enfant ?
A: - Moins de **1 %** de tous les cancers : ≈ 2 500 cas par an de 0 à 18 ans en France (≈ 1 700 avant 15 ans, dont la moitié avant 5 ans)
- ≈ **40 % d'hémopathies**, 60 % de tumeurs solides
- Tumeurs **embryonnaires** fréquentes avant 5 ans, **pas de carcinomes**
- **Tumeurs cérébrales** : 1re cause de tumeur solide
!: Survie globale ≈ 80 % à 5 ans.

Q: Cancers de l'enfant par ordre de fréquence ?
A: 1. **Leucémies** (surtout LAL)
2. **Tumeurs du SNC**
3. **Lymphomes**
Puis neuroblastome, néphroblastome, sarcomes des tissus mous, tumeurs osseuses, rétinoblastome.

Q: Facteurs de risque et prédispositions des cancers de l'enfant ?
A: Surtout **sporadiques**. Facteurs connus : irradiation à forte dose, virus (**EBV** : Burkitt, nasopharynx, Hodgkin ; VIH ; VHB), traitements antérieurs (alkylants, inhibiteurs de topo-isomérase → leucémies ; immunosuppresseurs → lymphomes).
Moins de 10 % dans un **syndrome de prédisposition**, à évoquer devant : histoire familiale, cancer rare, cancers multiples, **anomalies associées** (dysmorphie, malformations, déficience intellectuelle, anomalies de croissance, de la peau ou de l'hématopoïèse).

Q: Signes devant faire évoquer une tumeur cérébrale chez l'enfant ?
A: - **HTIC** : céphalées (matinales), vomissements ; parfois signes trompeurs (vomissements isolés, douleurs abdominales, irritabilité, baisse scolaire)
- **Nourrisson** : **macrocéphalie évolutive** (reporter le PC sur la courbe), fontanelle bombée, régression psychomotrice, regard en coucher de soleil
- Sans HTIC : troubles visuels, atteinte des nerfs crâniens, ataxie, crises, déficit endocrinien central
→ **IRM cérébrale en urgence** devant tout signe neurologique anormal ou persistant.
!: Une hydrocéphalie aiguë révèle souvent une tumeur de fosse postérieure : urgence neurochirurgicale.

Q: Tumeurs abdominales de l'enfant : quelles sont les 3 principales causes ?
A: **Neuroblastome**, **néphroblastome** et **lymphome B de haut grade** (≈ 30 % chacun).
Évolution récente (quelques semaines), augmentation du volume abdominal, souvent sans altération de l'état général.

Q: Néphroblastome (tumeur de Wilms) : caractéristiques ?
A: Enfant **de moins de 5 ans**, tumeur **rénale** (parfois bilatérale), « signe de l'éperon » en imagerie, thrombus veineux possible. Signes : masse, **HTA**, hématurie. Associé à des syndromes impliquant WT1/WT2.
!: Palper avec douceur (risque de rupture). Chimiothérapie première, en général sans biopsie.

Q: Neuroblastome : caractéristiques ?
A: Souvent **avant 2 ans** ; dérivé de la chaîne sympathique et de la médullosurrénale ; refoule le rein, **calcifications**, infiltration possible du canal rachidien.
Signes : HTA, **compression médullaire**, métastases dans la moitié des cas (orbite → ecchymoses péri-orbitaires, peau, moelle, foie), syndromes paranéoplasiques (diarrhée, **opso-myoclonies**).
Bilan : **catécholamines urinaires**, scintigraphie **MIBG**. Associé à la NF1.

Q: Lymphome abdominal de l'enfant : caractéristiques ?
A: Garçon de 5–10 ans, **lymphome B de haut grade** (Burkitt), atteinte digestive et péritonéale, ascite ; peut se révéler par une **invagination intestinale aiguë**. Terrain : déficit immunitaire.

Q: Tumeurs thoraciques de l'enfant : où et quoi ?
A: Surtout **médiastinales** (les tumeurs pulmonaires primitives sont exceptionnelles) :
- **Médiastin antérieur et moyen** : **lymphomes**, tumeurs germinales → syndrome cave supérieur, compression des voies aériennes
- **Médiastin postérieur** : **neuroblastome** → signes de compression médullaire
- Paroi : sarcomes

Q: Signes devant faire évoquer une tumeur osseuse maligne chez l'enfant ?
A: Douleur osseuse **profonde, persistante**, progressivement **inflammatoire** (nocturne) ; parfois réveillée par un traumatisme banal ; tuméfaction, fracture pathologique, boiterie → **radiographie**.
- **Ostéosarcome** : adolescent, **métaphyse**, « près du genou, loin du coude »
- **Sarcome d'Ewing** : **diaphyse**, bassin, côtes, os plats
!: Ne pas étiqueter trop vite « entorse » ou « tendinite » une douleur qui dure.

Q: Leucocorie chez un jeune enfant : à quoi penser ?
A: **Rétinoblastome** jusqu'à preuve du contraire (gène RB1, formes héréditaires souvent bilatérales) → fond d'œil spécialisé rapide.

Q: Imagerie de première intention selon la localisation chez l'enfant ?
A: - **Cerveau** : **IRM cérébrale** (+ IRM médullaire pour les métastases leptoméningées)
- **Thorax** : radiographie, puis TDM ; IRM si médiastin postérieur ou signes neurologiques
- **Abdomen** : **échographie-doppler** d'abord, puis IRM ou TDM ; scintigraphie MIBG si neuroblastome ; TDM thoracique (métastases)
- **Os** : radiographie ± TDM, puis IRM (extension locale), TDM thoracique
- **Tissus mous** : échographie, puis IRM

## 298 | Tumeurs ORL
Q: Quelles sont les régions anatomiques des VADS ?
A: - **Fosses nasales** et **sinus** (maxillaires, frontaux, ethmoïdaux, sphénoïdaux)
- **Cavité buccale** : lèvres, gencives, langue mobile, joues, plancher, palais osseux (limite postérieure : V lingual, piliers antérieurs)
- **Pharynx** : nasopharynx (cavum), **oropharynx** (amygdales, base de langue, voile), **hypopharynx** (sinus piriformes)
- **Larynx** : étages sus-glottique, glottique, sous-glottique

Q: Localisation, histologie et facteurs de risque des cancers des VADS ?
A: - Cavité buccale, oropharynx, hypopharynx, larynx : **carcinome épidermoïde** ; alcool + tabac (synergie), mauvais état dentaire ; **HPV 16** pour l'oropharynx
- **Ethmoïde** : **adénocarcinome** ; poussières de **bois**, nickel, formaldéhyde, chrome (maladie professionnelle)
- **Nasopharynx** : **carcinome nasopharyngé** (ex-UCNT) ; **EBV** ; Maghreb, Asie du Sud-Est
- Sinus maxillaire : carcinome épidermoïde du sujet âgé
!: L'absence d'alcool et de tabac n'élimine pas un carcinome épidermoïde.

Q: Quelles localisations sont les plus fréquentes parmi les cancers des VADS ?
A: **Larynx** (30–35 %), **hypopharynx** (25–30 %), **cavité buccale** (20–25 %), **oropharynx** (10–15 %) ; sinus et cavum : moins de 1 % chacun.

Q: Lymphome des VADS : où, et à quoi penser ?
A: Les VADS sont la 2e localisation extraganglionnaire des lymphomes, après le tube digestif : surtout l'**anneau de Waldeyer** (amygdales, base de langue, cavum). À évoquer devant une **amygdale augmentée de volume** asymétrique sans intoxication.

Q: Cancers synchrones et métachrones : définition et conséquence ?
A: Sur terrain alcoolo-tabagique, d'autres cancers apparaissent en même temps (**synchrones**) ou plus tard (**métachrones**) : VADS, **œsophage**, **poumon**.
→ Les bilans initial et de suivi explorent toutes ces localisations.

Q: Lésions précancéreuses de la cavité buccale ?
A: **Leucoplasie**, **érythroplasie** (plus à risque), lichen plan buccal, chéilite, candidose chronique, papillomatose orale floride.

Q: Épidémiologie et pronostic des cancers des VADS ?
A: 4e cancer de l'homme en incidence (≈ 11 000 cas/an), plus rare chez la femme. Survie à 5 ans ≈ 35 % chez l'homme, ≈ 50 % chez la femme ; meilleure pour le **larynx** et les cancers **HPV-induits**.

Q: Signes d'appel d'un cancer de la cavité buccale et de l'oropharynx ?
A: - **Cavité buccale** : leucoplasie hétérogène persistante, ulcération indurée qui saigne au contact, douleur, mobilité dentaire, trismus ; adénopathies sous-mentales ou sous-angulo-mandibulaires
- **Oropharynx** : ulcération ou tuméfaction, **dysphagie, odynophagie, otalgie réflexe** ; une **adénopathie cervicale isolée** est souvent le premier signe

Q: Signes d'appel d'un cancer de l'hypopharynx, du larynx et du nasopharynx ?
A: - **Hypopharynx** : dysphagie, odynophagie, **otalgie réflexe**, adénopathie jugulo-carotidienne ; dysphonie si le larynx est envahi
- **Larynx glottique** : **dysphonie** précoce, peu d'adénopathies ; sus-glottique : dysphagie, adénopathies ; dyspnée si la tumeur est volumineuse
- **Nasopharynx** : **otite séreuse unilatérale** de l'adulte, obstruction nasale, épistaxis, adénopathie cervicale
!: Dysphonie de plus de 3 semaines chez un fumeur → examen du larynx.

Q: Bilan d'un cancer des VADS ?
A: - **Panendoscopie** des VADS sous anesthésie générale avec biopsies
- **TDM cervico-thoracique** (extension, ganglions, poumon, cancer synchrone) ; IRM pour la cavité buccale, l'oropharynx, le nasopharynx, l'ethmoïde
- **TEP-TDM** si atteinte ganglionnaire étendue, adénopathie sans primitif, et systématique pour le nasopharynx
- **Bilan dentaire** avant radiothérapie (soins, avulsions, gouttières fluorées à vie)

Q: Complications de la radiothérapie cervico-faciale ?
A: Mucite, **xérostomie**, **ostéoradionécrose** mandibulaire, fibrose, hypothyroïdie, caries.

Q: Intérêt de p16 dans un cancer de l'oropharynx ?
A: Marqueur indirect d'infection **HPV** : sujet plus jeune, souvent non fumeur, **meilleur pronostic**.

Q: Prévention des cancers des VADS ?
A: - **Primaire** : arrêt du tabac et de l'alcool, **vaccination HPV** des filles et des garçons, contrôle des expositions professionnelles
- **Secondaire** : surveillance dentaire régulière (lésions précancéreuses), dépistage des cancers nasosinusiens chez les travailleurs du bois
- **Tertiaire** : suivi après traitement

Q: Tumeurs des glandes salivaires accessoires et autres tumeurs rares des VADS ?
A: - Glandes salivaires accessoires : surtout **palais** et oropharynx ; **50 à 60 % malignes**
- **Papillome inversé** des sinus : bénin mais peut dégénérer en carcinome → exérèse et surveillance
- Rares : chondrome/chondrosarcome, sarcomes (souvent radio-induits), **mélanome muqueux**

Q: Signes d'un cancer de l'ethmoïde et du sinus maxillaire ?
A: - **Ethmoïde** : obstruction nasale **unilatérale**, **épistaxis**, rhinorrhée purulente, hyposmie, puis signes ophtalmologiques et neurologiques
- **Sinus maxillaire** : douleurs et **mobilité dentaires**, névralgie sous-orbitaire (V2), tableau de sinusite
!: Facteur de risque de l'adénocarcinome de l'ethmoïde : **poussières de bois** (exposition professionnelle ; dépistage chez les travailleurs du bois) ; cancer du cavum (UCNT) : **EBV**.

Q: Surveillance par imagerie après traitement d'un cancer des VADS ?
A: - Cavité buccale, oropharynx, larynx, hypopharynx : **scanner cervico-thoracique à 3 mois** (référence), puis **scanner thoracique low-dose annuel pendant 5 ans** (second cancer bronchique)
- Nasopharynx : **IRM à 3 mois** puis tous les 6 mois pendant au moins 3 ans
- Ethmoïde : IRM à 3 mois puis selon l'expert

## 299 | Tumeurs intracrâniennes
Q: Comment classer les tumeurs intracrâniennes ?
A: - **Primitive** (née d'un tissu intracrânien) ou **secondaire** (métastase)
- **Intra-axiale** (dans l'encéphale : cerveau, tronc, cervelet) ou **extra-axiale** (méninges, nerfs crâniens)
- **Bénigne** (circonscrite, lente) ou **maligne**
- **Sus-tentorielle** (~80 % chez l'adulte) ou **sous-tentorielle** (~20 %)

Q: Tumeurs intracrâniennes les plus fréquentes chez l'adulte ?
A: Par ordre décroissant : **métastases**, **gliomes**, **méningiomes**, **adénomes hypophysaires**.
!: Glioblastome = tumeur primitive maligne la plus fréquente. Métastases : poumon, sein, mélanome, rein, côlon.

Q: Méningiome : caractéristiques ?
A: Souvent **bénin** (grade 1), né des cellules arachnoïdiennes, **femme** de 50–70 ans.
IRM : extra-axial, bien limité, base d'implantation durale, **queue de comète**, prise de contraste homogène.
Favorisé par certains **progestatifs** (acétate de cyprotérone, chlormadinone, nomégestrol) → IRM et arrêt. Multiples dans la NF2.
Traitement : chirurgie si symptomatique ou évolutif.

Q: Adénome hypophysaire : modes de révélation et traitement ?
A: Sécrétant (prolactine, GH, ACTH, TSH…) ou non.
Révélation : **syndrome endocrinien** (hypersécrétion ou insuffisance), **syndrome de masse** (hémianopsie **bitemporale** par compression du chiasma), apoplexie.
Traitement : chirurgie, sauf **prolactinome → agonistes dopaminergiques** ; corriger les déficits.

Q: Gliomes de bas grade et glioblastome ?
A: - **Bas grade** : adulte jeune, souvent révélé par une **épilepsie**, évolution lente mais transformation maligne possible
- **Glioblastome** (grade 4) : prise de contraste **annulaire**, nécrose, œdème ; chirurgie puis **radiothérapie + témozolomide** (Stupp) ; médiane de survie ≈ 15 mois

Q: Autres tumeurs primitives : schwannome, épendymome, médulloblastome, hémangioblastome ?
A: - **Schwannome** : bénin, nerf **vestibulaire** (conduit auditif interne), NF2 si bilatéral
- **Épendymome** : intraventriculaire, enfant surtout
- **Médulloblastome** : embryonnaire malin, **vermis cérébelleux**, enfant ; dissémination dans le LCS → IRM de tout l'axe
- **Hémangioblastome** : vasculaire bénin, cervelet ; maladie de von Hippel-Lindau

Q: Syndrome d'hypertension intracrânienne : signes ?
A: - **Céphalées** inhabituelles, progressives, matinales ou de fin de nuit, aggravées par l'effort, soulagées par les vomissements
- **Vomissements** en jet
- **Paralysie du VI** (diplopie horizontale), sans valeur localisatrice
- Baisse visuelle, **œdème papillaire** bilatéral au fond d'œil
- Évolution : troubles de vigilance (Glasgow), engagement, décès

Q: Autres modes de révélation d'une tumeur cérébrale ?
A: - **Déficit focal** progressif, « en tache d'huile » : selon le lobe (frontal → hémiparésie, occipital → hémianopsie latérale homonyme, temporal dominant → aphasie)
- **Crise d'épilepsie** (toute 1re crise de l'adulte → imagerie)
- Troubles cognitifs ou du comportement (frontal)

Q: Imagerie d'une tumeur intracrânienne ?
A: - **En urgence** : TDM cérébrale sans puis avec injection (accessible, élimine un hématome)
- **Diagnostic et bilan préopératoire** : **IRM avec gadolinium** (nombre, siège intra/extra-axial, prise de contraste, œdème, effet de masse, hydrocéphalie)
!: Seule l'histologie donne un diagnostic de certitude.

Q: Métastase cérébrale révélatrice : quel bilan pour trouver le primitif ?
A: Examen cutané (**mélanome**), palpation des seins et des aires ganglionnaires, auscultation ; **TDM thoraco-abdomino-pelvienne** injectée, ± **TEP-TDM**, **mammographie** chez la femme.

Q: Deux urgences chez un patient porteur d'une tumeur cérébrale ?
A: - **HTIC** (tumeur volumineuse, œdème, hydrocéphalie, saignement) : surveiller la vigilance (Glasgow), risque d'engagement
- **État de mal épileptique** : crises prolongées ou répétées sans reprise de conscience ; risque d'hypoxie, de défaillance multiviscérale, de décès

Q: Traitement de l'HTIC et de l'épilepsie liées à une tumeur cérébrale ?
A: - **Œdème** : **corticoïdes** (± mannitol), action rapide mais transitoire
- **Tumeur volumineuse ou hémorragique** : chirurgie
- **Hydrocéphalie** : ventriculocisternostomie ou dérivation du LCS
- **Épilepsie** : pas d'antiépileptique préventif sans crise ; après une crise, molécule non inductrice (**lévétiracétam**, lacosamide)

Q: Signes d'engagement temporal et amygdalien ?
A: - **Temporal** : mydriase homolatérale (III), troubles de conscience, hémiplégie
- **Amygdales cérébelleuses** : torticolis, troubles respiratoires, arrêt cardio-respiratoire

Q: Gliomes selon le grade OMS : âge, imagerie, évolution ?
A: - **Grade 1** : < 20 ans, souvent sous-tentoriel, kystique et solide, prend le contraste ; **guéri par exérèse complète**
- **Grade 2** : 20–40 ans, sus-tentoriel, hypersignal T2 **sans prise de contraste** ; évolue inéluctablement vers l'anaplasie
- **Grade 3** : 30–50 ans, prise de contraste
- **Grade 4 (glioblastome)** : 60–70 ans, **nécrose** et prise de contraste hétérogène ; **protocole de Stupp** (radiochimiothérapie au témozolomide) ; survie médiane ~**15 mois**

Q: Facteurs pronostiques et biomarqueurs du glioblastome ?
A: Meilleur pronostic : **âge < 70 ans**, **Karnofsky > 70 %**, **qualité de l'exérèse**.
- **Mutation IDH** : glioblastome secondaire (transformation d'un bas grade, sujet plus jeune)
- **Méthylation du promoteur MGMT** : prédit la sensibilité à la chimiothérapie

Q: Métastases cérébrales : origines, imagerie, traitement ?
A: - Primitifs : **poumon, sein, mélanome** (et rein)
- IRM : lésions uniques ou multiples, jonction **cortico-sous-corticale**, prise de contraste **en cocarde**, **œdème** important ; hémorragiques dans le mélanome et le rein
- Traitement selon nombre, siège, taille, déficit : chirurgie, radiothérapie **stéréotaxique** ou pan-encéphalique, traitements systémiques

Q: Hémangioblastome et lymphome cérébral primitif : particularités ?
A: - **Hémangioblastome** : **cervelet** ou moelle, sporadique ou **Von Hippel-Lindau** ; kyste avec **nodule mural** qui prend le contraste ; parfois **polyglobulie**
- **Lymphome cérébral primitif** : lymphome B diffus à grandes cellules, > 60 ans ou **immunodéprimé** (VIH, greffe) ; lésions **périventriculaires**, souvent multiples, prise de contraste **homogène**

Q: Épilepsie et troubles endocriniens révélant une tumeur intracrânienne ?
A: - **Crises focales** (valeur localisatrice) ou généralisées ; plus fréquentes si tumeur **corticale** et lente (gliome de bas grade, méningiome)
- Région sellaire (adénome, craniopharyngiome) : **hypersécrétion** (prolactine, Cushing, acromégalie) ou **insuffisance** anté/post-hypophysaire (diabète insipide)

## 300 | Tumeurs du col utérin, tumeur du corps utérin
Q: Épidémiologie du cancer du col en France et dans le monde ?
A: - France : ≈ 3 000 cas et ≈ 1 100 décès par an (12e cancer de la femme)
- Monde : **4e cancer de la femme** (≈ 570 000 cas, ≈ 310 000 décès par an), surtout dans les pays sans dépistage

Q: Rôle de l'HPV dans le cancer du col ?
A: Cause **nécessaire mais non suffisante** : infection **persistante** par un HPV à haut risque (≈ 15 types, surtout **16 et 18**).
L'infection est très fréquente (> 90 % des personnes au cours de la vie), surtout dans les années suivant les premiers rapports, et le plus souvent transitoire.
Facteurs de risque d'infection : **nombre de partenaires** (principal), rapports précoces, absence de préservatif.

Q: Cofacteurs du cancer du col ?
A: **Tabac**, **immunodépression** (VIH, greffe), contraception œstroprogestative prolongée, multiparité, autres IST, et surtout **absence de dépistage**.

Q: Types histologiques des cancers du col ?
A: **Carcinome épidermoïde** (majoritaire), **adénocarcinome** (le plus souvent lié à l'HPV) ; plus rarement tumeurs neuroendocrines, sarcomes, mélanome, lymphome, métastases.

Q: Vaccination anti-HPV : intérêt et modalités ?
A: Très efficace contre les infections persistantes et les lésions précancéreuses dues aux types ciblés ; d'autant plus si elle est faite avant le début de la vie sexuelle.
Filles et garçons de **11 à 14 ans** : 2 doses à 6 mois d'intervalle (nonavalent) ; rattrapage de 15 à 19 ans.
!: Elle ne remplace pas le dépistage (types non couverts, infection antérieure). La couverture vaccinale reste insuffisante en France.

Q: Dépistage du col : rythme, et performances du frottis ?
A: - **25–29 ans** : cytologie à 25 ans, à 26 ans, puis tous les 3 ans
- **30–65 ans** : **test HPV** (3 ans après la dernière cytologie normale), puis tous les 5 ans si négatif ; un test HPV positif est complété par une cytologie (triage)
- Frottis : très **spécifique** (> 95 %) mais **peu sensible** (55–77 %), d'où la répétition ; seulement ~60 % des femmes sont dépistées
!: Le frottis est un test de **dépistage**, pas de diagnostic.

Q: Circonstances de découverte d'un cancer du col ?
A: - **Dépistage**
- Examen systématique : col rouge, irrégulier, qui saigne au contact
- **Métrorragies provoquées** (post-coïtales), puis spontanées ; leucorrhées rosées
- Formes évoluées : douleurs (névralgie crurale ou obturatrice), œdème des membres inférieurs, signes urinaires ou rectaux, douleur lombaire (compression urétérale), altération de l'état général

Q: Aspects cliniques du cancer du col à l'examen ?
A: - Forme asymptomatique : col normal ou zone rouge banale → **colposcopie**
- Forme **bourgeonnante**, fragile, qui saigne au contact
- Forme **ulcérée**, en cratère ; au toucher vaginal : indolore, **base indurée**, saigne au contact
- Pièges : cancer de l'**endocol** (col « en barillet »), femme **enceinte** (métrorragies banalisées → faire le frottis pendant la grossesse)

Q: Comment obtenir la preuve histologique et faire le bilan d'un cancer du col ?
A: - Col anormal : **biopsies** (sous colposcopie) ou **conisation**, pas de frottis (faux négatifs)
- **IRM pelvienne** (examen de référence) : taille, paramètres, ganglions pelviens et lombo-aortiques, dilatation urétérale
- **TEP-TDM** pour les formes localement avancées
- Stade **FIGO**

Q: Traitement d'un cancer du col localement avancé et des lésions précancéreuses ?
A: - Localement avancé : **radiochimiothérapie concomitante** (cisplatine) puis **curiethérapie**
- Lésion précancéreuse de haut grade (HSIL/CIN 2-3) : **conisation**

Q: Épidémiologie du cancer de l'endomètre ?
A: ≈ 8 000 cas par an, âge médian ≈ 69 ans, survie à 5 ans ≈ 73 % (souvent découvert tôt grâce aux métrorragies).

Q: Facteurs de risque et facteurs protecteurs du cancer de l'endomètre ?
A: Cause principale : **œstrogènes non compensés par un progestatif**.
- Risque : œstrogènes seuls, **tamoxifène**, **obésité**, HTA, **diabète**, puberté précoce, ménopause tardive, **SOPK**, pauciparité, **syndrome de Lynch**
- Protection : contraception **œstroprogestative**, DIU au lévonorgestrel, multiparité, puberté tardive

Q: Deux types histologiques de cancer de l'endomètre ?
A: - **Type 1** : adénocarcinome **endométrioïde**, hormonodépendant, le plus fréquent, meilleur pronostic
- **Type 2** : séreux papillaire, à cellules claires, carcinosarcome ; plus agressifs, bilan d'extension plus large
!: Classification moléculaire actuelle : POLE, dMMR, p53 anormal, sans profil spécifique.

Q: Circonstances de découverte d'un cancer de l'endomètre ?
A: **Métrorragies post-ménopausiques** (signe principal), ménorragies avant la ménopause, hydrorrhée, pyorrhée ; découverte fortuite (pièce d'hystérectomie, imagerie) ; frottis avec **cellules glandulaires atypiques (AGC)** après 45 ans → exploration endo-utérine.
!: Toute métrorragie post-ménopausique est un cancer de l'endomètre jusqu'à preuve du contraire.

Q: Examen clinique devant une suspicion de cancer de l'endomètre ?
A: - **Spéculum** : vérifier que le sang vient de la cavité utérine, éliminer une lésion du col ou du vagin
- **Toucher vaginal** : utérus souvent gros et mou ; surtout vérifier sa **mobilité** (fixité = extension aux paramètres)

Q: Démarche diagnostique devant des métrorragies post-ménopausiques ?
A: 1. **Échographie pelvienne endovaginale** : endomètre < 4 mm après la ménopause → cancer très improbable (excellente VPN) ; avant la ménopause, > 8 mm est anormal
2. **Biopsie d'endomètre** à la pipelle de Cornier ; si négative ou ininterprétable → hystéroscopie avec biopsies ou curetage
3. Cancer prouvé : **IRM pelvienne** (infiltration du myomètre, col, annexes, ganglions) ; bilan d'extension plus large si stade avancé ou type 2

Q: Traitement chirurgical du cancer de l'endomètre ?
A: **Hystérectomie totale + annexectomie bilatérale**, ± ganglion sentinelle selon le stade et le profil moléculaire.

Q: Conduite à tenir selon le résultat d'un frottis cervico-utérin ?
A: - **Non satisfaisant** : refaire dans 3 à 6 mois
- **Normal** : refaire à 3 ans (à 1 an si premier frottis)
- **ASC-US** : **test HPV** (ou double marquage p16/Ki67) → colposcopie si positif
- **LSIL** : colposcopie ou double marquage
- **ASC-H, HSIL**, suspicion d'invasion : **colposcopie** sans délai (avant 6 mois)
- **AGC** (glandulaire) : test HPV, colposcopie ± curetage endocervical ; **exploration de l'utérus après 45 ans**
!: Un frottis tous les 3 ans réduit le risque de cancer du col d'environ 90 %.

Q: Examen clinique d'un cancer du col avancé ?
A: **Spéculum** (extension vaginale), **toucher vaginal** (volume, mobilité, culs-de-sac), **toucher rectal** (infiltration des **paramètres**), toucher combiné (cloison recto-vaginale). Cystoscopie ou rectoscopie si doute d'extension à l'IRM.

Q: Biopsie de l'endomètre : quelles méthodes ?
A: - **Pipelle de Cornier** en consultation (si positive, évite l'anesthésie)
- Si négative ou ininterprétable : **hystéroscopie** avec **curetage biopsique** (visualise l'étendue et l'extension au col)

## 301 | Tumeurs du côlon et du rectum
Q: Types histologiques des polypes et tumeurs colorectales : lesquels peuvent dégénérer ?
A: - **Peuvent dégénérer** : **adénomes** (tubuleux 75 %, tubulo-villeux 20 %, villeux 5 %) et **lésions festonnées** (adénome festonné sessile, surtout du côlon droit)
- **Ne dégénèrent habituellement pas** : polypes **hyperplasiques**, polypes juvéniles, pseudo-polypes inflammatoires (MICI)
- Cancer : **adénocarcinome lieberkühnien** dans plus de 90 % des cas

Q: Lésions qui augmentent le risque de cancer colorectal ?
A: **Adénomes** (sporadiques ou dans une polypose, > 100 polypes), **lésions festonnées**, **MICI** avec atteinte colique ancienne.

Q: Polype vs polypose ?
A: - **Polype** : terme macroscopique (saillie de la muqueuse), plusieurs histologies possibles
- **Polypose** : très nombreux polypes ; la principale est la **PAF** (APC, autosomique dominante, < 1 % des CCR) : adénomes dès ~10 ans, risque de cancer > 70 % → **colectomie préventive** en fin d'adolescence, coloscopie annuelle dès 10 ans

Q: Filiation adénome-cancer : fréquence, durée, facteurs de risque de dégénérescence ?
A: 30–50 % des plus de 50 ans ont un adénome ; ~5 % dégénèrent, en ~**10 ans** (dysplasie de bas grade → haut grade → cancer).
Risque accru si : **taille > 1 cm**, **nombre > 5**, composante **villeuse**, **dysplasie de haut grade**, forme plane ou festonnée.

Q: Lecture d'un compte rendu anatomopathologique de cancer colorectal ?
A: - Type (adénocarcinome lieberkühnien) et **différenciation** (moins différencié = pire pronostic)
- Infiltration : Tis muqueuse, **T1** sous-muqueuse, **T2** musculeuse, **T3** sous-séreuse, **T4** franchit la séreuse
- Ganglions : **au moins 12** examinés ; emboles, engainements périnerveux

Q: Stades du cancer colorectal ?
A: - **I** : T1-T2 N0 M0
- **II** : T3-T4 N0 M0
- **III** : tout T, **N+**, M0
- **IV** : **métastases**

Q: Épidémiologie du cancer colorectal ?
A: 3e cancer (après sein et prostate), 1er cancer digestif : ≈ 47 000 cas et ≈ 17 000 décès par an ; ≈ 5 % de la population au cours de la vie ; âge moyen ≈ 70 ans, sex-ratio ≈ 1 ; **rectum dans 35 %** des cas.
!: Seulement ≈ 30 % de participation au dépistage ; 50 % permettrait de réduire la mortalité de 20 %.

Q: Facteurs de risque du cancer colorectal ?
A: - **Personnels** : antécédent d'**adénome** ou de cancer colorectal (le plus fort)
- **Familiaux** : CCR ou adénome > 1 cm chez un apparenté du 1er degré **avant 65 ans**
- **MICI** colique depuis plus de 20 ans
- **Prédisposition** : PAF, Lynch
- Mode de vie (rôle plus modeste) : sédentarité, surpoids, viande rouge, peu de fibres, tabac, alcool

Q: Niveaux de risque et dépistage du cancer colorectal ?
A: - **Moyen** (50–74 ans) : **test immunologique fécal (FIT) tous les 2 ans** ; positif → coloscopie
- **Élevé** (antécédent personnel ou familial, MICI, acromégalie) : **coloscopie**
- **Très élevé** (Lynch, PAF) : oncogénétique, coloscopies précoces et rapprochées

Q: Circonstances de découverte d'un cancer du côlon ?
A: - Modification récente du **transit**, douleurs du cadre colique
- **Anémie ferriprive** (côlon droit ++), rectorragies (gauche), méléna (droit)
- Urgences : **occlusion** (côlon gauche), perforation, fistule
- Masse, hépatomégalie métastatique, altération de l'état général
- Plus rarement : MTEV inexpliquée, **endocardite à Streptococcus gallolyticus (bovis)**, abcès hépatique
!: Cancer du rectum : rectorragies, **syndrome rectal** (ténesme, épreintes, faux besoins).

Q: Surveillance après résection d'adénomes ?
A: Coloscopie à un délai de **3 mois à 5 ans** selon le nombre, la taille, l'histologie (villeux, festonné), la dysplasie et la qualité de la préparation.
Cas le plus fréquent : moins de 3 adénomes, < 1 cm, sans dysplasie de haut grade, bonne préparation → **contrôle à 5 ans**.

Q: Quand rechercher un syndrome de Lynch devant un cancer colorectal ?
A: Le **statut MSI/dMMR** de la tumeur est recherché **systématiquement** (au minimum avant 70 ans, et dans toute forme métastatique). Une tumeur dMMR, une fois éliminée l'hyperméthylation de MLH1, mène à la **consultation d'oncogénétique**.
!: Le Lynch représente 3–5 % des CCR : c'est la prédisposition héréditaire la plus fréquente.

Q: Examen clinique devant un cancer colorectal ?
A: - Abdomen : masse (cæcum ++), **hépatomégalie** nodulaire, **ascite**, nodules de carcinose
- **Toucher rectal** : distance de la tumeur au sphincter (rectum) ; blindage pelvien (carcinose)
- Aires ganglionnaires (sus-claviculaire ; inguinale si très bas rectum)
- **État nutritionnel**, comorbidités

Q: Examens de première intention devant un cancer colorectal ?
A: - **Coloscopie complète** sous anesthésie avec **biopsies** (et recherche de lésions synchrones)
- **TDM thoraco-abdomino-pelvienne** injectée
- **Rectum** : + **IRM pelvienne**
- Biologie préanesthésique, albumine ; **ACE** (utile au suivi, pas au diagnostic)

Q: Examens de deuxième intention dans un cancer colorectal ?
A: - **IRM hépatique** si doute sur des métastases ou chirurgie hépatique envisagée
- **Écho-endoscopie** rectale pour une petite tumeur (résection endoscopique ?) ou si IRM impossible ; inutile si tumeur sténosante
- Autres imageries (os, cerveau) seulement sur signe d'appel

Q: Principes du traitement d'un cancer du côlon localisé ?
A: **Colectomie** avec marges d'au moins 5 cm et exérèse du mésocôlon (curage, ≥ 12 ganglions). Résection **endoscopique** pour les lésions très superficielles (Tis, T1 superficiel).
**Chimiothérapie adjuvante** (FOLFOX ou CAPOX) si **stade III** ; à discuter dans les stades II à haut risque.

Q: Principes du traitement d'un cancer du rectum localisé ?
A: - Tumeur localement avancée (**T3-T4 et/ou N+**) du moyen ou bas rectum : traitement **néoadjuvant** (radiochimiothérapie ou chimiothérapie + radiothérapie), décidé sur l'**IRM**
- Puis **exérèse totale du mésorectum** ; **amputation abdomino-périnéale** si le sphincter est envahi
- Chimiothérapie adjuvante si atteinte ganglionnaire

Q: Quelles analyses moléculaires dans un cancer colorectal métastatique ?
A: - **RAS** (KRAS/NRAS) : anti-EGFR seulement si RAS **sauvage**
- **BRAF** : mauvais pronostic, traitement ciblé spécifique
- **MSI/dMMR** : immunothérapie très efficace

Q: Signes révélateurs spécifiques d'un cancer du rectum ?
A: **Rectorragies** (trop souvent attribuées aux hémorroïdes), **syndrome rectal** (épreintes, ténesme, faux besoins), fausse diarrhée glaireuse alternant avec une constipation.

## 302 | Tumeurs cutanées, épithéliales et mélaniques
Q: Grandes familles de tumeurs cutanées malignes ?
A: - **Carcinomes** (épithéliaux, nés des kératinocytes) : **basocellulaire** et **épidermoïde**
- **Mélanome** : tumeur maligne des **mélanocytes**
- Tumeurs bénignes induites par les **HPV** : verrues, condylomes

Q: Verrues : types cliniques et HPV associés ?
A: - **Myrmécie** plantaire (HPV1) : profonde, **douloureuse** à la pression, anneau kératosique, points noirs (capillaires thrombosés)
- Verrue plantaire **en mosaïque** (HPV2) : superficielle, indolore
- **Verrue vulgaire** (HPV2) : exophytique, dos des mains et des doigts
- **Verrue plane** (HPV3) : petites papules lisses, visage et mains
Fréquentes (7–10 % de la population, pic à 10–14 ans), souvent spontanément régressives.

Q: Épidémiologie et facteurs de risque des carcinomes cutanés ?
A: - **Basocellulaire** : cancer le **plus fréquent** de tous (≈ 150/100 000/an)
- **Épidermoïde** : ≈ 30/100 000/an, 2 à 3 fois plus fréquent chez l'homme
Facteurs : **phototype clair** (I–II), âge, **exposition solaire** (chronique cumulée pour les deux ; intense et intermittente aussi pour le basocellulaire), **immunodépression** (greffés, VIH, hémopathies). Siège : zones photo-exposées (visage, dos des mains).

Q: Carcinome basocellulaire : clinique et évolution ?
A: Naît **en peau saine** (pas de lésion précancéreuse). **Perle** translucide ferme avec **télangiectasies**.
Formes : **nodulaire** (dont plan cicatriciel), **superficielle** (plaque du tronc à bordure perlée), **sclérodermiforme** (plaque blanche, dure, mal limitée) ; ulcération ou pigmentation possibles.
Malignité **locale**, extension lente, **métastases exceptionnelles** ; jamais sur les muqueuses.

Q: Carcinome épidermoïde cutané : clinique ?
A: Naît souvent sur une **lésion précancéreuse** : **kératose actinique** (petite tache rosée rugueuse des zones exposées), maladie de Bowen, lésions HPV, cicatrices chroniques.
Lésion **ulcérobourgeonnante et infiltrée** ; peut toucher les **muqueuses** (lèvre) ; risque de **métastases** ganglionnaires puis à distance.

Q: Facteurs de mauvais pronostic d'un carcinome épidermoïde cutané ?
A: Taille **> 2 cm**, siège **tempe, oreille, lèvre**, faible différenciation, épaisseur **> 3 mm**, **envahissement périnerveux**, **immunodépression**.
!: Basocellulaire de mauvais pronostic : visage périorificiel, > 2 cm, forme sclérodermiforme, récidive.

Q: Traitement des carcinomes cutanés ?
A: **Exérèse chirurgicale** avec marges :
- Basocellulaire : **4 à 10 mm**
- Épidermoïde : **5 à 10 mm**
Biopsie préalable si doute ou chirurgie complexe ; RCP pour les formes de mauvais pronostic ; **reprise** si l'exérèse est incomplète.

Q: Prévention des carcinomes cutanés ?
A: **Photoprotection** et traitement des lésions précancéreuses (kératoses actiniques, lésions HPV).

Q: Nævus : définitions et formes ?
A: - **Nævus commun acquis** (« grain de beauté ») : amas de mélanocytes, bénin, le plus fréquent ; chez une même personne, les nævus se ressemblent
- **Nævus congénital** (1 % des naissances) ; **géant** si diamètre projeté à l'âge adulte > 20 cm
- **Nævus bleu** (dermique profond), **nævus achromique**
Histoire naturelle : apparition vers 4–5 ans, augmentation jusqu'à 30 ans, régression après 60 ans.

Q: Risque de transformation d'un nævus en mélanome ?
A: **Très faible** pour un nævus commun ou un petit nævus congénital (< 1 pour 100 000). Plus élevé pour un **nævus congénital géant** (selon la taille, les lésions satellites, le siège médian).
!: Les microtraumatismes répétés ne transforment pas un nævus en mélanome.

Q: Diagnostics différentiels d'un nævus ?
A: Surtout le **mélanome**. Autres : kératose séborrhéique, histiocytofibrome, basocellulaire pigmenté, lentigo actinique, botriomycome, angiome thrombosé, hématome plantaire.

Q: Signes cliniques d'un mélanome ?
A: Examen de **tout le tégument**. Suspect si :
- Signe du **« vilain petit canard »** (lésion différente des autres)
- Règle **ABCDE** : **A**symétrie, **B**ords irréguliers, **C**ouleur inhomogène, **D**iamètre ≥ 6 mm, **É**volution
La dermoscopie améliore le dépistage.

Q: Comment confirmer un mélanome ?
A: **Exérèse complète** de la lésion pour histologie (pas de biopsie partielle).
Critères histopronostiques : **indice de Breslow** (épaisseur, le plus important), **ulcération** (péjorative), index mitotique.

Q: Types anatomocliniques de mélanome ?
A: - **Extension superficielle (SSM)** : 60–70 %, phase horizontale puis verticale
- **Nodulaire** : 15–20 %, vertical d'emblée, **mauvais pronostic**
- **Acral lentigineux** : paumes et plantes (5 %)
- **Dubreuilh** : visage du sujet âgé (héliodermie)
- **Muqueux** : rare

Q: Évolution d'un mélanome ?
A: Récidive locale, **métastases en transit** (entre la tumeur et le ganglion), **métastases ganglionnaires** régionales, puis à distance (**poumon, foie, cerveau**). Stades I-II sans atteinte ganglionnaire, III ganglionnaire ou en transit, IV métastatique.

Q: Facteurs de risque du mélanome ?
A: Phototype clair, **nombreux nævus** (> 50), nævus atypiques, nævus congénital géant, ATCD personnel ou familial, **expositions solaires intenses et intermittentes**, coups de soleil dans l'enfance.

Q: Marges d'exérèse d'un mélanome selon le Breslow ?
A: - In situ : 0,5 cm
- ≤ 1 mm : 1 cm
- 1,01–2 mm : 1 à 2 cm
- > 2 mm : 2 cm
Ganglion sentinelle si Breslow > 1 mm (ou > 0,8 mm avec ulcération).

Q: Quelle mutation rechercher dans un mélanome avancé ?
A: **BRAF V600** (~40–50 %) → anti-BRAF + anti-MEK. Sinon (ou aussi) : immunothérapie anti-PD1 ± anti-CTLA4.

Q: Prévention du mélanome ?
A: - **Primaire** : réduire l'exposition aux **UV** (heures chaudes, protection vestimentaire, pas de cabines de bronzage)
- **Secondaire** : dépistage précoce par l'examen de tout le tégument, éducation des soignants, du public et des sujets à risque

Q: Traitement des verrues ?
A: Bénignes, récidivantes, **régression spontanée** fréquente → traitement **non agressif**, à la demande : **kératolytiques** (acide salicylique, en protégeant la peau saine) ou **cryothérapie** à l'azote liquide. Pas de traitement antiviral spécifique.

Q: Phototypes de Fitzpatrick ?
A: - **I** : ne bronze jamais, coups de soleil constants (roux, éphélides)
- **II** : bronze difficilement, coups de soleil fréquents
- **III** : bronzage progressif, coups de soleil parfois
- **IV** : bronze facilement (peau mate)
- **V** : peau foncée ; **VI** : peau noire, pas de coup de soleil
!: Le mélanome naît de novo dans ~**80 %** des cas, pas sur un nævus.

Q: Formes cliniques du carcinome épidermoïde cutané et ses précurseurs ?
A: - Précurseurs : **kératoses actiniques** (zones exposées), lésions inflammatoires chroniques (radiodermite, ulcère de jambe, brûlure, chéilite, leucoplasie)
- **Maladie de Bowen** (in situ) : plaque érythémato-squameuse bien limitée
- **CE invasif** : tumeur croûteuse, indurée, ulcéro-végétante, qui grossit
Biopsie ; examen de toute la peau et des **aires ganglionnaires** ; bilan d'extension seulement si forme agressive, immunodéprimé ou signe d'extension.

Q: Facteurs pronostiques du mélanome selon le stade ?
A: - Localisé : **Breslow** et **ulcération**
- Stade III (ganglionnaire) : nombre et taille des ganglions, **rupture capsulaire**
- Stade IV : **LDH élevées**, forte masse tumorale (> 3 organes, > 3 métastases hépatiques), métastases cérébrales symptomatiques ou > 3

## 303 | Tumeurs de l'estomac
Q: Types de tumeurs de l'estomac ?
A: Surtout **bénignes** (polypes glandulo-kystiques, hyperplasiques, adénomateux).
Malignes :
- **Adénocarcinome** (le plus fréquent), proximal (cardia, fundus) ou distal (antre, pylore) ; statut **HER2, MSI, PD-L1** à préciser
- Plus rares et de meilleur pronostic : **tumeurs neuroendocrines**, **lymphome du MALT**, **GIST** (tumeur stromale)
- Métastases gastriques (sein en premier)

Q: Épidémiologie de l'adénocarcinome gastrique ?
A: ≈ 6 500 cas par an en France, **en diminution** ; âge moyen ≈ 70 ans ; formes du sujet jeune dans les prédispositions génétiques.

Q: Facteurs de risque environnementaux de l'adénocarcinome gastrique ?
A: - **Helicobacter pylori** : gastrite chronique atrophique → métaplasie → dysplasie ; responsable de 65–80 % des cas (moins pour le cardia) ; moins de 1 % des infectés feront un cancer
- Alimentation **salée** (nitrites), **tabac**, **EBV**

Q: Facteurs de risque individuels de l'adénocarcinome gastrique ?
A: - Antécédent de **gastrectomie partielle** (> 10 ans, reflux dans le moignon)
- Ulcère gastrique
- **Maladie de Biermer** (gastrite atrophique auto-immune)
- Prédispositions (cancer souvent avant 40 ans) : **Lynch**, **PAF**, **cancer gastrique diffus héréditaire (CDH1)**

Q: Classification de Lauren et carcinogenèse gastrique ?
A: - **Type intestinal** (glandulaire) : séquence gastrite chronique atrophique (H. pylori) → métaplasie intestinale → dysplasie → cancer ; favorisé par le sel, le tabac, le manque d'antioxydants
- **Type diffus** à cellules indépendantes en « **bague à chaton** » : mécanismes moins connus ; CDH1 dans les formes héréditaires

Q: Quand rechercher Helicobacter pylori dans le contexte du cancer gastrique ?
A: - Chez tout patient atteint d'**adénocarcinome gastrique** (biopsies non tumorales)
- Chez tous les **apparentés au 1er degré** d'un patient atteint d'adénocarcinome ou de **lymphome** gastrique : recherche et éradication

Q: Évolution et pronostic des tumeurs gastriques selon le type ?
A: - **Adénocarcinome** : survie à 5 ans ≈ 40 % après chirurgie ; médiane de 12–16 mois en cas de métastases
- **Tumeurs neuroendocrines** : souvent bien différenciées, lentes (Ki-67)
- **Lymphome du MALT** : peu agressif, l'**éradication d'H. pylori** suffit souvent
- **GIST** : agressivité selon la taille

Q: Circonstances de découverte d'un cancer de l'estomac ?
A: Souvent **asymptomatique**. Selon le siège :
- **Cardia** : dysphagie, régurgitations
- **Corps** : douleur épigastrique
- **Antre-pylore** : vomissements alimentaires (sténose)
- Partout : **hémorragie digestive**, **anémie ferriprive**
Signes d'évolution : altération de l'état général, **MTEV**, **ganglion de Troisier**, ascite, hépatomégalie.

Q: Examen clinique devant un cancer de l'estomac ?
A: Souvent **normal** si la tumeur est localisée. Rechercher : masse épigastrique, **hépatomégalie** nodulaire, **ascite**, nodules de carcinose, **ganglion de Troisier** (sus-claviculaire gauche), état nutritionnel, comorbidités.

Q: Place de la biologie dans le cancer de l'estomac ?
A: **Aucun examen biologique** n'aide au diagnostic (l'ACE n'a pas de valeur diagnostique). La biologie évalue le retentissement : NFS (anémie), **albumine** (nutrition), bilan hépatique, ionogramme, créatinine.

Q: Diagnostic et bilan d'extension d'un cancer de l'estomac ?
A: - **Endoscopie œso-gastro-duodénale** : **au moins une dizaine de biopsies** (berges de l'ulcère), plus des biopsies non tumorales pour H. pylori
- **TDM thoraco-abdomino-pelvienne** injectée (examen principal)
- Selon les cas : **cœlioscopie** (carcinose), **écho-endoscopie** (petite tumeur, lésion sous-muqueuse, suspicion de linite) ; autres imageries seulement sur signe d'appel

Q: Deux pièges diagnostiques du cancer de l'estomac ?
A: - **Ulcère d'aspect bénin** qui est en fait un cancer ulcéré : biopsies multiples des berges, et **contrôle endoscopique à 6–8 semaines** avec nouvelles biopsies
- **Linite gastrique** (cellules en bague à chaton infiltrant la paroi sous une muqueuse respectée) : biopsies superficielles souvent négatives ; gros plis rigides, estomac qui se distend mal ; écho-endoscopie ; mauvais pronostic, extension péritonéale fréquente

Q: Traitement d'un adénocarcinome gastrique localisé (≥ T2 ou N+) ?
A: **Chimiothérapie périopératoire** (FLOT) + **gastrectomie** avec curage D2. Résection endoscopique réservée aux lésions superficielles.

Q: Supplémentation indispensable après gastrectomie totale ?
A: **Vitamine B12** par voie parentérale **à vie** (plus fer et folates si besoin).

Q: Diagnostics différentiels des tumeurs gastriques malignes ?
A: - Autres cancers : **tumeur neuroendocrine**, **GIST** (musculeuse), **lymphome du MALT**, métastases (sein, rein : rares)
- Tumeurs bénignes : **polypes glandulo-kystiques** du fundus (sous **IPP** au long cours), polypes hyperplasiques, **adénomes** (précancéreux), maladie de Ménétrier
!: H. pylori est un carcinogène de classe 1 (OMS) ; forme familiale rare liée à **CDH1**.

## 304 | Tumeurs du foie, primitives et secondaires
Q: Lésions nodulaires du foie : quels grands groupes distinguer ?
A: - **Kystiques** : kyste biliaire simple (très fréquent, toujours bénin s'il est purement liquidien) ; infectieuses : abcès, kyste hydatique, échinococcose alvéolaire
- **Tumeurs solides bénignes** : hémangiome, hyperplasie nodulaire focale (HNF), adénome hépatocellulaire
- **Tumeurs malignes** : **métastases** (les plus fréquentes), **carcinome hépatocellulaire**, cholangiocarcinome
!: L'enjeu est de distinguer bénin et malin, puis primitif et secondaire.

Q: Sur quel terrain survient le CHC ?
A: Sur une **maladie chronique du foie dans ~90 %** des cas, le plus souvent au stade de **cirrhose** ou de fibrose avancée : **VHB**, **VHC**, **alcool**, **syndrome métabolique** (MASH).
!: Le VHB (intégration virale dans le génome) et le syndrome métabolique peuvent donner un CHC **sans cirrhose**.

Q: Risque de CHC chez le cirrhotique et facteurs qui l'augmentent ?
A: Incidence ≈ **2 à 5 % par an**. Facteurs : sexe masculin, âge, ancienneté de la cirrhose, VHB, association de plusieurs causes (alcool + VHC + syndrome métabolique), maladie non contrôlée.

Q: Dépistage du CHC ?
A: **Échographie hépatique tous les 6 mois** (± AFP) chez le cirrhotique (et certains porteurs du VHB), car le traitement peut être curatif si le CHC est découvert tôt.

Q: Comment les circonstances de découverte orientent-elles devant une lésion hépatique ?
A: - Cancer extra-hépatique connu → **métastase**
- Cirrhose ou fibrose avancée → **CHC**
- Cholangite sclérosante primitive → **cholangiocarcinome**
- Femme jeune sous contraception œstroprogestative, foie sain → **adénome hépatocellulaire**

Q: Imagerie d'une tumeur du foie ?
A: **TDM ou IRM multiphasique** (sans injection, temps artériel, portal et tardif) : caractérise la plupart des lésions. La **biopsie** est rarement nécessaire pour distinguer bénin et malin, mais parfois utile pour le traitement et le pronostic.
- **Hémangiome** : échographie ; si doute, IRM (hypersignal T2, prise de contraste **nodulaire périphérique centripète**)
- **HNF** : cicatrice centrale

Q: Quand peut-on porter le diagnostic de CHC sans biopsie ?
A: Chez un **cirrhotique**, nodule > 1 cm avec **hypervascularisation artérielle (wash-in)** et **lavage (wash-out)** au temps portal ou tardif en TDM ou IRM.

Q: Circonstances de découverte d'un CHC ?
A: - **Décompensation de cirrhose** (ascite, hémorragie digestive)
- **Syndrome tumoral** : hépatomégalie, douleur de l'hypochondre droit, ictère, altération de l'état général, **hémopéritoine**
- Découverte **fortuite** ou au **dépistage**
L'examen peut être normal ou montrer des signes de cirrhose.

Q: Tumeurs des voies biliaires : facteurs de risque et présentation ?
A: Presque toujours malignes : **cholangiocarcinome**.
- Facteurs : hépatopathie chronique (forme intrahépatique), **cholangite sclérosante primitive** (formes périhilaire et extrahépatique) ; mais la majorité survient **sans facteur identifié**
- Découverte souvent tardive : **ictère**, hépatomégalie, amaigrissement, douleur, fièvre ; parfois cholestase anictérique isolée

Q: Prise en charge des tumeurs bénignes du foie ?
A: - **Hémangiome** et **HNF** : ni traitement ni surveillance
- **Adénome** : **arrêt de la contraception œstroprogestative** ; surveillance ou **résection** à discuter en centre spécialisé (> 5 cm, homme : risque d'hémorragie et de transformation)

Q: Prise en charge des métastases hépatiques ?
A: Discussion en RCP ; dépend du **cancer primitif**. Le plus souvent traitement systémique (survie parfois prolongée : côlon, tumeurs neuroendocrines) ; **résection** ou destruction locale (radiofréquence, micro-ondes, stéréotaxie) à visée curative dans certains cas (CCR oligométastatique).

Q: Principes du traitement du CHC ?
A: Selon le stade (BCLC), la fonction hépatique et l'état général :
- Curatif : **transplantation** (critères de Milan : 1 nodule ≤ 5 cm ou 2–3 nodules ≤ 3 cm ; en France, score AFP), **résection**, **destruction percutanée**
- Palliatif : **chimioembolisation**, traitement systémique (immunothérapie + anti-angiogénique)

Q: Tumeurs du foie par ordre de fréquence ?
A: 1. **Hémangiome** (bénin)
2. **Métastase**
3. **CHC** (1er cancer primitif)
4. **Hyperplasie nodulaire focale**
5. **Adénome hépatocellulaire**
6. **Cholangiocarcinome** (2e cancer primitif, 7 à 8 fois moins fréquent que le CHC)
!: Tumeurs bénignes : presque toujours sur foie sain ; CHC sur hépatopathie chronique dans ~90 % des cas, cholangiocarcinome dans ~50 %.

Q: Hémangiome, HNF et adénome hépatique : ce qui les distingue ?
A: - **Hémangiome** (3–5 % de la population) : malformation vasculaire, **hyperéchogène** à l'écho ; ne dégénère jamais → ni traitement ni surveillance
- **HNF** : femme jeune ; **prise de contraste artérielle intense** + **cicatrice centrale** ; ne se complique jamais → ni traitement ni surveillance
- **Adénome** : femme sous **œstroprogestatifs** (75 % de femmes) ; risque de **transformation maligne** (plus élevé chez l'homme) ; biopsie ; > 10 adénomes = adénomatose

Q: Sémiologie en imagerie injectée des tumeurs du foie ?
A: - **CHC** : prise de contraste **artérielle** puis **lavage** (wash-out) portal/tardif, capsule
- **Cholangiocarcinome** : prise de contraste **progressive** jusqu'au temps tardif (fibrose)
- **HNF** : prise artérielle homogène, cicatrice centrale rehaussée tardivement
- **Métastase** : le plus souvent **hypodense au temps portal** (hypervasculaire si neuroendocrine)

Q: Métastases hépatiques : origine et quand biopsier ?
A: Primitifs : **digestifs** surtout, puis poumon, sein, neuroendocrines, mélanome. Révélatrices dans ~25 % des cas ; primitif introuvable dans < 10 %.
Biopsie si le cancer connu est **ancien (> 2–3 ans)** ou en cas de doute (cirrhose associée : penser au CHC).

Q: Dépistage du CHC en dehors de la cirrhose ?
A: Chez le porteur du **VHB sans cirrhose** : échographie semestrielle si ATCD familial au 1er degré de CHC, et selon l'âge et le sexe dans les autres cas.
!: Le dépistage continue après contrôle de la cause (ex. cirrhose guérie du VHC) ; l'AFP n'est pas diagnostique mais pronostique.

Q: Traitement du cholangiocarcinome ?
A: Seul traitement curatif : **résection chirurgicale**. Sinon : chimiothérapie ± immunothérapie, thérapies ciblées selon le profil moléculaire.
Facteurs de risque : hépatopathie chronique, **cholangite sclérosante**, lithiase intrahépatique, parasitoses biliaires.

## 305 | Tumeurs de l'œsophage
Q: Deux types histologiques de cancer de l'œsophage ?
A: - **Carcinome épidermoïde** : dégénérescence de la muqueuse malpighienne, tiers supérieur et moyen
- **Adénocarcinome** : sur une muqueuse glandulaire métaplasique du bas œsophage (**endobrachyœsophage**)
Les tumeurs de l'œsophage sont presque toujours malignes.

Q: Facteurs de risque du carcinome épidermoïde de l'œsophage ?
A: **Tabac et alcool** (principaux) ; plus tardivement : **œsophagite caustique**, irradiation médiastinale, **achalasie**.

Q: Facteurs de risque de l'adénocarcinome de l'œsophage ?
A: **RGO chronique compliqué d'endobrachyœsophage** (Barrett : métaplasie intestinale, chez 10–20 % des RGO chroniques), **surpoids** (IMC > 25), **sexe masculin**, tabac.
!: Barrett → dysplasie → cancer in situ → cancer invasif.

Q: Épidémiologie du cancer de l'œsophage ?
A: ≈ 5 500 cas par an, **3 hommes pour 1 femme** ; les épidermoïdes diminuent, les **adénocarcinomes augmentent fortement**.

Q: Circonstances de découverte d'un cancer de l'œsophage ?
A: - Asymptomatique : **endoscopie de surveillance** d'un endobrachyœsophage (tous les 2 à 5 ans selon sa longueur) ou de dépistage chez un sujet alcoolo-tabagique
- **Dysphagie progressive** (solides puis liquides) avec **amaigrissement**
- Plus rarement : **dysphonie** (nerf récurrent), **toux à la déglutition** (fistule œso-trachéale), douleur thoracique ou dorsale, **ganglion de Troisier**, hémorragie digestive, métastases

Q: Indications d'une endoscopie œso-gastro-duodénale ?
A: - **Toute dysphagie**
- Surveillance d'un endobrachyœsophage ; dépistage chez les sujets alcoolo-tabagiques
- Hématémèse, méléna, **anémie ferriprive**

Q: Bilan d'un cancer de l'œsophage ?
A: - **FOGD avec biopsies multiples** (une dizaine ; PD-L1, MSI pour les adénocarcinomes) ; coloration au lugol pour l'épidermoïde
- État général et **nutritionnel** (PS, perte de poids, albumine), fonctions rénale et hépatique, **cœur** (échographie) et **poumons** (EFR)
- **TDM thoraco-abdomino-pelvienne** (± cervicale), **TEP-TDM** avant traitement curatif, **écho-endoscopie** si petite lésion franchissable
- **Épidermoïde** : examen ORL et bronchoscopie (cancers synchrones)

Q: Principes du traitement d'un cancer de l'œsophage localisé ?
A: Traitement **néoadjuvant** (radiochimiothérapie ou chimiothérapie périopératoire) puis **œsophagectomie**. Épidermoïde : radiochimiothérapie exclusive possible.
!: Dénutrition fréquente : évaluation et support nutritionnel dès le diagnostic.

Q: Dysphagie : quels pièges ?
A: - Une dysphagie **paradoxale** (plus marquée pour les liquides) évoque plutôt un trouble moteur (achalasie)
- Un **transit baryté ne remplace pas** la fibroscopie
- Toute dysphagie, même sans amaigrissement, impose une exploration

## 306 | Tumeurs de l'ovaire
Q: Tumeurs fonctionnelles vs organiques de l'ovaire ?
A: - **Fonctionnelles** (dysfonctionnement hormonal) : kyste folliculaire (1re partie du cycle), kyste du corps jaune (2e partie) ; disparaissent spontanément au contrôle échographique
- **Organiques** : bénignes (le plus souvent), **frontières** (borderline) ou malignes, primitives ou secondaires

Q: Types histologiques des tumeurs ovariennes ?
A: - Bénignes : **épithéliales** (cystadénome séreux ou mucineux, endométriome), **germinales** (kyste dermoïde = tératome mature), **stromales** (fibrothécome)
- Malignes : **épithéliales (90 %)** — surtout **séreuses de haut grade**, puis mucineuses, endométrioïdes, à cellules claires ; **germinales et des cordons sexuels** (femme jeune : dysgerminome, tumeur de la granulosa…)
- **Métastases** (10 %) : digestives (**Krukenberg**, bilatérales mucineuses), sein

Q: Épidémiologie et pronostic du cancer de l'ovaire ?
A: 5–10 % des femmes auront une tumeur ovarienne (surtout bénigne).
Cancer épithélial : 8e cancer de la femme, 2e cancer gynécologique, **4e cause de décès** par cancer chez la femme ; surtout après la ménopause ; **3/4 diagnostiqués à un stade avancé** (FIGO IIIC-IV).
Survie à 5 ans ≈ 43 % (85 % au stade I, < 20 % aux stades avancés). ≈ **10 %** liés à une prédisposition génétique.

Q: Tumeurs frontières de l'ovaire : particularités ?
A: 10–20 % des tumeurs malignes, **un tiers avant 40 ans**, découvertes tôt, **excellent pronostic** (survie > 94 % à 10 ans), récidive invasive rare.

Q: Physiopathologie et modes d'extension du cancer de l'ovaire ?
A: - Hypothèses : traumatisme répété de l'ovulation ; origine **tubaire** (lésions précancéreuses du pavillon, **STIC**)
- Extension surtout **péritonéale** (passage rapide à une carcinose), lymphatique (pelvienne, lombo-aortique), rarement hématogène
!: Les cancers liés à **BRCA** surviennent avant 60 ans et sont plus chimiosensibles.

Q: Facteurs de risque du cancer de l'ovaire ?
A: - **Prédisposition génétique** (BRCA1/2, Lynch), antécédents personnels ou familiaux de cancer du sein
- **Période ovulatoire prolongée** : puberté précoce, ménopause tardive, nulliparité, 1re grossesse tardive
- Âge > 50 ans, obésité, infertilité et inducteurs de l'ovulation, THM œstrogénique, amiante, talc, tabac
!: En dehors de la génétique, ces facteurs pèsent peu (RR ≈ 2) : pas de dépistage possible.

Q: Facteurs protecteurs du cancer de l'ovaire ?
A: **Contraception œstroprogestative**, grossesses, allaitement, **ligature tubaire**, **salpingectomie**.

Q: Imagerie d'une masse ovarienne ?
A: - **Échographie pelvienne** (sus-pubienne puis endovaginale) en 1re intention
- Fonctionnel : uniloculaire, liquidien pur, femme non ménopausée
- Organique : cloison, paroi épaissie, contenu hétérogène
- **Malignité** : **végétations**, vascularisation au doppler, grande taille, **ascite**, adénopathies, masse associée
- **IRM** si masse indéterminée ou complexe ; **TDM** pour la carcinose ; TEP-TDM rarement

Q: Place de la cœlioscopie dans le bilan d'une masse ovarienne suspecte ?
A: Le cancer de l'ovaire n'est en général pas prouvé avant l'intervention : la **cœlioscopie** est l'élément clé.
- **Diagnostic histologique** : biopsies de carcinose, ou annexectomie et cytologie péritonéale
- **Évaluation de la carcinose** (score) pour juger la résécabilité
- **Stadification** FIGO
!: Jamais de ponction d'un kyste suspect.

Q: Exigences anatomopathologiques avant de traiter un cancer de l'ovaire ?
A: Diagnostic sur **biopsies** (pas sur cytologie), multiples ; préciser type histologique, **grade**, STIC, sites, cytologie péritonéale, ganglions, stade FIGO.
!: Une mutation BRCA somatique impose une **consultation d'oncogénétique**.

Q: Marqueurs sériques devant une masse ovarienne ?
A: - **CA 125** (± **HE4**, score ROMA selon le statut ménopausique)
- CA 19-9 et ACE si tumeur épithéliale (mucineuse, métastase digestive)
- **AFP, βhCG, LDH** chez la femme jeune (tumeur germinale) ; inhibine B et AMH (granulosa)
!: Pas de CA 125 en dépistage ni sans masse ovarienne ; il ne suffit pas à juger la résécabilité.

Q: Principes du traitement d'un cancer de l'ovaire avancé ?
A: **Chirurgie de cytoréduction complète** (résidu nul), d'emblée ou après chimiothérapie, + **carboplatine-paclitaxel** ; maintenance par **anti-PARP** si BRCA muté ou HRD, ± bevacizumab.

Q: Qui orienter en oncogénétique ?
A: **Toute patiente** atteinte d'un cancer épithélial de l'ovaire (non mucineux, non borderline), **quel que soit l'âge**.

Q: Risque de cancer de l'ovaire selon la prédisposition génétique ?
A: - **BRCA1** : ~**40 %**
- **BRCA2** : ~**10 à 20 %**
- **Syndrome de Lynch** (gènes MMR) : ~**10 %**
Facteurs protecteurs : contraception orale, grossesse, allaitement, ligature tubaire, **salpingectomie**.

Q: Masse ovarienne : apport de l'IRM, du scanner et suivi par CA 125 ?
A: **Échographie** pelvienne en 1re intention ; **IRM** si masse indéterminée (classification **O-RADS**) ; **scanner TAP injecté** pour l'extension et la résécabilité d'une carcinose ; TEP-FDG en option dans les stades avancés.
Suivi : CA 125 (si élevé initialement) tous les 4 mois pendant 2 ans, puis tous les 6 mois pendant 3 ans, puis chaque année.

## 307 | Tumeurs des os primitives et secondaires
Q: Familles de tumeurs osseuses ?
A: - **Primitives** : bénignes ou malignes
- **Secondaires** : métastases osseuses (de loin les tumeurs malignes osseuses les plus fréquentes chez l'adulte)

Q: Circonstances de découverte d'une tumeur osseuse ?
A: **Douleur osseuse**, tuméfaction, **fracture pathologique**, signes neurologiques (radiculalgie, **compression médullaire**), **hypercalcémie**, découverte sur une imagerie.

Q: Douleur et clinique : qu'est-ce qui oriente vers une tumeur maligne ?
A: Douleur **inflammatoire** d'intensité croissante (une tumeur bénigne donne plutôt une douleur mécanique), altération de l'état général.
Au rachis : syndrome rachidien, **syndrome lésionnel** (douleur en hémiceinture, radiculaire), **syndrome sous-lésionnel** (pyramidal, queue de cheval) → urgence.

Q: Bilan biologique devant une suspicion de tumeur osseuse ?
A: CRP (inflammation), **NFS** (envahissement médullaire : anémie, cytopénies), **calcémie**, **électrophorèse des protéines** (éliminer un **myélome**) ; PSA chez l'homme.

Q: Imagerie devant une suspicion de tumeur osseuse ?
A: - **Radiographies** (face, profil) pour les membres ; **TDM** pour le squelette axial (rachis, bassin) ou si la radio est peu parlante, et pour juger la stabilité rachidienne
- **IRM** : os et parties molles, extension, moelle
Critères d'**agressivité** : bords flous ou aspect mité, zone de transition floue, corticale détruite, réaction périostée interrompue (spicules, éperon de Codman), envahissement des parties molles.
!: Une lésion agressive n'est pas forcément maligne, mais elle justifie une biopsie.

Q: Suspicion de tumeur osseuse maligne primitive : comment l'orienter ?
A: Discussion en **RCP**, adressage en **centre spécialisé** ; **biopsie** par une voie définie avec le chirurgien qui opérera (le trajet sera réséqué).

Q: Cancers les plus souvent responsables de métastases osseuses, et circonstances de découverte ?
A: **Sein, prostate, poumon, rein, thyroïde**.
Découverte : métastase révélatrice, bilan d'hypercalcémie, bilan d'extension initial, suivi du cancer. Siège le plus fréquent : **rachis**.

Q: Métastase osseuse inaugurale : comment rechercher le primitif ?
A: - Interrogatoire (toux, hématurie, tabac, antécédents)
- Examen : **seins, thyroïde**, foie, fosses lombaires, aires ganglionnaires, peau, **testicules**, **touchers pelviens**
- **PSA** chez l'homme
- Aspect : **condensante** chez l'homme → prostate ; **lytique pure** → rein, poumon, thyroïde, sein ; mixte → sein, poumon
- Radiographie thoracique, **mammographie**, **TDM TAP** et/ou **TEP-TDM**
- **Biopsie osseuse** : confirme la malignité et oriente vers le primitif (IHC)

Q: Complications des métastases osseuses ?
A: Douleur, **fracture pathologique**, **compression médullaire**, **hypercalcémie**.

Q: Précautions avant bisphosphonate ou dénosumab ?
A: **Bilan dentaire** (ostéonécrose de la mâchoire), supplémentation en calcium et vitamine D ; surveiller la calcémie (hypocalcémie sous dénosumab) et la fonction rénale (bisphosphonates).

Q: Ostéosarcome vs Ewing vs chondrosarcome ?
A: - **Ostéosarcome** : adolescent, métaphyse autour du genou, aspect en « feu d'herbe », éperon de Codman
- **Ewing** : enfant ou adolescent, diaphyse, « bulbe d'oignon », t(11;22) EWSR1-FLI1
- **Chondrosarcome** : adulte > 40 ans, bassin, fémur proximal

Q: Fracture vertébrale : arguments radiologiques de malignité ?
A: Siège **au-dessus de T5**, **ostéolyse** corticale ou spongieuse, **pédicule non visible** (« vertèbre borgne »), fracture asymétrique, **bombement ou rupture du mur postérieur**, trame osseuse hétérogène.

Q: Imagerie de 2e intention d'une tumeur osseuse ?
A: - **IRM** du segment : extension médullaire et aux parties molles ; au rachis, lésions multiples et extension dans le **canal rachidien** (risque de compression médullaire)
- **IRM corps entier**, scintigraphie, et surtout **TEP-FDG** (référence du bilan d'extension d'une tumeur primitive maligne) pour la multifocalité

## 308 | Tumeurs du pancréas
Q: Deux principaux types de tumeurs malignes du pancréas ?
A: - **Adénocarcinome** canalaire (exocrine) : **90 %**
- **Tumeurs neuroendocrines** : rares, le plus souvent **non sécrétantes**, parfois sécrétantes (insuline, gastrine, glucagon…)

Q: Épidémiologie de l'adénocarcinome du pancréas ?
A: En **forte augmentation** (≈ 14 000 cas par an en France), 60–70 ans, autant d'hommes que de femmes.
Pronostic très sombre : survie à 5 ans **5 à 10 %** tous stades confondus.

Q: Facteurs de risque de l'adénocarcinome du pancréas ?
A: - **Tabac** : seul facteur exogène clairement établi
- **Diabète de type 2 ancien**, **obésité**
- **Pancréatite chronique** (alcoolique : ≈ 5 % à 20 ans ; héréditaire PRSS1 : ≈ 40 % à 50 ans)
- **Héréditaires** : formes familiales, BRCA2, Lynch, CDKN2A, Peutz-Jeghers → consultation d'oncogénétique
- **TIPMP**
!: Un diabète **récent** (< 2 ans) n'est pas une cause mais peut **révéler** le cancer.

Q: Signes généraux d'une tumeur du pancréas ?
A: Altération de l'état général, **amaigrissement** souvent important, **déséquilibre d'un diabète**, **thrombose veineuse** ou embolie pulmonaire (après 50 ans, une TVP inexpliquée fait chercher un cancer).

Q: Signes selon le siège : tête vs corps et queue ?
A: - **Tête** : **ictère** progressif **sans fièvre**, selles décolorées, prurit, **grosse vésicule** palpable (Courvoisier-Terrier), parfois obstruction duodénale
- **Corps et queue** : **douleur épigastrique transfixiante**, insomniante, intense (morphiniques), douleur dorsale ; tardivement occlusion par carcinose

Q: Tumeurs neuroendocrines sécrétantes du pancréas : exemples ?
A: - **Gastrinome** : syndrome de **Zollinger-Ellison** (ulcères multiples, diarrhée)
- **Insulinome** : **hypoglycémies**
- Glucagonome : érythème nécrolytique migrateur, diabète

Q: Place de la biologie et du CA 19-9 dans le cancer du pancréas ?
A: Aucun examen biologique n'est nécessaire au diagnostic. Le **CA 19-9** n'est pas un outil diagnostique, sauf si l'histologie est impossible (biopsie écho-endoscopique négative) : un CA 19-9 > 10 fois la normale **sans cholestase** permet alors de retenir le diagnostic.
Bilan préthérapeutique : NFS, ionogramme, créatinine, bilan hépatique, albumine et préalbumine.
!: Le CA 19-9 est faussement élevé en cas de cholestase.

Q: Imagerie d'une tumeur du pancréas ?
A: - **TDM thoraco-abdomino-pelvienne injectée** (référence) : masse hypodense mal limitée, **dilatation du canal pancréatique** (et des voies biliaires : dilatation **bicanalaire**) ; rapports vasculaires ; métastases
- **Écho-endoscopie avec ponction** pour la preuve histologique (non indispensable si chirurgie d'emblée)
- Échographie en 1re intention devant une douleur ou un ictère ; **IRM** si doute ou lésion isodense

Q: Lésions kystiques du pancréas ?
A: Souvent découvertes fortuitement (IRM, écho-endoscopie).
- **Pseudokyste** : le plus fréquent, complique une pancréatite, bénin
- **TIPMP** : canal principal et/ou canaux secondaires ; découverte fortuite, pancréatite, ictère ; **TIPMP du canal principal = risque de dégénérescence très élevé**

Q: Seul traitement curatif de l'adénocarcinome et fréquence ?
A: La **chirurgie** (duodénopancréatectomie céphalique si tête), possible chez seulement **15–20 %** des patients, suivie de **chimiothérapie adjuvante** (FOLFIRINOX modifié, 6 mois).
!: Drainage biliaire préopératoire seulement si angiocholite, ictère très intense ou traitement néoadjuvant.

Q: Lésions précancéreuses et formes familiales du cancer du pancréas ?
A: - Précancéreuses : **TIPMP** (tumeurs intracanalaires papillaires mucineuses) et **cystadénome mucineux**
- Risque × 3 à 6 avec un apparenté au 1er degré atteint, × 32 avec deux → **oncogénétique**
- Tumeurs neuroendocrines : 75 % **non sécrétantes** ; parfois dans une **NEM 1** ; classées selon la différenciation et le **Ki67**

Q: Examens complémentaires selon la situation d'un cancer du pancréas ?
A: - Doute diagnostique ou non opérable d'emblée : **écho-endoscopie avec biopsie**
- Métastatique : **biopsie hépatique** d'une métastase avant chimiothérapie
- Résécable : **IRM hépatique** (métastases dans ~15 % des cas malgré un scanner normal)
- Ictère par tumeur de la tête : **CPRE avec prothèse biliaire**

## 309 | Tumeurs du poumon, primitives et secondaires
Q: Types histologiques des cancers bronchopulmonaires ?
A: - **Non à petites cellules** (~85 %) : **adénocarcinome** (le plus fréquent), **carcinome épidermoïde**, carcinome à grandes cellules
- **À petites cellules** (~15 %) : neuroendocrine
- **Métastases pulmonaires** : fréquentes (« lâcher de ballons »)

Q: Épidémiologie du cancer du poumon ?
A: ≈ 46 000 cas par an en France ; **1re cause de décès par cancer** (≈ 33 000 décès, 20 % des décès par cancer) en France et dans le monde.
Survie à 5 ans ≈ **17 %** ; **60–75 %** découverts à un stade localement avancé ou métastatique. En baisse chez l'homme, **en hausse chez la femme** (suit le tabagisme).

Q: Tabac et cancer du poumon : quelles notions clés ?
A: Responsable d'environ **85 %** des cas (actif et passif). Le risque dépend surtout de la **durée** du tabagisme (et de sa précocité), plus que de la quantité. Il baisse à l'arrêt mais ne revient jamais à celui d'un non-fumeur.

Q: Autres facteurs de risque du cancer du poumon ?
A: - **Professionnels** : **amiante**, silice, HAP, diesel (→ maladie professionnelle)
- **Environnementaux** : **radon**, pollution (particules fines)
- **Personnels** : prédisposition familiale, **BPCO**, fibrose pulmonaire, antécédent de cancer du poumon ; cannabis
!: Amiante + tabac : effet multiplicatif.

Q: Signes devant faire évoquer un cancer du poumon ?
A: - Généraux : asthénie, anorexie, amaigrissement
- Respiratoires : toux persistante ou modifiée, **hémoptysie**, dyspnée, pneumopathie récidivante dans le même territoire, wheezing localisé
- Locorégionaux : **syndrome cave supérieur**, dysphagie, **dysphonie** (récurrent gauche), paralysie phrénique, douleur ou épanchement pleural, douleur pariétale, **Pancoast-Tobias**
- Métastases (cerveau, os, peau, foie), **MTEV**

Q: Syndromes paranéoplasiques du cancer du poumon ?
A: - **SIADH** (hyponatrémie), **Cushing** paranéoplasique — surtout petites cellules
- Neurologiques : **Lambert-Eaton**, neuropathie, encéphalite limbique
- **Ostéoarthropathie hypertrophiante** : hippocratisme digital, œdème douloureux des extrémités
- Hypercalcémie (PTHrp, épidermoïde)

Q: Syndrome de Pancoast-Tobias ?
A: Tumeur de l'**apex** : névralgie cervico-brachiale C8-T1 + **syndrome de Claude Bernard-Horner** (ptosis, myosis, énophtalmie) + lyse costale.

Q: Stadification du cancer du poumon et ses 3 situations ?
A: TNM (pour les cancers non à petites cellules), à partir de la clinique, de la fibroscopie, des ponctions et de l'imagerie :
- **Localisé** : stades I–II
- **Localement avancé** : stade III
- **Métastatique** : stade IV

Q: Particularités du cancer à petites cellules ?
A: Neuroendocrine, très **lié au tabac**, souvent **paranéoplasique**, évolution **rapide**, souvent métastatique au diagnostic.
Chimiothérapie **en urgence** (doublet à base de platine, + immunothérapie si métastatique) : très chimiosensible au début, puis rechutes et chimiorésistance.

Q: Place de chaque examen d'imagerie dans le cancer du poumon ?
A: - **Radiographie** : souvent faite, mais **normale n'élimine rien**
- **TDM thoracique injectée** : indispensable (lésion, guidage du prélèvement, T et N) ; avec l'**abdomen supérieur** (foie, surrénales)
- **IRM cérébrale** (systématique avant traitement curatif ; TDM si IRM impossible)
- **TEP-TDM** avant tout traitement curatif (ganglions, métastases)

Q: Comment obtenir la preuve histologique d'un cancer bronchique ?
A: - Tumeur **proximale** : **fibroscopie bronchique** avec biopsies
- Tumeur **distale** : **ponction transpariétale** sous scanner (ou échographie si contact pleural)
- Sinon : thoracoscopie chirurgicale
- **Ganglions** médiastinaux : ponction sous **écho-endoscopie bronchique** (EBUS), médiastinoscopie
- Ou biopsie d'une **métastase** accessible

Q: Quelles analyses complémentaires sur le prélèvement d'un cancer bronchique ?
A: - **PD-L1** en immunohistochimie (immunothérapie)
- Altérations moléculaires (non épidermoïdes surtout) : **EGFR, ALK, ROS1, KRAS G12C, BRAF, MET, RET, NTRK, HER2** → thérapies ciblées

Q: Principes du traitement d'un cancer non à petites cellules selon le stade ?
A: Décision en RCP selon histologie, **résécabilité** et **opérabilité** (EFR : VEMS, DLCO ; état général).
- **Stades I–II** : **chirurgie** (lobectomie + curage) ± traitement systémique ; **radiothérapie stéréotaxique** si inopérable
- **Stade III** : traitement **multimodal** (radiochimiothérapie puis immunothérapie, ou chirurgie + systémique)
- **Stade IV** : traitement **systémique** (thérapie ciblée si altération, sinon immunothérapie ± chimiothérapie)

Q: Marqueurs immunohistochimiques des cancers bronchiques ?
A: - **Adénocarcinome** (le plus fréquent, périphérique) : **TTF1**
- **Carcinome épidermoïde** (proximal) : **p40**
- **Petites cellules** (~15 %, proximal, médiastinal) : marqueurs **neuroendocrines** (CD56, synaptophysine)

Q: Indications de la TEP-FDG dans le cancer du poumon ?
A: - **Bilan d'extension**, surtout **médiastinal**, chez un patient candidat à un traitement local (forte valeur prédictive négative)
- Caractériser un **nodule ≥ 8 mm**
!: Bilan cérébral par **IRM** de préférence au scanner.

Q: Traitement du cancer à petites cellules ?
A: - **Localisé au thorax** : **radiochimiothérapie**
- **Métastatique** : traitement **systémique** exclusif
Toujours : soins de support dès le diagnostic, et recherche d'une **exposition professionnelle** (déclaration en maladie professionnelle).

## 310 | Tumeurs de la prostate
Q: Hyperplasie bénigne vs cancer de la prostate ?
A: - **Hyperplasie bénigne** : zone de **transition**, **ne dégénère jamais**
- **Adénocarcinome** (95 % des cancers) : zone **périphérique** (accessible au toucher rectal), souvent lent et asymptomatique
- Formes rares : neuroendocrine, lymphome, sarcome

Q: Score ISUP (ex-Gleason) ?
A: Degré de différenciation, de **1** (le mieux différencié) à **5** (le plus agressif) :
- ISUP 1 = Gleason 6 (3+3)
- ISUP 2 = Gleason 7 (3+4) ; ISUP 3 = Gleason 7 (4+3)
- ISUP 4 = Gleason 8 ; ISUP 5 = Gleason 9–10

Q: Épidémiologie du cancer de la prostate ?
A: **1er cancer de l'homme** (≈ 50 000 cas/an, devant poumon et côlon), âge médian ≈ 68 ans ; **3e cause de décès** par cancer chez l'homme (≈ 8 700), derrière poumon et côlon.

Q: Diagnostic précoce individuel du cancer de la prostate : chez qui et comment ?
A: Pas de dépistage organisé. Diagnostic précoce proposé, **après information** sur les bénéfices et les risques :
- Homme de **50 à 70 ans** (dès 40–45 ans si risque familial ou origine afro-antillaise)
- **Espérance de vie > 10 ans**
- **Toucher rectal + PSA**, tous les 2 à 4 ans

Q: Facteurs de risque du cancer de la prostate ?
A: - **Âge** (rare avant 50 ans)
- **Génétique** : forme héréditaire si 2 cas avant 55 ans ou 3 cas chez des apparentés du 1er ou 2e degré ; mutation **BRCA** (chercher des cancers du sein ou de l'ovaire dans la famille)
- **Origine africaine** (moins fréquent chez les Asiatiques)
- Environnement : pesticides, **chlordécone** (Antilles ; maladie professionnelle) ; syndrome métabolique
!: Pas de chimioprévention recommandée.

Q: Mode d'extension du cancer de la prostate ?
A: - Local : capsule, **vésicules séminales**, col vésical, rectum, paroi pelvienne
- Lymphatique : ganglions **iliaques** (pelviens), puis lombo-aortiques
- Métastases : **os** surtout (ostéocondensantes), puis poumon, foie

Q: Bilan d'extension selon le groupe de d'Amico ?
A: - **Faible risque** : **IRM pelvi-prostatique**
- **Intermédiaire** : IRM + **scintigraphie osseuse** (si ISUP ≥ 3)
- **Élevé** : IRM + scintigraphie osseuse + **TDM thoraco-abdomino-pelvienne** (ou TEP au PSMA)

Q: Présentations cliniques du cancer de la prostate ?
A: - **Localisé** : **asymptomatique** ; TR normal ou nodule ; découvert sur un PSA élevé ; troubles urinaires éventuels dus à une hyperplasie associée
- **Localement avancé** : troubles mictionnels, **rétention aiguë d'urine**, **insuffisance rénale obstructive**
- **Métastatique** : altération de l'état général, **douleurs osseuses**, anémie (envahissement médullaire), **compression médullaire**
!: Pas de troubles sexuels ni d'hémospermie dus au cancer localisé.

Q: Règles de bon usage du PSA ?
A: - Spécifique de la **prostate**, pas du cancer : augmenté par l'hyperplasie, une **prostatite**, une manipulation prostatique ; **abaissé** par les inhibiteurs de la 5-alpha-réductase
- Seuil d'alerte **4 ng/mL**, à pondérer par l'âge et le volume prostatique
- Un 1er dosage élevé se **contrôle** dans les 3 mois ; une hausse régulière (> 0,75 ng/mL/an) doit faire chercher un cancer

Q: Démarche diagnostique devant un PSA élevé ou un TR suspect ?
A: **IRM prostatique multiparamétrique** (score PI-RADS) **avant** les biopsies, puis biopsies ciblées + systématiques.

Q: Classification de d'Amico (cancer localisé) ?
A: Basée sur le TR, le PSA et l'ISUP :
- **Faible risque** : PSA ≤ 10 **et** ISUP 1 **et** T1c–T2a
- **Intermédiaire** : PSA 10–20 **ou** ISUP 2–3 **ou** T2b
- **Élevé** : PSA > 20 **ou** ISUP ≥ 4 **ou** T2c
Elle détermine le bilan d'extension et le traitement.

Q: Options thérapeutiques d'un cancer de prostate localisé ?
A: - **Surveillance active** (faible risque) : PSA, TR, IRM, biopsies répétées ; traitement si progression
- **Abstention-surveillance** chez le patient fragile (traitement symptomatique si besoin)
- **Prostatectomie totale** : incontinence, dysfonction érectile
- **Radiothérapie** externe (± hormonothérapie) : troubles urinaires et digestifs (rectite)
- **Curiethérapie** pour certains faibles risques ; ultrasons focalisés dans des cas sélectionnés

Q: Effets indésirables de la suppression androgénique ?
A: Bouffées de chaleur, baisse de la libido, dysfonction érectile, **ostéoporose**, syndrome métabolique, **risque cardiovasculaire**, gynécomastie, anémie.
!: Agoniste de la LH-RH : risque d'effet « flare » au début → anti-androgène associé les premières semaines.

Q: IRM et biopsies dans le diagnostic du cancer de la prostate ?
A: Toucher rectal anormal ou **PSA > 4 ng/mL** (contrôlé) → **IRM multiparamétrique systématique avant biopsie**, puis **12 biopsies échoguidées** + biopsies **ciblées** des cibles **PI-RADS 3, 4, 5**.
!: Une IRM normale n'évite pas la biopsie si PSA ou TR sont anormaux.

Q: Abstention-surveillance vs surveillance active (prostate) ?
A: - **Abstention-surveillance** : patient fragile, espérance de vie limitée ; traitement **symptomatique** seulement si signes
- **Surveillance active** : stratégie **curative** des cancers à **faible risque** ; PSA, TR, IRM et biopsies répétés, traitement si progression ; évite les séquelles sans perte de chance

Q: Complications de la prostatectomie totale et de la radiothérapie prostatique ?
A: - **Prostatectomie** : **dysfonction érectile** (la plus fréquente), **incontinence** (souvent régressive), **anéjaculation et infertilité constantes**, sténose anastomotique ; risques opératoires (hémorragie, lymphocèle, plaie rectale)
- **Radiothérapie** (4–6 semaines) : dysfonction érectile, **cystite et rectite radiques**, sténose urétrale, cancer secondaire
- **Curiethérapie** : le moins de dysfonction érectile

Q: Traitement du cancer de prostate localisé selon le risque de d'Amico ?
A: - **Faible** : **surveillance active** recommandée (ou prostatectomie, radiothérapie, curiethérapie)
- **Intermédiaire** : **prostatectomie** ± curage, ou **radiothérapie + hormonothérapie 6 mois**
- **Haut** : **radiothérapie + hormonothérapie longue (18–36 mois)**, ou prostatectomie avec curage
!: Jamais d'hormonothérapie seule au stade localisé ; tout dossier passe en RCP. Pas de chimioprévention.

Q: Bilan d'extension d'un cancer de prostate métastatique ?
A: **Scintigraphie osseuse** + **scanner TAP** (IRM pelvienne optionnelle).

## 311 | Tumeurs du rein de l'adulte
Q: Épidémiologie du cancer du rein ?
A: 2e cancer urologique (après la prostate), ≈ **15 000 cas par an**, en augmentation ; âge médian ≈ 68 ans ; **2 hommes pour 1 femme** ; ≈ 5 600 décès par an (mortalité en baisse).

Q: Facteurs de risque du cancer du rein ?
A: **Tabac**, **obésité**, **HTA**, **insuffisance rénale chronique** (dialyse, transplantation), âge, sexe masculin, antécédents personnels ou familiaux, **syndromes génétiques** (von Hippel-Lindau, sclérose tubéreuse…).

Q: Quand adresser en oncogénétique pour un cancer du rein ?
A: - Tumeur **avant 45 ans**
- Type histologique **rare** (autre que cellules claires)
- Tumeurs **multiples ou bilatérales**
- **Antécédent familial** de tumeur rénale
- Manifestations **extrarénales** évocatrices d'un syndrome chez le patient ou sa famille

Q: Types histologiques des tumeurs du rein ?
A: - Malignes (carcinomes à cellules rénales) : **cellules claires (75 %)** (gène VHL, grade ISUP 1–4), **papillaires (15 %)**, **chromophobes (5 %)**
- Bénignes : **oncocytome**, **angiomyolipome**

Q: Circonstances de découverte d'un cancer du rein ?
A: - **Fortuite** sur une imagerie dans **plus de 50 %** des cas (pas de dépistage) ; 85–90 % localisés au diagnostic
- Signes locaux : douleur ou pesanteur lombaire, **hématurie**, masse (rare), **varicocèle récente** (en particulier droite, toujours suspecte ; ou gauche par thrombus de la veine rénale gauche)
- Signes généraux : métastases symptomatiques, altération de l'état général
!: La triade hématurie, douleur, masse est rare et tardive.

Q: Syndromes paranéoplasiques du cancer du rein ?
A: Présents dans ~30 % des formes symptomatiques : **polyglobulie** (EPO), **hypercalcémie**, **anémie**, **fièvre**, syndrome inflammatoire, syndrome de **Stauffer** (cholestase anictérique sans métastase hépatique), HTA.

Q: Imagerie d'une masse rénale ?
A: - **Échographie** : distingue kyste et masse solide ; débrouillage et surveillance, insuffisante pour décider
- **TDM abdomino-pelvienne sans et avec injection** (temps corticaux et tubulaires) : **examen de référence** ; caractérise la masse (angiomyolipome, carcinome, kyste), fait le bilan local (graisse périrénale, veine rénale, veine cave) et évalue le rein controlatéral ; + **TDM thoracique**
- **IRM** si contre-indication au scanner ou doute
- **Biopsie** non systématique (petite tumeur avant surveillance ou ablation, doute diagnostique, forme métastatique)

Q: Kyste rénal simple : aspect échographique ?
A: Contenu **anéchogène** homogène, **paroi fine**, sans cloison ni bourgeon, avec **renforcement postérieur**. Bénin (Bosniak I), aucune surveillance.

Q: Traitement d'un cancer du rein localisé ?
A: **Néphrectomie partielle** si possible (tumeur T1), sinon **élargie** ; petites tumeurs : surveillance ou ablation thermique. Forme métastatique : immunothérapie + anti-angiogénique.

Q: Angiomyolipome : diagnostic et risque ?
A: Tumeur bénigne contenant de la **graisse** (densité négative au TDM). Risque **hémorragique** si > 4 cm. Associé à la sclérose tubéreuse de Bourneville.

Q: Critères scanographiques de malignité d'une masse rénale ?
A: Masse **solide** avec **rehaussement > 15 UH**, hétérogène, nécrose ou calcifications, adénopathies rétropéritonéales, extension à la graisse périrénale, **thrombus** de la veine rénale ou cave.
Bilan d'extension : scanner abdomino-pelvien injecté + **scanner thoracique** (os, cerveau si signes).

Q: Quand biopsier une masse rénale, et quand ne pas le faire ?
A: Biopsie si elle **change la prise en charge** : avant surveillance active ou traitement ablatif, avant traitement systémique d'une forme métastatique sans preuve, doute en imagerie, autre cancer connu, terrain fragile ou rein unique.
**Pas de biopsie** : suspicion de **carcinome urothélial** (ensemencement), tumeur **kystique**, **angiomyolipome typique**, trouble de l'hémostase.

Q: Biologie dans un cancer du rein ?
A: Pas de marqueur spécifique. Fonction rénale (DFG, protéinurie), **NFS** (anémie ou **polyglobulie** paranéoplasique).
Facteurs de **mauvais pronostic** en métastatique : **neutrophiles élevés**, **plaquettes basses**, **hypercalcémie**, **LDH élevées**.

## 312 | Tumeurs du sein
Q: Épidémiologie du cancer du sein ?
A: 1er cancer de la femme en incidence et en mortalité, 2e tous sexes confondus. ≈ **58 000 cas** et ≈ **12 000 décès** par an ; **1 femme sur 8 à 10** au cours de la vie ; âge médian au diagnostic ≈ 61 ans. Incidence en hausse, mortalité en baisse.

Q: Facteurs de risque du cancer du sein ?
A: - **Âge**
- Exposition aux œstrogènes : **règles précoces** (< 12 ans), **ménopause tardive** (> 55 ans), **1re grossesse après 30 ans** ou nulliparité, absence d'allaitement, contraception œstroprogestative, **THM**
- Antécédent personnel de cancer du sein ou de lésion à risque (hyperplasie atypique, carcinome in situ)
- Antécédents familiaux, mutation **BRCA1/2**
- IMC élevé après la ménopause, sédentarité, **alcool**, tabac, **irradiation thoracique**, niveau socioéconomique élevé

Q: Mutations BRCA et cancer du sein : quelles notions ?
A: Gènes suppresseurs (réparation des cassures double brin), transmission **autosomique dominante** : ≈ 20 % des cancers du sein familiaux mais **moins de 5 %** de tous les cancers du sein.
Femme porteuse : **IRM mammaire annuelle** dès 30 ans (+ mammographie) ou **mastectomie bilatérale prophylactique** ; **annexectomie prophylactique** (vers 40 ans pour BRCA1, 45 ans pour BRCA2).

Q: Histoire naturelle et dissémination du cancer du sein ?
A: Né des **lobules** et des **canaux galactophores**. D'abord **in situ** (canalaire ou lobulaire, sans franchissement de la membrane basale, **pas de potentiel métastatique**), puis **invasif**.
Dissémination lymphatique (ganglions **axillaires** surtout, sus- et sous-claviculaires, **chaîne mammaire interne**), hématogène, ou par contiguïté.

Q: Dépistage du cancer du sein selon le niveau de risque ?
A: - **Toutes** : examen clinique des seins par un professionnel **chaque année dès 25 ans**
- **Risque moyen, 50–74 ans** : **mammographie** (2 incidences : face et oblique) + examen clinique **tous les 2 ans**, double lecture, prise en charge à 100 %
- **Risque élevé ou très élevé** : suivi individuel (clinique, mammographie, échographie, **IRM**)
!: Un signe clinique fait sortir du dépistage : c'est une démarche diagnostique.

Q: Examen clinique d'un sein ?
A: - Interrogatoire : douleur, nodule, altération de l'état général
- **Inspection** : rétraction, fossette, méplat, **mamelon dévié ou invaginé**, **écoulement** (surtout sanglant, unipore), mamelon eczématiforme (Paget), **peau d'orange**, ulcération, sein **inflammatoire**
- **Palpation** bilatérale des seins et des **aires ganglionnaires** (axillaires, sus- et sous-claviculaires)

Q: Indications de la mammographie ?
A: Examen de **1re intention** (sauf avant 30 ans, où l'échographie est préférée), en dépistage ou devant un symptôme.
Devant toute anomalie clinique : **mammographie + échographie bilatérales** (et des aires ganglionnaires).
Signes suspects : opacité à contours flous, **image stellaire**, **microcalcifications en foyer**. Elle guide aussi les biopsies et le repérage des lésions non palpables.

Q: Classification ACR (BI-RADS) : conduite selon le score ?
A: - ACR 0 : bilan incomplet
- ACR 1–2 : normal / bénin
- ACR 3 : probablement bénin → **surveillance rapprochée** (biopsie si mutation BRCA ou autre lésion maligne)
- ACR 4–5 : suspect / très suspect → **biopsie**

Q: Comment biopsier une lésion mammaire ?
A: Biopsie **avant la chirurgie** (permet de décider le traitement avec la patiente) :
- **Microbiopsie** sous **échographie** (masse)
- **Macrobiopsie** sous **stéréotaxie** (microcalcifications), ou sous IRM si la lésion n'est visible qu'en IRM
!: La cytologie n'est pas recommandée pour une masse ou des microcalcifications.

Q: Tumeurs bénignes du sein : adénofibrome et mastopathie fibrokystique ?
A: - **Adénofibrome** : femme **jeune** (< 25–30 ans), nodule indolore, bien limité, **mobile**, ferme, < 3 cm, sans adénopathie
- **Mastopathie fibrokystique** : la plus fréquente entre **35 et 50 ans** ; **mastodynies cycliques**, kystes ou placards mobiles, parfois sensibles

Q: Types histologiques des cancers du sein ?
A: - Carcinome infiltrant de **type non spécifique** (canalaire) : ~75 %
- **Lobulaire** infiltrant : ~10–15 % (perte de l'E-cadhérine, souvent multifocal et bilatéral)

Q: Quels marqueurs déterminent le sous-type moléculaire ?
A: **RE, RP, HER2, Ki67** → luminal A, luminal B, HER2+, triple négatif.

Q: Bilan d'extension d'un cancer du sein ?
A: - **Local** : mammographie et échographie (lésions additionnelles, ganglions) ; **IRM** si discordance, taille difficile à évaluer avant un traitement conservateur, ou mutation BRCA
- **À distance** : **non systématique** ; décidé en centre spécialisé selon la taille et l'atteinte ganglionnaire (os, poumon, foie, peau, cerveau)
- **Ganglion sentinelle** si pas d'adénopathie suspecte

Q: Grands principes du traitement d'un cancer du sein localisé ?
A: Objectif curatif, après **RCP**, annonce, PPS et **ALD 30** :
- **Chirurgie** du sein (tumorectomie ou mastectomie) **et** de l'aisselle (ganglion sentinelle ou curage)
- **Radiothérapie systématique après tumorectomie**
- Chimiothérapie (néo)adjuvante selon le risque
- **Trastuzumab** 1 an si HER2+
- **Hormonothérapie 5 à 10 ans** si RH+
Au stade métastatique : traitements systémiques, sans objectif de guérison.

Q: Cancer du sein inflammatoire (T4d) : particularités ?
A: Sein rouge, chaud, **peau d'orange**, évolution rapide. **Chimiothérapie néoadjuvante d'abord**, puis **mastectomie** (pas de traitement conservateur), puis radiothérapie.

Q: Prédispositions génétiques au cancer du sein autres que BRCA ?
A: **PALB2**, syndrome de **Li-Fraumeni** (**TP53**) : à évoquer devant plusieurs cancers chez une même personne ou dans la famille.
!: Mutation BRCA : **annexectomie bilatérale prophylactique** recommandée vers **40–45 ans**.

Q: Carcinome in situ du sein et compte rendu anatomopathologique d'un carcinome infiltrant ?
A: - **In situ** (canalaire ou lobulaire) : membrane basale respectée → **pas de potentiel métastatique**
- Infiltrant (le plus souvent **non spécifique**, ex-canalaire) : type, **grade d'Elston-Ellis**, **RE/RP** (%), **HER2**, **Ki67** ; sur pièce : taille, nombre de foyers, ganglions envahis, **marges (R0/R1)**

Q: Chirurgie axillaire dans le cancer du sein ?
A: Toujours une chirurgie de l'aisselle si carcinome **invasif** :
- **Ganglion sentinelle** (double repérage isotope + colorant, ou vert d'indocyanine) si tumeur **< 5 cm** sans adénopathie → évite le curage s'il est négatif (moins de **lymphœdème**)
- **Curage axillaire** d'emblée si ganglion **prouvé envahi** (ponction échoguidée) ou tumeur > 5 cm
Bilan d'extension (scanner TAP + scintigraphie, ou **TEP-FDG**) si N+ ou tumeur > 5 cm.

Q: Radiothérapie dans le cancer du sein ?
A: - **Systématique après chirurgie conservatrice** (sein entier + surimpression du lit tumoral, « boost »)
- **Pariétale** après mastectomie si plusieurs facteurs de mauvais pronostic
- **Aires ganglionnaires** (sus-claviculaire ± mammaire interne) si atteinte axillaire

Q: Traitements systémiques du cancer du sein localisé ?
A: En **adjuvant** ou **néoadjuvant**, pour détruire les micrométastases :
- Chimiothérapie : **anthracyclines** et **taxanes**
- Hormonothérapie (RH+) : **tamoxifène** ou **anti-aromatases**
- Anti-HER2 : **trastuzumab** (a changé le pronostic des HER2+)

Q: Surveillance après un cancer du sein ?
A: Examen clinique **tous les 6 mois pendant 5 ans** puis **annuel** ; **mammographie (± échographie) annuelle à vie** ; autres examens seulement sur signe d'appel.
Métastases osseuses : **bisphosphonate ou dénosumab** ; activité physique adaptée.

## 313 | Tumeurs du testicule
Q: Classification des tumeurs du testicule ?
A: - **Tumeurs germinales** : **98 %** (séminomateuses et non séminomateuses)
- Tumeurs des cordons sexuels : **Leydig** (90 % bénignes), Sertoli
- Lymphomes (homme âgé), métastases, autres (kyste épidermoïde, tératome prépubère : bénins)

Q: Séminome vs tumeur germinale non séminomateuse (TGNS) ?
A: - **Séminome** (≈ 60 %) : toujours **pur**, pic vers **39 ans**, AFP normale, radiosensible
- **TGNS** (≈ 40 %) : carcinome embryonnaire, choriocarcinome, tumeur du sac vitellin, tératome ; pic vers **30–34 ans**
!: Une tumeur mixte avec un contingent séminomateux est classée **TGNS**. Une AFP élevée exclut un séminome pur.

Q: Épidémiologie des tumeurs du testicule ?
A: Rares (≈ 2 700 cas par an) mais **cancer solide le plus fréquent de l'homme jeune** (< 35 ans), en augmentation ; âge médian ≈ 35 ans ; ≈ 90 décès par an : très curables.

Q: Histoire naturelle des tumeurs germinales du testicule ?
A: Lésion précurseur : **néoplasie germinale in situ**. Croissance locale, puis extension **lymphatique** : ganglions **rétropéritonéaux (lombo-aortiques)** en premier, puis médiastinaux et sus-claviculaires gauches ; extension **hématogène** (choriocarcinome surtout) : **poumon**, foie, rarement cerveau et os. Bilatéralité rare (< 1 %).
!: Pas de drainage inguinal, sauf en cas d'abord scrotal.

Q: Facteurs de risque des tumeurs germinales du testicule ?
A: - Antécédent **personnel** ou **familial** (1er degré)
- **Cryptorchidie**, même opérée
- **Atrophie** testiculaire (< 12 mL), **dysgénésie testiculaire** (infertilité, cryptorchidie, hypospadias)
- **Klinefelter**, trisomie 21
- **Cannabis** régulier
!: Des microlithiases isolées ne sont pas un facteur de risque (surveillance seulement si d'autres facteurs sont présents).

Q: Circonstances de découverte d'une tumeur du testicule ?
A: - **Masse testiculaire** découverte par le patient ou à l'examen (le plus souvent)
- Bilan d'**infertilité**
- Plus rarement : douleur, **gynécomastie** (hCG), masse abdominale (ganglions rétropéritonéaux), **détresse respiratoire** (métastases pulmonaires), ganglion de Troisier, métastases cérébrales

Q: Examen clinique d'un testicule tumoral ?
A: Examen **bilatéral et comparatif** : masse **dure** (« pierreuse »), irrégulière, **indolore**, perte de la sensibilité testiculaire, **sillon épididymo-testiculaire conservé** (signe de Chevassu).
Puis : **ganglion de Troisier**, palpation abdominale, **gynécomastie**.

Q: Échographie scrotale devant une masse testiculaire ?
A: Examen de 1re intention (sensibilité > 95 %) : masse **hypoéchogène vascularisée** ; TGNS souvent hétérogène avec zones kystiques ; séminome lobulé avec microcalcifications. Vérifier le **testicule controlatéral**.

Q: Bilan d'une tumeur du testicule ?
A: - **Marqueurs** : **AFP, hCG totale, LDH**, avant **et** après l'orchidectomie (estradiol et testostérone si gynécomastie)
- **TDM thoraco-abdomino-pelvienne** (ganglions rétropéritonéaux, poumon), possible avant l'orchidectomie
- IRM cérébrale ou scintigraphie osseuse seulement sur signe d'appel
- **Conservation de sperme (CECOS)** avant l'orchidectomie

Q: Marqueurs des tumeurs germinales : origine et demi-vie ?
A: - **AFP** : tumeur du sac vitellin, carcinome embryonnaire ; demi-vie **5–7 jours**
- **hCG** : tous les choriocarcinomes, 10–20 % des séminomes (taux faibles) ; demi-vie **24–36 heures**
- **LDH** : non spécifique (masse tumorale)
La décroissance après orchidectomie se juge selon ces demi-vies.

Q: Comment réaliser l'orchidectomie ?
A: Orchidectomie totale par **voie inguinale** avec ligature haute du cordon, **jamais par voie scrotale**. Proposer une prothèse.

Q: Diagnostics différentiels d'une masse testiculaire ?
A: Orchi-épididymite, abcès testiculaire ; **tumeur à cellules de Leydig** (souvent bénigne, petite, sécrétante : gynécomastie) ; kyste épidermoïde (aspect « en pelure d'oignon ») ; tumeurs **extratesticulaires** (épididyme, kyste ou liposarcome du cordon).
!: Bien identifier ces lésions évite une orchidectomie inutile.

Q: Volet andrologique d'une tumeur du testicule ?
A: Fertilité souvent déjà altérée (spermogramme normal chez seulement ~50 %), aggravée par les traitements.
**Information systématique et autoconservation de sperme** au CECOS, idéalement avant l'orchidectomie et **impérativement avant** chimiothérapie, radiothérapie ou curage (valeur **médico-légale**).
!: Une orchidectomie unilatérale ne perturbe pas l'érection si l'autre testicule est sain.

Q: Pronostic et chimiothérapie de référence ?
A: Excellent, même au stade métastatique (> 90 % de guérison). Protocole **BEP** (bléomycine → toxicité pulmonaire, étoposide, cisplatine).

Q: Pourquoi ne jamais biopsier un testicule par voie scrotale ?
A: Un abord **scrotal** ajoute un drainage lymphatique **inguinal** au relais rétropéritonéal habituel : la **biopsie percutanée est contre-indiquée**. Le diagnostic se fait sur l'**orchidectomie par voie inguinale** avec **ligature première du cordon** (exérèse avec examen extemporané si doute).

## 314 | Tumeurs vésicales
Q: Principal type histologique des tumeurs de vessie, et conséquence ?
A: **Carcinome urothélial** (> 95 %). L'urothélium tapisse toute la voie excrétrice : la tumeur peut aussi toucher, en même temps ou plus tard, calices, bassinet, **uretères** et urètre.

Q: Épidémiologie du cancer de la vessie ?
A: ≈ 13 000 cas par an (4e cancer), ≈ 5 000 décès ; **6 hommes pour 1 femme** ; âge médian ≈ 75 ans.

Q: Facteurs de risque du cancer de la vessie ?
A: - **Tabac** (principal, risque × 3)
- **Expositions professionnelles** (à rechercher systématiquement) : **amines aromatiques** (colorants, caoutchouc, plasturgie, industrie pharmaceutique), **HAP** (goudrons, brais de houille, suie, métallurgie) → maladie professionnelle
- Arsenic
- Irritation chronique : **bilharziose** (carcinome épidermoïde), sondage chronique, **irradiation pelvienne**, **cyclophosphamide**

Q: Existe-t-il des lésions précancéreuses de la vessie ?
A: **Non** pour les tumeurs urothéliales. Mais les cystites chroniques (toxiques, radiques, bilharziennes) peuvent évoluer vers un cancer.

Q: Signes révélateurs d'une tumeur de vessie ?
A: - **Hématurie macroscopique** (~80 %) : toute hématurie, macro- ou microscopique, doit faire chercher une tumeur urothéliale
- **Signes irritatifs** (~20 %) récents et persistants avec un **ECBU stérile** : pollakiurie, urgenturie, brûlures
- Infections urinaires récidivantes, dysurie
!: Toute hématurie macroscopique doit être explorée, même sous anticoagulant.

Q: Examen clinique devant une tumeur de vessie ?
A: - Extension locale : **toucher rectal** (homme) ou vaginal (femme) à la recherche d'un blindage pelvien, masse hypogastrique, douleur lombaire (hydronéphrose)
- À distance : adénopathies sus-claviculaires, altération de l'état général, anémie, auscultation pulmonaire, douleurs osseuses

Q: Cytologie urinaire et cystoscopie : intérêt et limites ?
A: - **Cytologie urinaire** : recherche de cellules tumorales de haut grade ; **une cytologie normale n'exclut rien** ; positive, elle impose de trouver la tumeur dans toute la voie excrétrice
- **Cystoscopie** (en consultation) : visualise et décrit les lésions ; optionnelle si l'imagerie montre déjà une tumeur vésicale

Q: Rôles de la résection transurétrale de vessie (RTUV) ?
A: - **Diagnostic** : histologie de certitude
- **Pronostic** : stade et grade ; distingue **TVNIM** et **TVIM** (le prélèvement doit contenir du **muscle détrusor**)
- **Thérapeutique** : seul geste chirurgical nécessaire pour une TVNIM (± instillations)

Q: Imagerie d'une tumeur de vessie ?
A: - **TVNIM** : **uroscanner** (temps tardif) si hématurie macroscopique, tumeurs multiples, du trigone, de haut risque (T1, haut grade, CIS) ou cytologie de haut grade, pour éliminer une tumeur du haut appareil
- **TVIM** : **TDM thoraco-abdomino-pelvienne** injectée avec temps tardif (bilan d'extension)

Q: TVNIM vs TVIM : traitement ?
A: - **TVNIM** (pTa, pT1, CIS) : RTUV + **instillations endovésicales** (mitomycine C ; **BCG** si risque intermédiaire ou élevé) ; **surveillance cystoscopique** (récidives fréquentes)
- **TVIM** (≥ pT2) : **chimiothérapie néoadjuvante** à base de cisplatine + **cystectomie totale** avec dérivation urinaire

`);
