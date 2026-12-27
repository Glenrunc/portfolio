// Cartes d'hématologie. Même format que cards-onco.js.
window.CARD_SOURCES = window.CARD_SOURCES || [];
window.CARD_SOURCES.push(String.raw`
# Hématologie

## 212 | Hémogramme chez l'adulte et l'enfant : indications et interprétation
Q: Points clés d'interprétation d'un hémogramme ?
A: - Examen biologique le plus prescrit ; à faire **avant** tout traitement qui pourrait le modifier
- Normes variables selon l'âge, le sexe et l'origine
- C'est l'**hémoglobine** qui définit l'anémie ou une suspicion de polyglobulie
- Hb en concentration : **fausses anémies** par hémodilution, **fausses polyglobulies** par hémoconcentration
- Formule leucocytaire : toujours en **valeur absolue**, jamais en pourcentage

Q: Valeurs normales de l'hémogramme chez l'adulte ?
A: - Hb : homme 13–18 g/dL, femme 12–16 g/dL
- VGM : 82–98 fL (microcytose < 80, macrocytose > 100)
- Leucocytes : 4–10 G/L ; PNN : 1,5–7 G/L ; lymphocytes : 1,5–4 G/L
- Plaquettes : 150–450 G/L

Q: Définitions des anomalies de la lignée rouge ?
A: - **Anémie** : Hb < 13 g/dL (homme), < 12 (femme), < 10,5 (femme enceinte), < 14 (nouveau-né)
- **Microcytose** : VGM < 80 fL (< 70 chez l'enfant) → carence martiale, inflammation, thalassémie
- **Macrocytose** : VGM > 100 fL → alcool, carence B12/B9, myélodysplasie, hypothyroïdie, médicaments (après avoir éliminé une régénération : réticulocytes > 200 G/L)
- **Polyglobulie** : Hb > 16,5 g/dL (homme) ou > 16 (femme)

Q: Définitions de la neutropénie et de l'agranulocytose ?
A: - Neutropénie : PNN **< 1,5 G/L**
- Agranulocytose : PNN **< 0,5 G/L** (neutropénie profonde ; l'hémogramme réserve « agranulocytose » à < 0,2 G/L, même gravité)
!: Chez les sujets d'origine africaine, une neutropénie modérée peut être constitutionnelle et bénigne.

Q: Causes d'une polynucléose neutrophile ?
A: Infection bactérienne, inflammation, **tabac**, **corticoïdes**, grossesse, stress, cancers, syndromes myéloprolifératifs.

Q: Myélémie, érythroblastose, érythromyélémie : définitions et causes ?
A: - **Myélémie** : précurseurs granuleux (métamyélocytes, myélocytes) dans le sang ; physiologique la 1re semaine de vie, **pathologique au-delà de 2 %** : LMC et autres SMP, régénération (hémorragie, infection sévère)
- **Érythroblastose** : érythroblastes circulants
- **Érythromyélémie** (les deux) : **envahissement médullaire** (cancer, myélofibrose), hémolyse intense

Q: Indications d'un hémogramme ?
A: - Signes de **baisse** d'une lignée : syndrome anémique, hémorragique, infections inexpliquées ou récidivantes
- Signes d'**augmentation** : érythrose, prurit à l'eau, **thromboses**, syndrome tumoral (adénopathies, splénomégalie), altération de l'état général, douleurs osseuses
- Sans symptôme : grossesse, ictère, préopératoire, avant et pendant certains traitements, médecine du travail

Q: Quand faire un hémogramme en urgence ?
A: **État de choc**, pâleur intense, **angine ulcéro-nécrotique** ou résistant aux antibiotiques, **fièvre après chimiothérapie** ou résistant aux antibiotiques, **purpura** extensif, **bulles hémorragiques** buccales, hémorragies rétiniennes, syndrome tumoral hématologique.

Q: Indications et apports du frottis sanguin ?
A: Indiqué selon les anomalies des indices rouges, des plaquettes (**agrégats**, fausse thrombopénie), des leucocytes, et les alarmes de l'automate. Seul le frottis (coloration **MGG**) identifie les anomalies morphologiques : **blastes**, cellules lymphomateuses, **schizocytes**, dacryocytes, myélémie.

Q: Normes de l'hémoglobine chez l'enfant ?
A: Maximale à la naissance (Hb fœtale), puis baisse jusqu'à 3–6 mois, puis remontée.
Seuils d'anémie : **< 14 g/dL** nouveau-né ; **< 11 g/dL** de 6 mois à 2 ans ; **< 11,5** de 2 à 6 ans ; **< 12** de 6 à 12 ans ; **< 12,5** de 12 à 16 ans.
!: VGM bas chez le jeune enfant (microcytose si < 70 fL de 6 mois à 2 ans).

Q: Particularités des autres lignées chez l'enfant ?
A: Leucocytes et **lymphocytes** physiologiquement plus élevés (lymphocytes jusqu'à ~10 G/L avant 4 ans), PNN très élevés à la naissance, **plaquettes jusqu'à 600 G/L** entre 15 jours et 6 mois. Variations fréquentes avec les infections : contrôler à distance avant de conclure.

Q: Normes de l'hémogramme : femme enceinte, nouveau-né, réticulocytes ?
A: - **Femme enceinte** (après le 2e trimestre) : anémie si Hb **< 10,5 g/dL**
- **Nouveau-né** : Hb 14–23 g/dL ; VGM 100–120 fL ; leucocytes 10–26 G/L
- **TCMH** < 24 pg avec CCMH < 32 g/dL : évoque une carence martiale
- **Réticulocytes** normaux 20–120 G/L (jusqu'à 350 G/L chez le nouveau-né)
!: Le seuil de régénération varie selon les sources du référentiel : **≥ 120 G/L** (chapitre anémie) ou **> 150 G/L** (chapitre hémogramme).

Q: Anomalies de l'hémogramme imposant un avis spécialisé urgent ?
A: - **Hb < 6 g/dL** (adulte, enfant), < 11 g/dL chez le nouveau-né, ou anémie mal tolérée
- **Hématocrite > 60 %**
- **PNN < 0,5 G/L**
- **Plaquettes < 20 G/L**, même sans saignement
- **Hyperleucocytose avec cellules immatures > 20 G/L**

Q: Seuils de polyglobulie ?
A: Hb **> 16,5 g/dL** chez l'homme, **> 16 g/dL** chez la femme ; hématocrite (OMS) **> 49 %** chez l'homme, **> 48 %** chez la femme ; volume globulaire isotopique > 125 % de la normale.

Q: Causes des polynucléoses neutrophiles ?
A: - **Physiologiques** : effort, période postprandiale, fin de grossesse et post-partum, post-opératoire
- **Infection bactérienne** (1re cause si isolée)
- **Tabac**, inflammation, **nécrose** (infarctus, pancréatite), cancers, **corticoïdes, lithium**, G-CSF, hémolyse
- **Syndromes myéloprolifératifs**

Q: Causes des neutropénies ?
A: **Médicaments**, infections (virales, **typhoïde, brucellose**, sepsis grave), **hypersplénisme**, hémopathies, connectivites, neutropénie de **répartition** ou constitutionnelle, radiations.

Q: Hyperlymphocytose : démarche selon l'âge ?
A: - Enfant : réactionnelle (**coqueluche**, viroses)
- Adolescent, adulte jeune : **syndrome mononucléosique**
- Adulte > 40 ans : **LLC**, lymphome leucémisé
Toute hyperlymphocytose **persistante à 6–8 semaines** → **immunophénotypage** des lymphocytes. Le terme « inversion de formule » est à bannir.

Q: Causes des lymphopénies ?
A: À explorer si **< 1 G/L** : infections virales (dont **VIH**), lymphomes, cancers, chimiothérapie, radiothérapie, immunosuppresseurs, **corticoïdes**, déficits immunitaires primitifs, **lupus**, insuffisance rénale chronique.

Q: Causes des monocytoses ?
A: - Réactionnelles : **tuberculose**, brucellose, **endocardite**, typhoïde, paludisme, leishmaniose, cancers, inflammation, **sortie d'agranulocytose**
- Primitives : **LMMC** (sujet âgé), LMMJ (enfant), leucémie aiguë monoblastique

Q: Thrombocytose : réactionnelle ou primitive ?
A: Plaquettes > 450 G/L. **Réactionnelle** (en général < 800 G/L) : chirurgie, accouchement, **inflammation**, **carence martiale**, **splénectomie**. **Primitive** : syndromes myéloprolifératifs (risque thrombotique et hémorragique).

Q: Myélémie : quand est-elle pathologique, et causes ?
A: Pathologique si **> 2 %** (physiologique la 1re semaine de vie).
- Transitoire : **sepsis grave**, hémolyse, réparation d'une hémorragie, régénération après chimiothérapie ou sous G-CSF
- Chronique : **syndromes myéloprolifératifs**, **métastases médullaires**

## 213 | Anémie chez l'adulte et l'enfant
Q: Définition de l'anémie et fausses anémies ?
A: Baisse de la masse d'hémoglobine, définie **uniquement par l'Hb** (ni le nombre de globules rouges, ni l'hématocrite) :
- Adulte : **< 13 g/dL** (homme), **< 12 g/dL** (femme)
- Grossesse : < 11 g/dL (**< 10,5** à partir du 2e trimestre, hémodilution)
- Enfant : seuils selon l'âge
!: **Fausse anémie** par hémodilution : grossesse, volumineuse splénomégalie, gammapathie monoclonale importante.

Q: Première cause d'anémie ?
A: La **carence martiale** (en France et dans le monde, chez l'adulte comme chez l'enfant).

Q: Bases de l'érythropoïèse ?
A: Globule rouge : disque biconcave anucléé, **durée de vie 120 jours**, détruit surtout par les macrophages (rate, foie, moelle).
Lignée : érythroblaste → **réticulocyte** → globule rouge, sous l'effet de l'**EPO** (sécrétée par le **rein**).
Hb : hème (fer) + 4 chaînes de globine (2 α + 2 β chez l'adulte).

Q: Signes cliniques d'une anémie ?
A: - **Syndrome anémique** (inconstant) : **pâleur** cutanéo-muqueuse, asthénie, céphalées, palpitations, tachycardie, souffle fonctionnel, dyspnée d'effort
- Hypoxie tissulaire : **angor**, lipothymie, confusion
- Hémolyse : **ictère**, urines foncées, splénomégalie

Q: Critères de gravité d'une anémie ?
A: Plus que le chiffre d'Hb :
- **Terrain** (âge, cardiopathie) et **tolérance** : angor ou signes ECG d'ischémie, dyspnée au moindre effort, tachycardie mal supportée, **hypotension**, lipothymie, confusion, déficit neurologique
- **Rapidité d'installation** (hémorragie, hémolyse aiguë)
- **Profondeur**

Q: Mesures d'urgence devant une anémie mal tolérée ?
A: - **Transfusion de CGR** en urgence : instabilité hémodynamique, hémorragie aiguë importante, angor ou ischémie, lipothymie, **Hb < 8 g/dL chez un patient cardiovasculaire**
- Repos, oxygène, voie veineuse, surveillance (conscience, pouls, PA, FR, SpO₂, ECG)
- Traitement de la cause (hémostase, arrêt des antithrombotiques)

Q: Deux urgences liées à l'anémie ?
A: - **Hémorragie aiguë** (digestive, gynécologique, hématome profond, postopératoire)
- **Hémolyse aiguë** : intravasculaire → fièvre, frissons, douleurs lombaires et abdominales, urines foncées, ictère, **choc**

Q: Démarche diagnostique devant une anémie ?
A: 1. **VGM** : microcytaire (< 80 fL), normocytaire (80–98), macrocytaire (> 98–100)
2. **Réticulocytes** : régénérative si **≥ 120 G/L** ; arégénérative si < 120 G/L
- Microcytaire → **ferritine**
- Régénérative → **hémorragie** aiguë ou **hémolyse**
- Arégénérative normo- ou macrocytaire → carence B9/B12, alcool, insuffisance rénale, inflammation, hypothyroïdie, atteinte médullaire (**myélogramme**)

Q: Anémie microcytaire : causes ?
A: - **Carence martiale** (ferritine basse) : la plus fréquente ; origine gynécologique chez la femme réglée, **digestive** chez l'homme et la femme ménopausée
- **Inflammation** prolongée (ferritine normale ou haute, fer séquestré)
- **Thalassémie** (électrophorèse de l'hémoglobine ; formes mineures : microcytose sans anémie importante)
- Anémie sidéroblastique (rare)

Q: Signes biologiques d'hémolyse et premiers examens ?
A: **Haptoglobine effondrée**, **LDH élevées**, **bilirubine libre élevée**, réticulocytes élevés.
Puis **test de Coombs direct** (anémie hémolytique auto-immune ?) et recherche de **schizocytes** (microangiopathie thrombotique).

Q: Carence en vitamine B12 : cause principale, signes, piège ?
A: **Maladie de Biermer** (anticorps anti-facteur intrinsèque, anti-cellules pariétales). Macrocytose, mégaloblastose, signes neurologiques (sclérose combinée de la moelle).
Traitement : **vitamine B12 IM**.
!: Ne jamais donner des folates seuls à un patient carencé en B12 : aggravation neurologique.

Q: Anémie chez l'enfant : démarche ?
A: Seuils d'Hb **selon l'âge** (Hb maximale à la naissance, nadir vers 3–6 mois).
Évoquée devant une pâleur, une asthénie, des signes cardiaques, une cassure pondérale.
Gravité : Hb < 7 g/dL, retentissement hémodynamique, hémorragie, hémolyse aiguë, hémopathie.
Cause la plus fréquente : **carence martiale** (lait de vache avant 1 an, prématurité) ; penser aussi à la **drépanocytose**, aux thalassémies, à une hémopathie.

Q: Hémolyse aiguë intravasculaire : signes ?
A: **Fièvre et frissons**, malaise, douleurs **abdominales et lombaires**, **urines rouge porto**, ictère, pâleur, état de choc. L'hémolyse chronique intratissulaire donne plutôt une **splénomégalie**.

Q: Anémie normocytaire arégénérative : causes et bilan ?
A: Causes : **insuffisance rénale chronique** (déficit en EPO), **hypothyroïdie**, **inflammation** (devient microcytaire si prolongée), maladie médullaire (envahissement, myélodysplasie, érythroblastopénie).
Bilan : **créatinine, TSH, CRP** ; myélogramme ± caryotype si pas de cause, **réticulocytes < 10 G/L** ou autres lignées touchées.

Q: Anémie macrocytaire arégénérative : causes et bilan ?
A: Carence en **B12 ou B9** (mégaloblastose, autres cytopénies), **hypothyroïdie**, **myélodysplasie**.
Bilan : **B9, B12, TSH** ; si normaux, **myélogramme avec caryotype**.

Q: Anémie régénérative : causes et bilan ?
A: - **Hémorragie aiguë** (régénération visible seulement après ~**48 h**)
- **Hémolyse** corpusculaire (hémoglobine, enzyme, membrane) ou extracorpusculaire (toxique : plomb ; infectieuse : paludisme ; mécanique : MAT ; immune : AHAI)
- Correction d'une carence
Bilan : **haptoglobine** (la plus sensible), LDH, bilirubine libre ; puis **frottis** (**schizocytes**, parasites) et **test direct à l'antiglobuline**.

Q: Anémie de l'enfant : éléments de l'enquête ?
A: Antécédents (prématurité, anémie maternelle, maladie du globule rouge familiale), **croissance**, **alimentation**, médicaments, voyage (paludisme) ; installation brutale ou chronique ; diarrhée ou viande hachée peu cuite (**SHU**) ; examen : syndrome tumoral, autres lignées, hémolyse, MICI.

## 214 | Thrombopénie chez l'adulte et l'enfant
Q: Définition d'une thrombopénie ?
A: Plaquettes **< 150 G/L** à l'hémogramme.

Q: Trois mécanismes de thrombopénie ?
A: - **Centrale** : défaut de **production** médullaire (insuffisance, envahissement, fibrose)
- **Périphérique** : **destruction** (immunologique) ou **consommation** (CIVD, microangiopathie thrombotique)
- **Séquestration** splénique (**hypersplénisme**, proportionnelle à la taille de la rate)

Q: Fausse thrombopénie : comment la reconnaître ?
A: Thrombopénie **sans aucun signe hémorragique** → rechercher des **agrégats plaquettaires** (agglutination à l'**EDTA**) sur le **frottis** et contrôler sur **tube citraté** : numération normale = artefact, aucune exploration nécessaire.

Q: Manifestations cliniques d'une thrombopénie ?
A: Souvent **asymptomatique** (découverte fortuite). Sinon **saignements cutanéo-muqueux**, surtout sous 20 G/L (plus tôt si thrombopénie centrale) :
- **Purpura pétéchial** (plan, ne s'efface pas), ecchymoses
- **Bulles hémorragiques buccales**, épistaxis, gingivorragies, ménorragies, hématurie

Q: Signes de gravité et urgences devant une thrombopénie ?
A: - **Hémorragie cérébro-méningée** (céphalées, vomissements, troubles de conscience, déficit) → imagerie cérébrale en urgence
- **Hémorragie** digestive, urinaire ou génitale avec déglobulisation, choc
- Facteurs de gravité : **bulles buccales**, hémorragies au fond d'œil, plaquettes **< 10 G/L**, âge avancé, HTA, lésion sous-jacente, antithrombotiques

Q: Seuils de risque hémorragique ?
A: - **< 50 G/L** : risque lors d'un geste invasif ou d'une chirurgie
- **< 20–30 G/L** : risque de saignement spontané
- **< 10 G/L** : risque hémorragique grave

Q: Causes des thrombopénies centrales ?
A: Souvent associées à d'autres cytopénies :
- **Envahissement médullaire** : leucémies aiguës, lymphomes, myélome, métastases, myélofibrose
- **Insuffisance médullaire** : myélodysplasie, **aplasie** (idiopathique, toxique, médicamenteuse)
- **Carences** en B9 ou B12
- **Alcool**, chimiothérapie, radiothérapie

Q: Causes des thrombopénies périphériques ?
A: - **Immunologiques** : **PTI**, médicaments (dont **TIH**), lupus, VIH, VHC, hémopathies lymphoïdes
- **Consommation** : **CIVD**, **microangiopathie thrombotique**
- **Infections** : sepsis, paludisme, dengue
- Grossesse : thrombopénie gestationnelle, HELLP
- **Hypersplénisme** (cirrhose)

Q: Démarche diagnostique devant une thrombopénie ?
A: - Interrogatoire : **ancienneté** (NFS antérieures), antécédents familiaux et personnels (hépatopathie, cancer, auto-immunité), **alcool**, **médicaments récents**, risques VIH/VHC, **grossesse**, **voyage** (paludisme, dengue), infection récente
- Examen : **gravité**, adénopathies, hépatosplénomégalie, signes d'hépatopathie, de maladie auto-immune

Q: Examens de première intention devant une thrombopénie ?
A: - **NFS** : thrombopénie isolée (plutôt périphérique) ou associée à d'autres cytopénies (centrale, hypersplénisme) ; formule, VGM
- **Frottis** (agrégats, schizocytes, blastes)
- **TP, TCA, fibrinogène** (CIVD)
- Bilan hépatique, créatinine, LDH, sérologies **VIH, VHC, VHB**, ± AAN
- Échographie abdominale (rate, foie)

Q: Quand faire un myélogramme devant une thrombopénie ?
A: Devant une thrombopénie inexpliquée avec au moins un de ces éléments :
- **Âge > 60 ans** (ne pas méconnaître une myélodysplasie)
- **Syndrome tumoral** (adénopathies, hépatosplénomégalie)
- **Autre anomalie de l'hémogramme** ou du frottis
Sinon (thrombopénie isolée, < 60 ans, examen normal), il n'est pas systématique (PTI probable).

Q: PTI : définition et traitement ?
A: Thrombopénie **isolée** auto-immune, **diagnostic d'élimination**.
Traitement si plaquettes < 30 G/L ou saignement : **corticoïdes** ; ajouter les **IgIV** si hémorragie grave. Chez l'enfant, souvent post-viral et spontanément résolutif.

Q: Thrombopénie induite par l'héparine (TIH type 2) ?
A: Immunologique (anticorps anti-PF4/héparine), entre **J5 et J21**, chute des plaquettes > 50 % ou < 100 G/L.
Risque **thrombotique** (pas hémorragique). Score des 4T.
→ **Arrêt de toute héparine**, relais par danaparoïde ou argatroban ; pas de transfusion de plaquettes, pas d'AVK d'emblée.

Q: Microangiopathie thrombotique (MAT) ?
A: **Anémie hémolytique mécanique** (schizocytes) + **thrombopénie** ± atteinte d'organe (rein, cerveau).
- **PTT** : ADAMTS13 < 10 % → **échanges plasmatiques en urgence** + caplacizumab
- **SHU** : enfant, E. coli producteur de shigatoxine

Q: Signes d'alerte d'une hémorragie grave devant une thrombopénie ?
A: **Bulles hémorragiques endobuccales**, **gingivorragies spontanées**, **épistaxis bilatérale**, métrorragies, purpura ecchymotique extensif, **céphalées** (imagerie cérébrale en urgence).
!: Hématomes confluents, saignement aux points de ponction : penser à une **CIVD** associée.

Q: Purpura thrombopénique vs purpura vasculaire ?
A: Thrombopénique : **pétéchial et/ou ecchymotique**, **non infiltré**, non nécrotique, souvent associé à des **saignements muqueux**. Vasculaire : **infiltré**, déclive, parfois nécrotique.

Q: Thrombopénies périphériques : mécanismes et exemples ?
A: - **Consommation** : **CIVD** (TP bas, TCA allongé, fibrinogène bas), **MAT** (schizocytes, défaillance d'organe : PTT, SHU)
- **Immuno-allergique** : médicaments, **TIH**
- **Immunologique** : **PTI** (diagnostic d'élimination), ou secondaire (lupus, LLC, DICV, VIH, VHB, VHC, EBV, CMV)
- **Mixte** : paludisme, **dengue**, sepsis
- **Séquestration** (hypersplénisme) : cirrhose, hémopathies

Q: Thrombopénie et grossesse ?
A: - **Thrombopénie gestationnelle** : la plus fréquente, modérée (**> 70 G/L**), 2e–3e trimestre, régresse après l'accouchement, sans risque fœtal
- **Prééclampsie, HELLP** : HTA, protéinurie, hémolyse, cytolyse → urgence obstétricale

Q: Bilan d'une thrombopénie isolée inexpliquée ?
A: **Frottis** (fausse thrombopénie, blastes, schizocytes), **TP/TCA/fibrinogène**, bilan hépatique + échographie abdominale, sérologies **VIH, VHB, VHC**, **électrophorèse des protéines**, **AAN**.
!: Myélogramme non systématique si la thrombopénie est isolée sans autre anomalie.

## 219 | Pathologie du fer chez l'adulte et l'enfant
Q: Définition et épidémiologie de la carence martiale ?
A: Carence en fer par défaut d'**apport**, d'**absorption** ou par **pertes** excessives. **Déficit nutritionnel le plus répandu au monde** ; en France, ~25 % des femmes en âge de procréer. Chez l'adulte des pays riches, **~90 %** des carences viennent d'un **saignement chronique**.

Q: Bases du métabolisme du fer ?
A: - ~80 % du fer est dans les **globules rouges** (hème)
- Stockage sous forme de **ferritine** (foie, macrophages) ; transport sanguin par la **transferrine** (saturation normale 20–45 %)
- Absorption faible (~10 %) dans le **duodénum et le jéjunum proximal** ; l'acidité gastrique est nécessaire
- **Hepcidine** (foie) : dégrade la ferroportine et **bloque** l'absorption et la sortie du fer des macrophages (augmentée dans l'inflammation)

Q: Signes cliniques de la carence martiale ?
A: Souvent asymptomatique ou **asthénie** ; anémie (bien tolérée si chronique) ; carence prolongée : **koïlonychie** (ongles concaves, fragiles), alopécie diffuse, **glossite**, perlèche.
Chez l'enfant : pâleur, asthénie, infections répétées, troubles du comportement alimentaire (**pica**).

Q: Comment affirmer une carence martiale ?
A: **Ferritine seule en 1re intention** : basse (< 30 µg/L environ) = carence.
Si inflammation, insuffisance rénale ou ferritine non contributive : **fer sérique et coefficient de saturation de la transferrine** (bas, < 20 %).

Q: Carence martiale vs anémie inflammatoire ?
A: - **Carence** : fer ↓, capacité de fixation (transferrine) **↑**, CST ↓, **ferritine ↓**
- **Inflammation** : fer ↓, capacité de fixation **↓**, CST ↓ ou normal, **ferritine ↑**, CRP élevée ; anémie souvent **normocytaire**
Autres diagnostics différentiels : thalassémie, anémie sidéroblastique.

Q: Causes de carence martiale chez l'adulte ?
A: - **Pertes chroniques** : **digestives** (ulcère, cancer colorectal, angiodysplasies), **gynécologiques** (ménorragies, fibrome, cancer de l'utérus), plus rarement urinaires
- **Malabsorption** : **maladie cœliaque**, gastrite atrophique (**Biermer** : achlorhydrie), H. pylori, chirurgie bariatrique ou gastrectomie
- Apports insuffisants (végétalisme), besoins accrus (grossesse)

Q: Bilan d'une carence martiale chez l'adulte ?
A: - **Après 40 ans** (ou homme, femme ménopausée) sans orientation : **fibroscopie œso-gastro-duodénale + coloscopie**
- **Sujet jeune, femme non ménopausée** : chercher d'abord une cause **gynécologique**, puis endoscopie haute
- Toujours des **biopsies duodénales et gastriques** (maladie cœliaque, Biermer, H. pylori) ; anti-transglutaminase IgA
- Si endoscopies normales : intestin grêle (vidéocapsule)

Q: Causes et bilan d'une carence martiale chez l'enfant ?
A: Causes : **carence d'apport** (lait de vache avant 1 an, préparations infantiles insuffisantes, régime inadapté), prématurité, règles abondantes chez l'adolescente, malabsorption ou **MICI**.
Bilan orienté : CRP, **calprotectine fécale** (MICI), **anti-transglutaminase IgA** (maladie cœliaque), autres vitamines, endoscopies si besoin.

Q: Traitement d'une carence martiale ?
A: - **Traiter la cause** et assurer des apports suffisants
- **Fer oral** (sels ferreux) **3 à 6 mois**, arrêté quand la **ferritine** est normalisée (contrôle pas avant 3 mois) ; effets : **selles noires**, troubles digestifs
- **Fer IV** si contre-indication ou intolérance au fer oral, malabsorption, ou besoin de reconstitution rapide
!: Crise réticulocytaire vers J7–J10, correction de l'Hb en ~6–8 semaines.

Q: Définition et causes de la surcharge en fer ?
A: Accumulation toxique de fer (radicaux libres) par :
- **Apports parentéraux** : transfusions multiples
- Libération excessive par les globules rouges : **hémolyse**, dysérythropoïèse
- **Absorption intestinale excessive** : surtout **hémochromatose**

Q: Hémochromatose HFE : génétique et épidémiologie ?
A: **Autosomique récessive** ; **homozygotie C282Y** dans 70–95 % des cas ; prévalence ≈ 5 pour 1 000 en France (hétérozygotes : 5–10 %, plus fréquents en Bretagne).
Défaut de régulation négative de l'absorption du fer (déficit en hepcidine).

Q: Signes cliniques de l'hémochromatose ?
A: Vers 30 ans chez l'homme, plus tard chez la femme (protégée par les règles).
- Précoces : **asthénie**, **arthropathie** (2e-3e MCP « poignée de main », accès pseudo-goutteux, chondrocalcinose)
- Tardifs : **hépatopathie** (ALAT modérément élevées, hépatomégalie, **cirrhose, CHC**), **mélanodermie**, **diabète**, **cardiomyopathie**, **hypogonadisme**, ostéoporose

Q: Comment affirmer une surcharge en fer ?
A: **Ferritine + coefficient de saturation de la transferrine**, couplés :
- CST **> 45 %** + ferritine élevée → surcharge probable → **recherche de la mutation C282Y** (consentement écrit)
- Ferritine normale → pas de surcharge
!: Avant de conclure, éliminer les causes fréquentes d'hyperferritinémie (cytolyse, hémolyse, inflammation, alcool) ; une insuffisance hépatique sévère peut élever le CST.

Q: Hyperferritinémie avec CST normal : causes ?
A: **Syndrome métabolique** (hépatosidérose dysmétabolique, la plus fréquente), **alcool**, **inflammation**, **cytolyse** hépatique ou musculaire, hémolyse ; rares : maladie de Still, syndrome d'activation macrophagique.

Q: Bilan d'une hémochromatose confirmée ?
A: Selon la ferritine, le CST et la clinique : recherche des complications (bilan hépatique, glycémie, **ECG et échographie cardiaque**, ostéodensitométrie, bilan hormonal) ; **IRM hépatique** (quantification du fer) ou **biopsie** si doute ou suspicion de cirrhose (ferritine > 1 000 µg/L, transaminases élevées).

Q: Traitement de l'hémochromatose ?
A: **Saignées** répétées, rythme guidé par la ferritine (objectif ≤ 50 µg/L), suspendues si **Hb < 11 g/dL** ; limiter l'alcool (pas de régime pauvre en fer) ; surveillance des complications ; **dépistage des apparentés au 1er degré**.
!: Les **chélateurs** du fer sont réservés aux surcharges secondaires (transfusions).

Q: Quatre causes fréquentes d'hyperferritinémie sans surcharge en fer, et démarche ?
A: **Inflammation**, **cytolyse** hépatique ou musculaire ou **hémolyse**, **alcool** (sauf cirrhose), **syndrome métabolique** (surcharge absente ou faible) : tous avec **CST normal**.
Démarche : 1. NFS, CRP, bilan hépatique, glycémie, lipides, CPK, réticulocytes, haptoglobine ; 2. puis **CST à jeun** (seuil **45 %**).

Q: Métabolisme du fer : besoins et pertes ?
A: Circuit **fermé** : les macrophages recyclent le fer des hématies sénescentes ; l'érythropoïèse utilise **20 à 30 mg/j**. Pertes **1 à 2 mg/j** chez l'homme, **deux fois plus** chez la femme réglée.

Q: Atteintes cardiaque et endocrinienne de l'hémochromatose ?
A: - **Cardiomyopathie** dilatée (rarement restrictive) : troubles du rythme, insuffisance cardiaque
- **Hypogonadisme** (dépilation, impuissance), **diabète** tardif
- Mélanodermie devenue exceptionnelle

Q: Stades de l'hémochromatose et place de l'IRM hépatique ?
A: - **Stade 1** : CST > 45 %, ferritine normale, asymptomatique → pas de bilan d'organe
- **Stades 2–4** : CST > 45 % + ferritine **> 300 µg/L (homme), > 200 (femme)**, ± symptômes → bilan des complications avec **IRM hépatique** (concentration en fer)
- Sans homozygotie C282Y : IRM pour quantifier le fer
!: Biopsie hépatique seulement si suspicion de **cirrhose**.

Q: Thalassémie mineure vs carence martiale ?
A: Thalassémie mineure : origine géographique, **fer sérique normal ou élevé**, **pseudo-polyglobulie** (GR nombreux, Hb subnormale) ; électrophorèse de l'Hb (bêta). **Ne jamais donner de fer.**
!: Dosage fer + transferrine + CST **à jeun** ; fer sérique seul non recommandé.

Q: Causes de carence martiale par malabsorption et carence d'apport ?
A: - Malabsorption : **maladie cœliaque**, **gastrite atrophique** (Biermer), **H. pylori**, gastrectomie, résection du grêle ou **bypass**
- Apport : grossesses rapprochées, malnutrition, buveurs de **thé**, **géophagie** (demander nommément le **kaolin**)
- Enfant : surtout **apport insuffisant** ou besoins accrus

Q: Prévention de la carence martiale chez l'enfant ?
A: Fer chez les **prématurés** et les nourrissons allaités **après 6 mois** ; **lait de suite** (≥ 700 mL/j) jusqu'à 1 an ; **lait de croissance** jusqu'à 3 ans ; puis **deux produits carnés par jour**.
Prévenir des effets du fer oral : **selles noires**, troubles digestifs.

## 296 | Agranulocytose médicamenteuse
Q: Définition de l'agranulocytose ?
A: Neutropénie profonde : PNN **< 0,5 G/L**.

Q: Deux mécanismes d'agranulocytose médicamenteuse ?
A: - **Toxique central** (dose-dépendant) : toxicité médullaire, typiquement **chimiothérapie** (souvent pancytopénie)
- **Immuno-allergique périphérique** (indépendant de la dose) : neutropénie **isolée**, brutale

Q: Médicaments classiquement en cause (hors chimiothérapie) ?
A: **Antithyroïdiens de synthèse**, **métamizole**, **clozapine**, cotrimoxazole et autres sulfamides, β-lactamines à forte dose, carbamazépine… Tout **médicament nouveau** est suspect.

Q: Circonstances de découverte ?
A: - **Fortuite** sur un hémogramme
- **Surveillance** d'un traitement à risque ou d'une chimiothérapie
- **Syndrome infectieux**

Q: Tableau infectieux de l'agranulocytose ?
A: Installation **brutale**, **fièvre** (non documentée dans ~60 %), infection localisée ou généralisée (sepsis), **lésions ulcéro-nécrotiques** des muqueuses (**angine ulcéro-nécrotique**).

Q: Hémogramme dans l'agranulocytose médicamenteuse ?
A: PNN < 0,5 G/L, **isolée** (immuno-allergique) ou dans une **pancytopénie** (toxique) ; **pas de cellules anormales** (blastes).

Q: Place du myélogramme ?
A: **Indispensable**, sauf agranulocytose attendue après chimiothérapie :
- **Diagnostic** : atteinte de la lignée granuleuse
- **Pronostic** : signes de régénération (**promyélocytes** abondants : récupération proche)
- **Étiologique** : éliminer une hémopathie (leucémie aiguë, aplasie)

Q: Enquête étiologique ?
A: Interrogatoire du patient et de l'entourage sur **tous les médicaments** (surtout récents) ; avis et **déclaration au centre de pharmacovigilance**.

Q: Prise en charge en urgence d'une agranulocytose fébrile ?
A: **Urgence** : hospitalisation immédiate, **isolement protecteur**, **hémocultures** (± autres prélèvements), **antibiothérapie empirique IV** (β-lactamine à large spectre) sans attendre ; arrêt de tous les médicaments suspects.

Q: Principes de prise en charge de l'agranulocytose aiguë médicamenteuse ?
A: - **Arrêt immédiat et définitif** du médicament
- Remontée des PNN > 0,5 G/L habituellement **8 à 10 jours** après l'arrêt
- **Certificat** remis au patient interdisant définitivement le médicament ; déclaration de pharmacovigilance
!: Jamais de réintroduction pour « confirmer ». Mortalité **≈ 5 %**.

Q: Pronostic d'une agranulocytose après chimiothérapie ?
A: Durée de quelques jours à quelques semaines selon l'intensité :
- Aplasie **< 7 jours** : risque surtout **bactérien**
- Aplasie **> 7 jours** : risque **fongique** en plus (Candida, Aspergillus)

Q: Agranulocytose médicamenteuse accidentelle sans récupération ?
A: Arrêt définitif du médicament ; en l'absence de restauration spontanée, prise en charge comme une **aplasie médullaire grave**.

Q: Quelle éducation donner sous antithyroïdiens de synthèse ?
A: En cas de **fièvre ou de mal de gorge** : NFS en urgence et arrêt du traitement en attendant le résultat.

## 315 | Leucémies aiguës
Q: Définition d'une leucémie aiguë ?
A: Hémopathie **clonale** d'une cellule souche hématopoïétique : prolifération dans la moelle de cellules immatures bloquées à un stade précoce, les **blastes**, **≥ 20 %** des cellules médullaires au myélogramme.

Q: LAM vs LAL : épidémiologie ?
A: - **LAM** : fréquence croissante avec l'âge (âge médian ~70 ans), ≈ 3 500 cas par an
- **LAL** : surtout l'**enfant** (pic 2–6 ans), second pic après 50 ans ; ≈ 1 000 cas par an ; lignée **B** (majoritaire) ou **T**
- Chez l'enfant : leucémies = **30–35 % des cancers**, dont **80 % de LAL**

Q: Facteurs de risque des leucémies aiguës ?
A: Le plus souvent **aucun**. Sinon :
- **Chimiothérapie** antérieure (alkylants, inhibiteurs de topo-isomérase II), **benzène**, pesticides et solvants
- **Radiations ionisantes**
- Génétique : **trisomie 21**, prédispositions familiales
- Évolution d'un **SMD** ou d'un **SMP** (LMC)
- Virus (EBV, HTLV-1, VIH) pour certaines LAL rares

Q: Signes d'insuffisance médullaire ?
A: - **Anémie** d'installation rapide, mal tolérée
- **Syndrome hémorragique** (thrombopénie ± CIVD) : purpura, saignements muqueux
- **Infections** (neutropénie) : fièvre, **angine ulcéro-nécrotique**, pneumopathie ; examen souvent pauvre

Q: Syndrome tumoral des leucémies aiguës ?
A: Douleurs osseuses, boiterie (enfant), adénopathies, **splénomégalie**, hépatomégalie (LAL ++), **hypertrophie gingivale** (LAM monocytaires), gros testicule, **masse médiastinale** (LAL T : syndrome cave supérieur), atteinte **méningée** (LAL).

Q: Signes de gravité d'une leucémie aiguë ?
A: - Insuffisance médullaire : anémie avec souffrance myocardique, **choc hémorragique**, hémorragie cérébrale, **choc septique**
- **Leucostase** (hyperleucocytose majeure : détresse respiratoire, troubles neurologiques)
- **Syndrome cave supérieur**, atteinte méningée
- **Syndrome de lyse** (IRA, hyperkaliémie)
- **CIVD** (LAM 3 surtout)

Q: Hémogramme dans une leucémie aiguë ?
A: Toujours anormal :
- **Anémie arégénérative** normo- ou macrocytaire
- **Thrombopénie**
- **Neutropénie**
- **Blastes circulants** inconstants (parfois l'essentiel des leucocytes)
!: L'absence de blastes dans le sang n'élimine pas une leucémie aiguë.

Q: Examens du diagnostic d'une leucémie aiguë ?
A: **Myélogramme** : moelle riche, **≥ 20 % de blastes** ; cytochimie (myéloperoxydase + → LAM), **immunophénotypage** (LAM, LAL B, LAL T), **caryotype / FISH**, **biologie moléculaire** (FLT3, NPM1…).
!: Corps d'Auer = LAM.

Q: Leucémie aiguë de l'enfant : circonstances évocatrices et bilan ?
A: Installation en **2 à 3 semaines** : altération de l'état général, fièvre, **douleurs osseuses, boiterie**, pâleur, purpura, ecchymoses, épistaxis, infections traînantes, hépatosplénomégalie, adénopathies, gros testicule, gêne respiratoire.
→ Une atteinte de **2 ou 3 lignées** impose un **myélogramme** avant tout traitement (même sans blastes circulants), complété par une **ponction lombaire** systématique.

Q: Leucémie aiguë promyélocytaire (LAM 3) ?
A: Translocation **t(15;17) PML-RARA**, **CIVD** avec fibrinolyse → urgence hémorragique.
Traitement : **ATRA** (acide tout-trans rétinoïque) + **arsenic**. Excellent pronostic si les premiers jours sont passés.

Q: Syndrome de lyse tumorale : biologie et traitement ?
A: **Hyperkaliémie, hyperphosphatémie, hypocalcémie, hyperuricémie**, insuffisance rénale aiguë.
→ Hyperhydratation, **rasburicase** (contre-indiquée si déficit en G6PD), surveillance biologique rapprochée.

Q: Leucostase ?
A: Hyperleucocytose majeure (> 100 G/L) : détresse respiratoire, troubles neurologiques.
→ Cytoréduction urgente (hydroxyurée, chimiothérapie) ; éviter de transfuser des globules rouges en excès.

Q: Principes du traitement des leucémies aiguës ?
A: Chimiothérapie intensive (**induction** puis **consolidation**), **allogreffe** selon le risque.
LAL : **prophylaxie neuroméningée** (chimiothérapie intrathécale) ; LAL Ph+ : **inhibiteur de tyrosine kinase**. LAL de l'enfant : guérison ~90 %.

Q: Complications aiguës d'une leucémie aiguë de l'enfant à repérer en urgence ?
A: - **Détresse respiratoire** : compression médiastinale, épanchement, leucostase pulmonaire
- **CIVD** : forme hyperleucocytaire (> 100 G/L) ou **LAM promyélocytaire**
- **Insuffisance rénale** : infiltration ou **lyse tumorale** (hyperleucocytose, Burkitt)
- **Troubles de vigilance, céphalées** : leucostase cérébrale

## 316 | Syndromes myélodysplasiques
Q: Définition et épidémiologie des SMD ?
A: Hémopathies myéloïdes **clonales** de la cellule souche : production médullaire **inefficace**, à la fois **quantitative** (cytopénies) et **qualitative** (cellules anormales).
Incidence ≈ 4/100 000/an, jusqu'à 70/100 000 entre 70 et 80 ans ; âge médian **65–70 ans** ; légère prédominance masculine ; **15–20 % des anémies du sujet âgé**.

Q: Causes des SMD ?
A: **Primitifs dans 85 %**. Secondaires (~15 %) :
- **Chimiothérapie** (alkylants, analogues des purines, inhibiteurs de topo-isomérase II), **radiations**
- **Toxiques** : benzène, tabac, solvants
- Autres hémopathies acquises (SMP, aplasie, HPN)
- Maladies constitutionnelles (trisomie 21, anémie de Fanconi, NF1…) : un tiers des rares SMD de l'enfant

Q: Circonstances de découverte et examen clinique d'un SMD ?
A: Souvent **fortuite** sur un hémogramme, ou signes de cytopénie (anémie ++, plus rarement saignements ou infections).
Examen **généralement normal**, **sans syndrome tumoral** (sauf la leucémie myélomonocytaire chronique, frontière avec les SMP, qui peut donner une splénomégalie).

Q: Hémogramme d'un SMD ?
A: - **Anémie** dans ~80 %, **normochrome, normo- ou macrocytaire, arégénérative**, sans carence en B9/B12
- Neutropénie, thrombopénie possibles (avec parfois thrombopathie)
- Frottis : PNN **dégranulés**, **pseudo-Pelger-Huët** (noyau mal segmenté)

Q: Myélogramme et caryotype d'un SMD ?
A: **Myélogramme indispensable** :
- Moelle de **richesse normale ou augmentée**, contrastant avec les cytopénies (hématopoïèse inefficace)
- **Dysmyélopoïèse** : dysérythropoïèse, dysgranulopoïèse, dysmégacaryopoïèse
- Blastes parfois en excès mais **< 20 %**
- Coloration de **Perls** : **sidéroblastes en couronne** (≠ blastes)
**Caryotype médullaire** : diagnostic et pronostic (del(5q), monosomie 7, trisomie 8…).

Q: Diagnostics différentiels d'un SMD ?
A: **Carence en B9 ou B12** (dosages), **aplasie médullaire** et **myélofibrose** (moelle pauvre → biopsie ostéomédullaire), **infiltration médullaire** (hémopathie, métastase), **leucémie aiguë** (≥ 20 % de blastes), autres anémies centrales.

Q: Pronostic et complications des SMD ?
A: Scores **IPSS / IPSS-R** (cytopénies, caryotype, blastes) : faible risque (survie longue) vs haut risque.
Complications : insuffisance médullaire (anémie, **hémorragies** ~15 % des décès, infections), progression vers un haut risque, **transformation en LAM** (~30 %, surtout haut risque), **surcharge en fer** (transfusions).

Q: Traitement selon le risque ?
A: - **Bas risque** : transfusions (± chélation du fer), **agents stimulant l'érythropoïèse** si EPO basse, **lénalidomide** si del(5q), luspatercept
- **Haut risque** : **azacitidine** (hypométhylant), **allogreffe**, seul traitement curateur, si patient éligible

Q: Hémogramme et caryotype dans un SMD : détails ?
A: - Anémie **macrocytaire arégénérative** ; plaquettes normales ou hautes n'excluent pas un SMD ; neutrophiles **dégranulés**, hyposegmentés ; blastes circulants < 20 %
- Monocytes **> 1 G/L** : leucémie myélomonocytaire chronique (**LMMC**)
- Caryotype normal dans ~50 % ; anomalies de **nombre** fréquentes : **del(5q)**, **monosomie 7**, **trisomie 8** ; c'est un élément majeur du **pronostic**

Q: Classification OMS des SMD ?
A: - Dysplasie **unilignée** ou **multilignée**
- **Sidéroblastes en couronne** (> 15 %)
- **Excès de blastes** médullaires (5 à 19 %)
- **SMD avec del(5q)**
- **LMMC** (monocytes > 1 G/L)

Q: Traitement des SMD selon le risque (détail) ?
A: - **Faible risque** : corriger les cytopénies → **transfusions**, **EPO**
- **Haut risque** : améliorer la survie → **agents hypométhylants**, parfois chimiothérapie de LAM, **allogreffe** (seul traitement curatif, sujets jeunes)

## 317 | Syndromes myéloprolifératifs
Q: Définition et classification des syndromes myéloprolifératifs ?
A: Hémopathies myéloïdes **clonales** : hyperplasie médullaire et **production excessive** de cellules matures.
- Lignée granuleuse : **leucémie myéloïde chronique (LMC)**
- Lignée rouge : **polyglobulie de Vaquez**
- Lignée mégacaryocytaire : **thrombocytémie essentielle**, **myélofibrose primitive**
Incidence ~1–2/100 000/an chacun (myélofibrose plus rare) ; âge médian 50–70 ans.

Q: Anomalies moléculaires des syndromes myéloprolifératifs ?
A: - **LMC** : **t(9;22)** (chromosome **Philadelphie**), transcrit **BCR-ABL1**
- **Vaquez** : **JAK2** V617F (~95 %) ou exon 12
- **Thrombocytémie essentielle** : **JAK2**, **CALR** ou **MPL**
- **Myélofibrose** : JAK2, CALR, MPL

Q: Circonstances de découverte selon le syndrome myéloprolifératif ?
A: Souvent **fortuite**.
- **LMC** : altération de l'état général, **splénomégalie**, goutte, priapisme, thrombose
- **Vaquez** : **érythrose**, **prurit à l'eau**, **érythromélalgie**, HTA, céphalées, acouphènes, vertiges, **thromboses** artérielles ou veineuses, splénomégalie
- **Thrombocytémie** : céphalées, thromboses, **saignements**
- **Myélofibrose** : altération de l'état général, **splénomégalie volumineuse**, anémie, cytopénies

Q: Biologie de la LMC en phase chronique ?
A: **Hyperleucocytose** à PNN avec **éosinophilie** et **basophilie**, **myélémie** « équilibrée » ; transcrit **BCR-ABL1** dans le sang ; myélogramme : moelle riche **sans excès de blastes** ; caryotype : t(9;22).

Q: Critères diagnostiques de la polyglobulie de Vaquez ?
A: Majeurs :
1. **Hb > 16,5 g/dL** (homme) ou **> 16** (femme), ou hématocrite > 49 % / 48 %
2. **Biopsie médullaire** hypercellulaire compatible
3. **Mutation JAK2** (V617F ou exon 12)
Mineur : **EPO sérique basse**.
Diagnostic : 3 critères majeurs, ou les 2 premiers + le critère mineur.

Q: Polyglobulie de Vaquez : traitement ?
A: **Saignées** (hématocrite < 45 %) + **aspirine** faible dose ; **hydroxyurée** si haut risque (> 60 ans ou ATCD de thrombose).

Q: Thrombocytémie essentielle ?
A: Plaquettes > 450 G/L persistantes, après élimination d'une **thrombocytose réactionnelle** (carence martiale, inflammation, splénectomie, cancer). Risque de thrombose et, si plaquettes très élevées, d'hémorragie (Willebrand acquis). Aspirine ± hydroxyurée.

Q: Myélofibrose primitive ?
A: **Splénomégalie** souvent volumineuse, **érythromyélémie**, **dacryocytes** (hématies en larme), myélogramme souvent impossible → **biopsie ostéomédullaire** (fibrose). Traitement : ruxolitinib, allogreffe chez le sujet jeune.

Q: LMC : traitement et pronostic ?
A: **Inhibiteurs de tyrosine kinase** (imatinib en chef de file), suivi par **RT-PCR quantitative de BCR-ABL** dans le sang.
Pronostic transformé : évolution vers une phase accélérée ou blastique devenue rare ; **espérance de vie proche de la population générale**.

Q: Thrombose de localisation inhabituelle (Budd-Chiari, thrombose porte) : que rechercher ?
A: Un **SMP**, par la recherche de la mutation **JAK2**, même avec une NFS normale.

Q: Critères diagnostiques de la thrombocytémie essentielle ?
A: (4 majeurs, ou 3 majeurs + le mineur)
- **Plaquettes > 450 G/L**
- Biopsie médullaire : **mégacaryocytes** nombreux, grands, hyperlobulés ; fibrose ≤ grade 1
- **Éliminer** LMC (BCR-ABL1), Vaquez, myélofibrose, SMD
- Mutation **JAK2, CALR ou MPL**
Mineur : pas de cause **réactionnelle**, ou autre marqueur de clonalité.

Q: Critères diagnostiques de la myélofibrose primitive ?
A: Majeurs : biopsie avec **fibrose > grade 1** et anomalies des mégacaryocytes ; élimination des autres SMP et SMD ; mutation **JAK2, CALR ou MPL**.
Mineurs : anémie, leucocytose ≥ 11 G/L, **splénomégalie**, LDH élevées, **érythromyélémie**.

## 318 | Leucémie lymphoïde chronique
Q: Définition et terrain de la LLC ?
A: Prolifération **lymphoïde B monoclonale** de petits lymphocytes matures, infiltrant moelle, ganglions et sang. **Syndrome lymphoprolifératif B le plus fréquent** ; âge médian ≈ **72 ans**.
!: Toute **hyperlymphocytose > 4 G/L persistante après 60 ans** doit faire évoquer une LLC.

Q: Circonstances de découverte de la LLC ?
A: - Le plus souvent **hyperlymphocytose isolée** chez un patient **asymptomatique**
- Parfois **polyadénopathies** (fermes, indolores, symétriques, non compressives) et/ou **splénomégalie**
- Plus rarement une complication : **infection**, cytopénie auto-immune, cytopénies centrales

Q: Comment prouver la clonalité et le diagnostic de LLC ?
A: **Immunophénotypage des lymphocytes sanguins** (cytométrie de flux) :
- **Monotypie** des chaînes légères (toutes kappa ou toutes lambda ; normalement 2/3 κ, 1/3 λ)
- Lymphocytes B **CD5+** (marqueur normalement T) et **CD23+**
- **Score de Matutes ≥ 4** (sur 5)
Critère quantitatif : lymphocytes B monoclonaux **> 5 G/L** persistants.
!: Le myélogramme n'est pas nécessaire au diagnostic.

Q: Aspect du frottis dans la LLC ?
A: Petits lymphocytes **monomorphes**, d'aspect banal, chromatine dense, et **ombres de Gumprecht** (cellules éclatées à l'étalement), très évocatrices.

Q: Classification de Binet ?
A: - **A** : < 3 aires lymphoïdes atteintes, Hb ≥ 10 g/dL, plaquettes ≥ 100 G/L
- **B** : ≥ 3 aires
- **C** : Hb < 10 g/dL ou plaquettes < 100 G/L

Q: Quand traiter une LLC ?
A: Seulement si **maladie évolutive** : adénopathies volumineuses ou qui augmentent vite, **splénomégalie** importante, **cytopénies** (stade C), symptômes B. Sinon : **surveillance** (stade A).
Avant traitement : **del(17p) / mutation TP53** et statut **IGHV** → **inhibiteurs de BTK** ou **vénétoclax** + anti-CD20 (les chimio-immunothérapies reculent).

Q: Prévention infectieuse dans la LLC ?
A: Hypogammaglobulinémie fréquente → **dès le diagnostic** : vaccins **pneumocoque**, **Haemophilus**, **grippe** annuelle, COVID ; vaccins vivants contre-indiqués ; Ig substitutives si infections répétées avec hypogammaglobulinémie.

Q: Complications de la LLC ?
A: - **Infections** (hypogammaglobulinémie) : 1re cause de décès
- **Auto-immunes** : AHAI, PTI
- **Syndrome de Richter** (transformation en lymphome agressif)
- Seconds cancers

## 320 | Myélome multiple
Q: Définition et épidémiologie du myélome ?
A: Hémopathie lymphoïde : prolifération de **plasmocytes** tumoraux dans la **moelle**, sécrétant une **immunoglobuline monoclonale**.
≈ 1 % des cancers, 10 % des hémopathies malignes, 4 000 à 5 000 cas par an ; âge médian ≈ 70 ans.

Q: Critères diagnostiques d'un myélome symptomatique ?
A: Immunoglobuline monoclonale sanguine et/ou urinaire + **plasmocytose médullaire > 10 %** + au moins :
- un critère **CRAB**, et/ou
- un critère **SLiM** : plasmocytes **> 60 %**, ratio des chaînes légères libres **> 100**, **plus d'une lésion focale** en IRM ou TEP

Q: Seuils des critères CRAB ?
A: - **C** : calcémie **> 2,75 mmol/L** (ou > 0,25 au-dessus de la normale)
- **R** : créatinine **> 177 µmol/L** ou clairance **< 40 mL/min**
- **A** : Hb **< 10 g/dL** (ou 2 g/dL sous la normale)
- **B** : **au moins une lésion ostéolytique** > 5 mm (radio, TDM, TEP)

Q: Pic monoclonal : comment l'identifier et le typer ?
A: - **Électrophorèse des protéines** : pic à **bande étroite**, le plus souvent en zone **gamma** (parfois bêta)
- **Immunofixation** : confirme et type la chaîne lourde et la chaîne légère (myélome : **IgG** > IgA ; **kappa** 2/3, lambda 1/3)
- **Chaînes légères libres sériques** : indispensables dans le **myélome à chaînes légères** (~20 % : pas de pic, **hypogammaglobulinémie**) et pour le suivi
- Recherche d'une protéinurie de Bence Jones (urines)

Q: MGUS vs myélome indolent ?
A: - **MGUS** : pic **< 30 g/L**, plasmocytes **< 10 %**, **pas de CRAB** ; très fréquente (3 % après 50 ans, 5–10 % après 70 ans) ; risque d'évolution ≈ **1 %/an** → surveillance
- **Myélome indolent** : pic ≥ 30 g/L et/ou plasmocytes 10–60 %, sans CRAB ni SLiM → surveillance

Q: Circonstances de découverte d'un myélome ?
A: - **Fortuite** (myélome indolent, VS ou protides élevés)
- **Anémie**
- **Douleurs osseuses** inflammatoires (squelette axial), **fractures** pathologiques (tassements vertébraux)
- **Insuffisance rénale aiguë**, **hypercalcémie**
- Complications : **infections** (bactéries encapsulées), **compression médullaire**, **plasmocytome**, **amylose AL**

Q: Aspect radiologique typique des lésions du myélome ?
A: **Lacunes « à l'emporte-pièce »** sans réaction périphérique, typiquement à la **voûte du crâne** (aspect « lunaire »). Bilan par **TDM corps entier faible dose** (ou TEP / IRM).
!: Les lésions lytiques fixent peu en scintigraphie osseuse.

Q: Complications rénales du myélome ?
A: Insuffisance rénale chez ~20 % au diagnostic, **urgence** :
- **Néphropathie à cylindres myélomateux** (cause principale) : précipitation des chaînes légères avec l'uromoduline → nécrose tubulaire
- **Hypercalcémie**, déshydratation
- **Iatrogène** : **AINS**, **produits de contraste iodés**
- Plus rarement : **amylose AL**, maladie de Randall (dépôts)
!: Dissociation : protéinurie de Bence Jones non détectée par la bandelette (qui détecte l'albumine).

Q: Hypercalcémie du myélome : signes et prise en charge ?
A: Fréquente (révélatrice dans 15–30 %), **urgence** surtout > 3,7 mmol/L.
Signes : asthénie, **soif**, syndrome polyuro-polydipsique, douleurs abdominales, constipation, **confusion** ; **ECG** (QT court, troubles de conduction et du rythme).
Traitement : hospitalisation, **hyperhydratation au sérum physiologique**, **bisphosphonates IV**, traitement du myélome.

Q: Facteurs favorisant l'insuffisance rénale du myélome ?
A: **Déshydratation**, **AINS**, **produits de contraste iodés**, hypercalcémie, diurétiques.
!: Hydrater et éviter les néphrotoxiques chez tout patient myélomateux.

Q: Principes du traitement ?
A: Sujet jeune : induction (anti-CD38, bortézomib, lénalidomide, dexaméthasone) puis **autogreffe** (melphalan forte dose) et entretien par lénalidomide.
Sujet âgé : associations sans autogreffe. **Bisphosphonates** ; prophylaxie antithrombotique sous lénalidomide ; prophylaxie du zona sous bortézomib.

Q: Maladie de Waldenström ?
A: **Lymphome B indolent** : prolifération médullaire de **lymphoplasmocytes** (> 10 %) avec **IgM monoclonale**.
Clinique : syndrome tumoral (adénopathies, hépatosplénomégalie), cytopénies, **syndrome d'hyperviscosité**, manifestations dysimmunitaires (neuropathie anti-MAG, cryoglobulinémie, cytopénies auto-immunes).

Q: MGUS : risque d'évolution ?
A: ~**1 % par an** : **myélome** (MGUS IgG ou IgA), **Waldenström** (MGUS IgM), autre lymphome de bas grade, **amylose AL**.

Q: Myélome « asymptomatique » à traiter quand même : quels critères (SLiM) ?
A: Un seul suffit : **plasmocytose médullaire > 60 %**, **rapport des chaînes légères libres > 100**, **plus d'une lésion focale** à l'IRM ou au TEP.

Q: Myélome : que signifie une albuminurie importante ?
A: Une protéinurie myélomateuse est surtout faite de **chaînes légères** (Bence-Jones). Une **albuminurie > 1 g/24 h** (protéinurie glomérulaire) doit faire chercher une **amylose AL** ou une autre maladie de dépôts (Randall).

Q: Complications de la maladie de Waldenström ?
A: **Hyperviscosité**, cytopénies (envahissement médullaire), **Willebrand acquis**, neuropathie, cryoglobulinémie, **amylose AL**, transformation en lymphome B de haut grade.

## 220 | Adénopathie superficielle
Q: Définition d'une adénopathie et diagnostics différentiels ?
A: Tuméfaction acquise d'un ganglion **> 1 cm** dans un territoire superficiel (> 0,5 cm en épitrochléen, > 1,5–2 cm en inguinal).
Différentiels : lipome, sarcome, tumeur **parotidienne** ou **sous-maxillaire**, nodule **thyroïdien** (mobile à la déglutition), kyste congénital, **hidrosadénite** (aisselle), **anévrisme** (pulsatile), **hernie** inguinale ou crurale. Échographie si doute.

Q: Interrogatoire devant une adénopathie ?
A: Âge, symptômes ORL, **vaccinations**, **voyages**, cancer, tabac, **médicaments** (hydantoïnes), métier, **contact animal** (griffure de chat, gibier), **altération de l'état général**, **fièvre**, **sueurs**, **prurit**, douleurs osseuses, éruption, signes dans le territoire de drainage, signes hémorragiques ou anémiques.

Q: Examen clinique devant une adénopathie ?
A: Préciser **adénopathie unique ou polyadénopathie** ; examiner **toutes les aires** (cervicales, sous-mandibulaires, occipitales, **sus-claviculaires**, axillaires, épitrochléennes, inguinales) : taille, consistance, douleur, mobilité ; rechercher **splénomégalie**, hépatomégalie, hypertrophie amygdalienne ; **schéma daté**.

Q: Signes de gravité d'une adénopathie ?
A: Localisation **sus-claviculaire** (toujours pathologique ; à gauche : **ganglion de Troisier**), consistance dure, fixée, taille > 2 cm, évolution > 1 mois, AEG, signes B.

Q: Adénopathie localisée : premier réflexe et causes ?
A: Examiner tout le **territoire de drainage** : sphère ORL et dents (cervical), sein (axillaire), membres inférieurs, périnée et organes génitaux (inguinal).
- **Infection locale** : porte d'entrée, **griffes du chat**, tularémie (gibier), **IST** en inguinal (syphilis, chancre mou, lymphogranulomatose vénérienne), **tuberculose**, toxoplasmose
- **Tumeur solide** du territoire (sus-claviculaire gauche → abdomen, pelvis, sein, poumon)
- **Lymphome**

Q: Causes d'adénopathie cervicale ?
A: - **Infectieuses** : infection ORL ou dentaire, **EBV, CMV, toxoplasmose**, HSV, adénite à pyogènes, **tuberculose** ou mycobactérie atypique, griffes du chat, pasteurellose, tularémie
- **Tumorales** : **lymphome**, leucémie, **métastase** (cancer des VADS chez l'adulte fumeur)
- **Inflammatoires** : granulomatoses (sarcoïdose), Castleman, histiocytose, maladie de Still, fièvres périodiques

Q: Adénopathies chez l'enfant : particularités ?
A: Très fréquentes, surtout **cervicales**, dans un contexte **infectieux** banal (rhinopharyngites) : petites (< 1 cm), souples, mobiles → aucun examen nécessaire.
Évoquer une cause **tumorale** (leucémie, lymphome) devant une adénopathie **froide isolée évoluant depuis plus de 2 mois**, des signes généraux, un syndrome tumoral, des signes d'insuffisance médullaire ; une cause **inflammatoire** devant des signes systémiques récurrents.
Examens si besoin : NFS, CRP, LDH, IDR, sérologies **EBV, CMV, toxoplasmose, Bartonella**, échographie.

Q: Polyadénopathies : causes et bilan ?
A: Causes : **viroses** (EBV, CMV, **VIH**, rubéole), toxoplasmose, syphilis, tuberculose ; **LLC, lymphomes**, leucémies ; **lupus**, sarcoïdose ; **médicaments** (hydantoïnes, DRESS).
Bilan : **NFS avec frottis**, CRP, **LDH**, sérologies **VIH**, EBV, CMV, toxoplasmose, syphilis, radiographie thoracique ; immunophénotypage si lymphocytose ; bilan auto-immun selon le contexte.

Q: Cytoponction, biopsie, exérèse : indications ?
A: - **Cytoponction** : simple et rapide, microbiologie, orientation (cellules lymphomateuses, cellules de Reed-Sternberg) ; mais **une cytoponction normale n'élimine pas un lymphome**
- **Biopsie-exérèse chirurgicale** du ganglion entier : **indispensable** pour affirmer et typer un lymphome ; devant toute adénopathie **chronique** de l'adulte ; avec fragment frais (cytogénétique, biologie moléculaire, cultures dont BK)
!: Jamais de corticoïdes avant le diagnostic : ils peuvent masquer un lymphome.

Q: Imagerie devant une adénopathie ?
A: - **Échographie** : confirmer qu'il s'agit d'un ganglion ; échographie abdominale (adénopathies profondes, splénomégalie)
- **Radiographie thoracique** : médiastin, poumon (tuberculose, cancer)
- **TDM** du territoire de drainage pour une adénopathie isolée (abdomino-pelvienne si sus-claviculaire gauche)
- **TDM cervico-thoraco-abdomino-pelvienne** et **TEP-TDM** dans le bilan d'un lymphome

Q: Causes infectieuses classiques d'adénopathies ?
A: **Tuberculose** ganglionnaire (fistulisation), **maladie des griffes du chat** (Bartonella henselae), toxoplasmose, MNI, VIH, syphilis.

Q: Causes de polyadénopathie ?
A: - **Hémopathies** : lymphome (évolution chronique, signes B), **leucémie aiguë** (cytopénies, blastes)
- **Infections** : **VIH, CMV, EBV, toxoplasmose**, tuberculose, **syphilis secondaire**, brucellose, leishmaniose viscérale
- **Inflammatoires** : sarcoïdose, lupus, PR, **Still**, **Kawasaki**
- Médicaments (**hydantoïne**), histiocytoses, syndrome d'activation macrophagique

Q: Biopsie ganglionnaire : quand et comment ?
A: **Indispensable** chez l'adulte devant une adénopathie **persistant > 3–4 semaines**. Prélèvement en partie **frais et congelé** (histologie, immunohistochimie, biologie moléculaire) : seul moyen de classer un lymphome.
Chez l'enfant, en 2e intention : < 1–2 cm → surveiller ; > 1–2 cm inflammatoire → antibiotique d'épreuve ou ponction ; indolore → biopsie.
!: Devant une adénopathie, chercher un **mélanome** dans le territoire drainé.

## 319 | Lymphomes malins
Q: Signes pouvant faire suspecter un lymphome ?
A: Très variables selon le type :
- **Syndrome tumoral** : adénopathies, splénomégalie, hépatomégalie, mais aussi tout organe (SNC, tube digestif, peau, ORL)
- **Compression** : syndrome cave supérieur, insuffisance rénale obstructive, occlusion
- **Signes B** (fièvre, sueurs nocturnes, amaigrissement), **prurit**
- Passage sanguin découvert sur un hémogramme ; syndromes biologiques (activation macrophagique, lyse tumorale)

Q: Trois urgences pouvant révéler un lymphome ?
A: - **Syndrome cave supérieur** par masse médiastinale (œdème « en pèlerine », turgescence jugulaire, circulation collatérale, orthopnée, toux)
- **Masse abdominale rapidement progressive** (lymphome de **Burkitt** de l'enfant ou de l'adulte jeune) avec risque de **lyse tumorale spontanée**
- **Compression médullaire ou radiculaire**

Q: Classification des lymphomes ?
A: - **Lymphome de Hodgkin** : adulte jeune, atteinte surtout **sus-diaphragmatique**, grandes **cellules de Reed-Sternberg** dans un infiltrat inflammatoire
- **Lymphomes non hodgkiniens** : B (les plus fréquents) ou T
- LNH B : **petites cellules** (folliculaire, manteau, zone marginale, lymphocytique), **B diffus à grandes cellules**, **Burkitt**

Q: Facteurs étiologiques des lymphomes non hodgkiniens ?
A: Souvent aucun. Sinon :
- **Virus** transformants : **EBV**, **HTLV-1**, **HHV-8** ; infections chroniques : **H. pylori** (MALT gastrique), **VHC**
- **Immunodépression** congénitale ou acquise (**VIH** ++, greffe)
- **Maladies auto-immunes** (Sjögren)

Q: Lymphome de Hodgkin : terrain et cellule caractéristique ?
A: Adulte jeune (15–35 ans) et deuxième pic après 60 ans. **Cellules de Reed-Sternberg** (CD15+, CD30+) ; association à l'EBV.

Q: Définition des signes B ?
A: **Fièvre** > 38 °C pendant > 8 jours sans infection, **sueurs nocturnes** profuses, **amaigrissement** > 10 % en 6 mois.

Q: Comment faire le diagnostic histologique d'un lymphome ?
A: **Biopsie** (idéalement chirurgicale) d'une adénopathie ou d'un organe atteint, envoyée **rapidement à l'état frais** :
- Apposition (cytologie)
- Fixation et inclusion en paraffine (histologie, IHC)
- **Congélation** (biologie moléculaire)
- Culture (cytogénétique)
- Tumorothèque (avec consentement)

Q: Imagerie du bilan d'un lymphome ?
A: - Radiographie thoracique (médiastin)
- **TDM thoraco-abdomino-pelvienne** : extension, choix du site de biopsie, lésions cibles
- **TEP-TDM au FDG** : stadification (Hodgkin, B diffus à grandes cellules, folliculaire), **évaluation de la réponse** (Deauville) ; elle remplace souvent la biopsie ostéomédullaire
- Selon la clinique : IRM cérébrale, TDM cervicale ; bilan préthérapeutique (**échographie cardiaque**, EFR)

Q: Classification d'Ann Arbor ?
A: - **I** : 1 territoire ganglionnaire
- **II** : ≥ 2 territoires du **même côté** du diaphragme
- **III** : territoires **des deux côtés** du diaphragme
- **IV** : atteinte extraganglionnaire diffuse (foie, moelle, poumon…)

Q: Lymphome B diffus à grandes cellules (DLBCL) ?
A: Le **LNH le plus fréquent**, agressif. Traitement : **R-CHOP** (rituximab, cyclophosphamide, doxorubicine, vincristine, prednisone). Pronostic : score **IPI**.

Q: Translocations caractéristiques des lymphomes ?
A: - **t(14;18)** BCL2 : lymphome folliculaire (indolent)
- **t(8;14)** MYC : lymphome de Burkitt (très agressif, lyse tumorale)
- **t(11;14)** cycline D1 : lymphome du manteau

Q: Complications tardives du traitement d'un Hodgkin ?
A: **Seconds cancers** (sein après irradiation médiastinale), **cardiopathies** (anthracyclines, radiothérapie), hypothyroïdie, toxicité pulmonaire (bléomycine).

## 275 | Splénomégalie
Q: Définition d'une splénomégalie ?
A: Rate augmentée de volume, donc **palpable** (une rate normale n'est pas palpable chez l'adulte) ; confirmation par l'**imagerie** en cas de doute (obésité) ; > 13 cm à l'échographie.

Q: Comment palper une rate ?
A: Patient en décubitus dorsal, jambes demi-fléchies, palpation douce **synchrone de la respiration** : masse de l'hypochondre gauche qui **s'abaisse à l'inspiration**, bord antérieur **crénelé**, **matité** ; peut dépasser l'ombilic. Variante en décubitus latéral droit.
Noter sur un **schéma** le débord costal (ligne médio-claviculaire) pour le suivi.

Q: Diagnostics différentiels cliniques d'une splénomégalie ?
A: Tumeur de l'**estomac**, du **pancréas** ou du **côlon gauche** (non mobiles à l'inspiration), tumeur du **lobe gauche du foie**, tumeur du **rein gauche** (contact lombaire).

Q: Signes évocateurs d'une hépatopathie associée ?
A: Hépatomégalie ; **hypertension portale** (circulation collatérale, ascite) ; **insuffisance hépatocellulaire** (angiomes stellaires, érythrose palmaire, ictère, astérixis, confusion).

Q: Infarctus splénique : signes et conduite ?
A: Douleur de l'**hypochondre gauche** irradiant à l'**épaule gauche**, **fièvre**, parfois épanchement pleural gauche → **TDM abdominale en urgence**. Causes : hémopathies (SMP, lymphome), endocardite, drépanocytose.

Q: Examens biologiques de première intention devant une splénomégalie ?
A: - **NFS, réticulocytes, frottis** : cytopénies, polyglobulie, thrombocytose, hyperleucocytose, myélémie, anémie régénérative (hémolyse)
- **Bilan hépatique**, **électrophorèse des protéines** (pic monoclonal, bloc β-γ de cirrhose, hypergammaglobulinémie), hémostase, **CRP**, **marqueurs d'hémolyse** (LDH, haptoglobine, bilirubine)
!: Un **hypersplénisme** donne une pancytopénie **modérée** (plaquettes souvent > 50 G/L).

Q: Imagerie devant une splénomégalie ?
A: - **Échographie-doppler abdominale** : taille, foie, **hypertension portale**, thrombose porte ou sus-hépatique, adénopathies
- **TDM thoraco-abdominale** : structure de la rate, adénopathies profondes

Q: Grandes causes de splénomégalie ?
A: - **Hypertension portale** : **cirrhose**, thrombose porte, Budd-Chiari
- **Hémopathies** : SMP, lymphomes, LLC, Waldenström (**pas le myélome**)
- **Hémolyses** : héréditaires (sphérocytose, thalassémie ; pas la drépanocytose de l'adulte, rate atrophique) ou acquises
- **Infections** : **endocardite**, tuberculose, **MNI**, CMV, VIH, hépatites, **paludisme**, **leishmaniose viscérale**
- **Maladies inflammatoires** (lupus, Still, sarcoïdose, Felty) et **de surcharge** (Gaucher, amylose)

Q: Hémopathies responsables d'une splénomégalie ?
A: - **Syndromes myéloprolifératifs** : LMC, Vaquez, thrombocytémie, **myélofibrose** (splénomégalie massive)
- **Syndromes lymphoprolifératifs B** : lymphomes (Hodgkin et non hodgkiniens), **LLC**, Waldenström, leucémie à tricholeucocytes
!: Le **myélome** ne donne pas de splénomégalie.

Q: Mesures avant et après une splénectomie ?
A: - **Vaccins** (≥ 2 semaines avant si possible) : **pneumocoque** (conjugué puis 23-valent 2 mois après), **Haemophilus b**, **méningocoques ACWY et B**, **grippe** annuelle, mise à jour des autres vaccins
- **Pénicilline V** au moins **2 ans chez l'adulte**, **5 ans chez l'enfant**
- **Éducation** : toute fièvre impose de consulter et une antibiothérapie urgente (**C3G**)

Q: Complications d'une splénomégalie ?
A: **Rupture** (MNI, traumatisme), **infarctus splénique**, **hypersplénisme** (cytopénies par séquestration).

Q: Hémolyses chroniques responsables de splénomégalie ?
A: - **Corpusculaires héréditaires** : hémoglobinopathies, **sphérocytose**, déficits en **G6PD** ou pyruvate kinase
- **Extracorpusculaires** acquises : **AHAI**, microangiopathies thrombotiques
Orientent : ictère, urines foncées, anémie régénérative, haptoglobine basse, bilirubine libre et LDH élevées.
Autres causes : lupus, sarcoïdose, maladies de surcharge, EBV, CMV, hépatites, **paludisme**.

## 216 | Hémostase et syndrome hémorragique d'origine hématologique
Q: Définition du syndrome hémorragique d'origine hématologique ?
A: Saignement **anormal** provoqué ou aggravé par une anomalie **acquise ou constitutionnelle** de l'hémostase.

Q: Les étapes de l'hémostase ?
A: 1. **Hémostase primaire** : plaquettes, endothélium, **facteur Willebrand** (adhésion via GPIb) et **fibrinogène** (agrégation via GPIIb-IIIa) → clou plaquettaire
2. **Coagulation** : déclenchée par le **facteur tissulaire** (FVIIa), activation de X (et de IX avec le VIII), prothrombinase (Xa + V) → **thrombine** → fibrine
3. **Fibrinolyse** : dissolution du caillot (plasmine)

Q: Interrogatoire et examen devant une suspicion de syndrome hémorragique ?
A: - **Antécédents hémorragiques** personnels (chirurgie, extraction dentaire, accouchement, transfusion) et **familiaux**, ménorragies, carence martiale
- Type de saignement : **cutanéo-muqueux** (purpura, épistaxis, gingivorragies) vs **profond** (hématomes, hémarthroses) ; spontané ou provoqué
- **Médicaments** (antiplaquettaires, anticoagulants)
- Examen : saignements, anémie, signes d'hépatopathie, d'insuffisance rénale, de lupus, d'hémopathie, de cancer

Q: Saignement cutanéo-muqueux vs hématomes profonds : quelle orientation ?
A: - **Cutanéo-muqueux** (purpura, épistaxis, gingivorragies, ménorragies) : **hémostase primaire** (plaquettes, Willebrand)
- **Hémarthroses, hématomes musculaires** : **coagulation** (hémophilie)

Q: Examens de première intention devant un syndrome hémorragique ?
A: **NFS avec plaquettes**, **TP (temps de Quick)**, **TCA**, **fibrinogène** ; puis selon les résultats : dosages de facteurs, étude du Willebrand, fonctions plaquettaires.
!: Thrombopénie sans aucun saignement : vérifier l'absence d'**agrégats à l'EDTA** (contrôle sur tube citraté).

Q: Seuils indicatifs de risque hémorragique spontané ?
A: - Plaquettes **< 50–70 G/L** (anormal < 150)
- **TP < 30 %** (anormal < 70 %)
- **TCA** > 1,2 (1,3 chez l'enfant) : risque selon la cause
- **Fibrinogène < 0,5–0,8 g/L** (anormal < 2)
- Facteurs II, V, VII, IX, X, XI **< 30 %** ; Willebrand et VIII < 30 %

Q: Que explorent le TP et le TCA ?
A: - **TP** : voie extrinsèque (facteurs **VII**, X, V, II, fibrinogène)
- **TCA** : voie intrinsèque (facteurs **XII, XI, IX, VIII**) et voie commune

Q: Facteurs vitamine K-dépendants ?
A: **II, VII, IX, X** (+ protéines C et S).

Q: TCA allongé isolé : causes et test clé ?
A: Hémophilie A (VIII) ou B (IX), Willebrand, déficit en XI ou XII, **anticoagulant circulant** (lupique ou anti-VIII acquis), héparine.
Test : **TCA du mélange** (malade + témoin) : corrigé → déficit en facteur ; non corrigé → anticoagulant circulant (indice de Rosner).

Q: TP et TCA allongés : comment distinguer carence en vitamine K, insuffisance hépatique et CIVD ?
A: - **Carence en vitamine K** : facteur **V normal**
- **Insuffisance hépatocellulaire** : facteur **V bas**
- **CIVD** : fibrinogène bas, **plaquettes basses**, **D-dimères élevés**

Q: Hémophilie : transmission, sévérité, interdits ?
A: **Récessive liée à l'X** (garçons, révélée à l'âge de la marche ; TCA allongé, dosage des facteurs VIII ou IX). A (VIII, ~80 %) ou B (IX).
Sévère < 1 %, modérée 1–5 %, mineure 5–40 %.
!: Pas d'injection IM, pas d'aspirine ni d'AINS. Traitement : facteur substitutif, émicizumab (A), desmopressine (A mineure).

Q: Hémophilie acquise : quand l'évoquer ?
A: Saignements graves (hématomes étendus) chez un **sujet âgé** ou en **post-partum**, sans antécédent, avec **TCA allongé non corrigé** par le plasma témoin : **auto-anticorps anti-VIII** (associé à des maladies auto-immunes, cancers, grossesse).

Q: Maladie de Willebrand ?
A: Maladie hémorragique constitutionnelle **la plus fréquente**, autosomique (type 1 dominant le plus fréquent). Saignements **cutanéo-muqueux**.
Dosages : VWF:Ag, VWF:activité, facteur VIII. Traitement : **desmopressine** (type 1), concentrés de VWF.

Q: Thrombopathie : quand l'évoquer et causes ?
A: Saignements **cutanéo-muqueux** inexpliqués avec **plaquettes, TP et TCA normaux**.
- Surtout **acquises** : **médicaments** (antiplaquettaires, AINS, certains antibiotiques et antidépresseurs), hémopathies (SMP, SMD, gammapathies), insuffisance rénale
- Constitutionnelles rares : **thrombasthénie de Glanzmann** (GPIIb-IIIa)

Q: CIVD : biologie et causes ?
A: Activation diffuse de la coagulation, avec saignements et/ou thromboses.
Biologie précoce : **thrombopénie**, **baisse du fibrinogène**, **PDF / D-dimères élevés** ; TP et TCA allongés de façon variable ; facteur V plus abaissé que II, VII, X.
Causes : **sepsis**, cancers, **LAM 3**, hémolyse intravasculaire ; **obstétricales** (hématome rétroplacentaire, embolie amniotique, prééclampsie, mort fœtale) ; chirurgie et **polytraumatisme**, brûlures ; envenimations.

Q: Amplification et régulation de la coagulation, fibrinolyse ?
A: - La **thrombine** amplifie sa propre production en activant **V, VIII et XI**, puis transforme le fibrinogène en fibrine, stabilisée par le **XIII**
- Régulation : **antithrombine** (surtout Xa et IIa, renforcée par l'héparine), **protéines C et S** (vitamine K-dépendantes)
- **Fibrinolyse** : plasminogène → **plasmine** (par t-PA, u-PA) → **PDF et D-dimères**

Q: Hémophilie A acquise : terrain et biologie ?
A: **Sujet âgé** ou femme en **post-partum**, syndrome hémorragique récent ; **TCA allongé non corrigé** par le plasma témoin, **facteur VIII bas** (auto-anticorps).

Q: Comment diagnostiquer une CIVD ?
A: **Score** à partir de tests simples, répétés : **plaquettes**, **fibrinogène**, **TP** (temps de Quick), **D-dimères/PDF**. Fibrinolyse secondaire : PDF et D-dimères élevés.

## 226 | Thrombose veineuse profonde et embolie pulmonaire
Q: Définitions : TVP proximale, TVP distale, EP, EP à haut risque ?
A: - **TVP** : obstruction d'une veine profonde par un thrombus (surtout aux membres inférieurs)
- **Proximale** : poplitée et au-dessus ; **distale** : sous-poplitée (tibiales, fibulaires, veines musculaires)
- **EP** : migration d'un thrombus dans les artères pulmonaires
- **EP à haut risque** : **PAS < 90 mmHg** ou chute de la PAS **≥ 40 mmHg pendant plus de 15 min**, sans autre cause (mortalité **> 25 %**)

Q: Physiopathologie de la MTEV ?
A: **Triade de Virchow** : **stase** veineuse (chirurgie, immobilisation), **lésion pariétale** (sepsis, événement aigu), **hypercoagulabilité** (thrombophilies héréditaires ou acquises, cancer, inflammation, grossesse).

Q: Facteurs de risque transitoires de MTEV ?
A: - **Majeurs** (dans les 3 derniers mois) : **chirurgie** sous AG > 30 min (orthopédie, neurochirurgie, cancérologie), **fracture** ou **plâtre** d'un membre inférieur, **alitement médical > 3 jours** (AVC, insuffisance cardiaque, sepsis), contraception œstroprogestative, **grossesse et post-partum**, THM
- **Mineurs** : traumatisme non plâtré avec mobilité réduite, **voyage prolongé** (avion > 6 h)

Q: Facteurs de risque persistants de MTEV ?
A: **Cancer actif**, thrombophilies (SAPL, déficit en antithrombine, protéine C ou S, facteur V Leiden, mutation de la prothrombine), **MICI**, syndrome néphrotique, antécédent de MTEV, âge, obésité.

Q: Signes cliniques de TVP et d'EP ?
A: - **TVP** : douleur du membre inférieur, **œdème unilatéral**, dilatation veineuse superficielle (sans varices) ; parfois asymptomatique
- **EP** : **douleur thoracique** basithoracique, **dyspnée**, crachats hémoptoïques, **tachycardie**, lipothymie, **syncope**, **choc** avec signes droits
!: Signes peu spécifiques : la probabilité clinique (Wells, Genève révisé) guide la démarche.

Q: Stratégie diagnostique devant une suspicion d'EP stable ?
A: 1. **Probabilité clinique** (Wells, Genève révisé)
2. Faible ou intermédiaire → **D-dimères** (seuil ajusté à l'âge après 50 ans : âge × 10 µg/L) ; négatifs = EP exclue
3. Forte, ou D-dimères positifs → **angioscanner thoracique** (scintigraphie V/Q si contre-indication)

Q: D-dimères : intérêt et limites ?
A: Produits de dégradation de la fibrine, **non spécifiques**, excellente **valeur prédictive négative** : sous le seuil, ils éliminent une TVP ou une EP si la probabilité **n'est pas forte**.
Seuil **< 500 µg/L**, ajusté à l'âge (âge × 10) **pour l'EP seulement**, pas pour la TVP.
!: Inutiles si la probabilité est forte ou si l'EP est grave.

Q: Règle PERC ?
A: Chez un patient à **faible probabilité**, l'EP est exclue sans D-dimères si les 8 critères sont réunis : âge < 50 ans, FC < 100/min, SpO₂ ≥ 95 %, pas d'hémoptysie, pas d'œstrogènes, pas d'ATCD de MTEV, pas de chirurgie ou traumatisme < 4 semaines, pas d'œdème unilatéral de jambe.

Q: Écho-doppler veineux : place et limites ?
A: - **TVP** : examen de 1re intention, sans contre-indication ; **veine incompressible** ; limites : obésité, plâtre, plaie, douleur
- **EP** : une **TVP proximale** + suspicion d'EP suffit à retenir l'EP ; examen de 1re intention chez la **femme enceinte** ou l'**insuffisant rénal sévère**

Q: Angioscanner, scintigraphie, échographie cardiaque dans l'EP ?
A: - **Angioscanner** : référence (lacunes endovasculaires) ; montre aussi les diagnostics différentiels ; contre-indiqué si allergie ou insuffisance rénale sévère
- **Scintigraphie V/Q** : si angioscanner impossible ; souvent non conclusive en cas de maladie respiratoire
- **Échographie cardiaque** : dilatation du VD ; examen clé au lit d'un patient instable

Q: EP à haut risque : démarche et traitement ?
A: Urgence vitale : **angioscanner** si l'état le permet, sinon **échographie cardiaque au lit** (dilatation du VD).
Traitement : **fibrinolyse** (sauf contre-indication absolue) + **HNF**, en réanimation ; embolectomie si fibrinolyse impossible.

Q: EP non grave : stratification et prise en charge ambulatoire ?
A: Score **sPESI** (ou HESTIA) + dysfonction du **VD** (imagerie) et **troponine/BNP** :
- **Faible risque** (sPESI = 0, pas de retentissement cardiaque) : prise en charge **ambulatoire** ou hospitalisation courte
- **Intermédiaire haut** (VD dilaté + troponine élevée) : surveillance rapprochée (soins intensifs), thrombolyse de sauvetage si dégradation

Q: TVP : quand hospitaliser ?
A: La plupart sont traitées en **ambulatoire**. Hospitaliser si : **insuffisance rénale sévère** (clairance < 30), risque hémorragique, contexte social défavorable, TVP **ilio-cave** ou très obstructive, **phlegmatia cœrulea** (TVP ischémique), récidive sous anticoagulant, EP associée non à faible risque.
!: Si la probabilité est forte, l'anticoagulation débute **avant** la confirmation par l'imagerie.

Q: Durée de l'anticoagulation d'une TVP proximale ou d'une EP ?
A: **Au moins 3 mois** dans tous les cas, durée identique pour TVP proximale et EP :
- Facteur déclenchant **transitoire majeur** : **3 à 6 mois**
- **Non provoquée** : **au moins 6 mois**, discuter un traitement **prolongé**
- **Récidivante** non provoquée : **prolongé**
- **Cancer** : tant que le cancer est actif

Q: Compression élastique dans la TVP ?
A: Bas de **classe 3** : diminue œdème et douleur, puis réduirait le **syndrome post-thrombotique** (au moins 6 mois, puis réévaluation).
!: Contre-indiquée si l'**IPS < 0,60** (artériopathie sévère).

Q: Contraception après une MTEV ?
A: **Tout œstrogène est contre-indiqué**. Proposer une **pilule microprogestative** ou un **DIU**.

Q: Quand prescrire une prévention de la MTEV ?
A: Évaluation **systématique** chez tout patient alité. Prophylaxie médicamenteuse si risque élevé : patient médical avec plusieurs facteurs de risque ; chirurgie **orthopédique** (hanche, genou), **carcinologique**, bariatrique.
Moyens : **lever précoce**, hydratation ; **compression pneumatique intermittente** si contre-indication aux anticoagulants ; **HBPM** ou fondaparinux à dose préventive (ou AOD en orthopédie programmée).

Q: Faut-il rechercher un cancer après une MTEV, et comment ?
A: Bilan **limité** : interrogatoire et examen complets, **mise à jour des dépistages** organisés, NFS, bilan hépatique, calcémie, électrophorèse des protéines, radiographie thoracique (si pas d'angioscanner) ; **PSA** chez l'homme, **examen gynécologique** chez la femme.
!: Pas d'autre examen sans orientation clinique.

Q: Complications à long terme de la MTEV ?
A: - **Syndrome post-thrombotique** : 20–50 % des TVP (sévère 5–10 %), surtout ilio-fémorales (score de Villalta)
- **Hypertension pulmonaire post-embolique** : après EP grave ou récidivantes, insuffisance cardiaque droite
!: Avant d'arrêter l'anticoagulation d'une EP : rechercher une **dyspnée** persistante → **échographie cardiaque** (HTP).

Q: Thrombose veineuse superficielle : diagnostic et traitement ?
A: Cordon veineux induré et inflammatoire ; **écho-doppler** pour confirmer, mesurer l'extension et **éliminer une TVP associée**.
- Traitement : **compression** + **fondaparinux 2,5 mg/j pendant 45 jours** (≥ 5 cm de long, à plus de 3 cm de la crosse)
- Proche ou étendue au réseau profond : traitement **curatif** comme une TVP
- Sur varice : traiter les varices à distance

Q: Scores de probabilité clinique de MTEV et stratégie si probabilité forte ?
A: Scores : **Wells TVP** ; **Wells EP** et **Genève** pour l'EP (2 ou 3 classes) ; ils décident de doser les D-dimères ou de passer à l'imagerie.
Probabilité **forte** : **anticoaguler avant l'imagerie** ; si l'imagerie initiale est négative, poursuivre les examens (écho-doppler, scintigraphie, angioscanner) avant d'arrêter.
!: Si angioscanner et scintigraphie sont contre-indiqués : EP retenue si probabilité clinique + **TVP proximale** à l'écho-doppler.

Q: Scintigraphie de ventilation-perfusion et échographie cardiaque dans l'EP ?
A: - **Scintigraphie** : défaut de perfusion avec ventilation normale (**mismatch**) ; seule la **haute probabilité** confirme ; une scintigraphie **normale élimine** l'EP
- **Échographie cardiaque** : pour l'EP à **haut risque** intransportable (dilatation du VD, septum paradoxal, HTAP, thrombus) ; élimine choc cardiogénique et dissection ; **normale, elle n'élimine pas** l'EP

Q: Schémas anticoagulants d'une MTEV non grave ?
A: - **AOD** (rivaroxaban, apixaban) **d'emblée** en 1re intention, sauf EP à risque élevé ou intermédiaire-haut ; CI : clairance < 30, grossesse, allaitement, interactions CYP3A4/P-gp
- **HBPM ou fondaparinux + AVK dès J1** : parentéral **≥ 5 jours** et jusqu'à **2 INR > 2** à 24 h d'intervalle (ou un INR ≥ 3)
- **HNF** : EP grave, clairance **< 15** ; bolus **80 UI/kg** puis **18 UI/kg/h** ; anti-Xa cible **0,3–0,6** ; plaquettes 2 fois par semaine
- **HBPM seules** : cancer (digestif, urogénital), risque hémorragique, **grossesse**
!: Pas d'alitement.

Q: MTEV et grossesse ?
A: **HBPM** seules utilisables pendant toute la grossesse ; durée **≥ 3 mois incluant les 6 semaines du post-partum** ; allaitement : HBPM ou warfarine. **AOD contre-indiqués**, fondaparinux non recommandé.

Q: Facteurs de risque persistants majeurs et mineurs de MTEV ?
A: - **Majeurs** : **cancer actif**, syndromes myéloprolifératifs, **SAPL**, **déficit en antithrombine**, ATCD personnel ou familial au 1er degré de MTEV
- **Mineurs** : MICI, Behçet, **syndrome néphrotique**, autres thrombophilies, âge, **obésité (IMC ≥ 30)**

Q: Fin du traitement anticoagulant : quel examen ?
A: **Écho-doppler de contrôle** systématique pour documenter les **séquelles** (évite de conclure à tort à une récidive). Traitement prolongé : réévaluer régulièrement bénéfice/risque et préférence du patient ; cœur pulmonaire chronique post-embolique : traitement au long cours.

## 330 | Antithrombotiques : prescription, surveillance, accidents
Q: Mécanisme et durée d'action des antiagrégants plaquettaires ?
A: - **Aspirine** : inhibition **irréversible** de la COX-1 plaquettaire (thromboxane A2) ; effet **> 5 jours**
- **Clopidogrel, prasugrel** : antagonistes **irréversibles** du récepteur P2Y12 (voie de l'ADP) ; > 5 jours
- **Ticagrélor** : antagoniste **réversible** de P2Y12 ; ~4 jours

Q: Indications et contre-indications des antiagrégants ?
A: - **Aspirine** : SCA (en association), post-SCA, prévention secondaire de l'AVC ischémique, artériopathie ; CI : ulcère évolutif
- **Clopidogrel** : SCA, AVC, artériopathie ; CI : insuffisance hépatique sévère
- **Prasugrel** : SCA avec aspirine ; CI : **ATCD d'AVC ou d'AIT**
- **Ticagrélor** : SCA avec aspirine ; CI : ATCD d'**hémorragie intracrânienne**, insuffisance hépatique

Q: Effets indésirables et interactions des antiagrégants ?
A: - Tous : **saignements**
- Aspirine : **ulcère**, hypersensibilité (asthme), troubles auditifs à forte dose
- Clopidogrel : cytopénies, PTT rare ; **interaction avec les inhibiteurs du CYP2C19** (oméprazole, ésoméprazole, fluconazole) qui diminuent son effet
- Ticagrélor : **dyspnée**, bradycardie, hyperuricémie ; interactions CYP3A4 / P-gp
- Majorent le risque hémorragique : autres antithrombotiques, **AINS**, **ISRS**

Q: Mécanisme des héparines et du fondaparinux ?
A: Renforcent l'**antithrombine** :
- **HNF** : inhibe autant le **IIa** que le Xa ; élimination non rénale ; IV ou SC
- **HBPM** (énoxaparine, tinzaparine…) : surtout **anti-Xa** ; élimination **rénale** ; SC
- **Fondaparinux** : anti-Xa pur ; rénal ; SC
- **Danaparoïde** : utilisé dans la **TIH**

Q: Surveillance d'un traitement par HNF ?
A: **Anti-Xa** (ou TCA) et **plaquettes** (risque de TIH). Antidote : **sulfate de protamine**. Utilisable en cas d'insuffisance rénale sévère, de risque hémorragique, ou avant une thrombolyse.

Q: HBPM et insuffisance rénale ?
A: - **Énoxaparine curative** : dose réduite (100 UI/kg **une fois par jour**) si clairance 15–30 mL/min, **contre-indiquée sous 15**
- Tinzaparine utilisable jusqu'à ~20 mL/min ; autres HBPM et fondaparinux contre-indiqués sous 30
- Préférer l'**HNF** en cas d'insuffisance rénale sévère
Anti-Xa si poids extrême, insuffisance rénale modérée, enfant, grossesse.

Q: Mécanisme et délai d'action des anticoagulants oraux ?
A: - **AVK** (warfarine, en pratique la référence) : bloquent la carboxylation des facteurs **II, VII, IX, X** ; action **indirecte**, délai **2 à 3 jours**
- **AOD** : **apixaban, rivaroxaban** (anti-Xa), **dabigatran** (anti-IIa) ; action **directe** en **1 à 2 heures**

Q: Indications et contre-indications des AOD ?
A: Indications : **FA non valvulaire**, **TVP proximale et EP**, prévention après **prothèse de hanche ou de genou**.
Contre-indications : **valve mécanique**, **rétrécissement mitral**, **SAPL**, **grossesse**, **insuffisance rénale sévère** (clairance < 30 mL/min selon les molécules), insuffisance hépatique, hémorragie active.
!: Toujours adapter la dose à la clairance (Cockcroft-Gault) et vérifier les interactions (inducteurs ou inhibiteurs de la P-gp et du CYP3A4 : rifampicine, antiépileptiques, millepertuis ; azolés, macrolides, amiodarone).

Q: AVK : INR cible et relais héparine-AVK ?
A: INR cible **2–3** dans la plupart des indications (2,5–3,5 pour certaines valves mécaniques).
Chevauchement héparine/AVK pendant **au moins 5 jours** et jusqu'à **2 INR consécutifs dans la cible** à 24 h d'intervalle.
!: La fluindione n'est plus utilisée en initiation (réactions immuno-allergiques).

Q: Antidotes des AOD ?
A: **Idarucizumab** pour le dabigatran ; pour les anti-Xa : andexanet alfa ou **CCP**.

Q: Définition d'une hémorragie grave sous anticoagulant ?
A: Instabilité hémodynamique, nécessité d'un geste hémostatique urgent ou d'une transfusion, saignement non contrôlable, ou **localisation menaçante** (intracrânienne, intrarachidienne, intraoculaire, rétropéritonéale, syndrome des loges, hémorragie digestive aiguë).

Q: Hémorragie grave sous AVK : conduite à tenir ?
A: Arrêt de l'AVK + **CCP** (concentré de complexe prothrombinique, 25 UI/kg) + **vitamine K 10 mg IV**.
Objectif : **INR < 1,5** ; contrôle de l'INR 30 min après le CCP.

Q: Surdosage asymptomatique en AVK (INR cible 2–3) : conduite ?
A: - INR < 4 : pas de saut de prise, adapter la dose
- 4 à 6 : **sauter une prise**, adapter
- 6 à 10 : arrêt + **vitamine K 1–2 mg per os**
- ≥ 10 : arrêt + **vitamine K 5 mg per os**

Q: Causes d'échec des antithrombotiques ?
A: **Inobservance**, interactions (inducteurs enzymatiques), dose inadaptée (poids, fonction rénale), facteurs de risque non contrôlés, autre mécanisme (embolie, dissection, cancer, SAPL, TIH).

Q: Éducation d'un patient sous anticoagulant ?
A: Carnet de suivi (AVK), signes de saignement à connaître, **pas d'automédication** (aspirine, AINS), signaler le traitement à tout soignant, régularité des prises et des contrôles.

Q: Effets indésirables des héparines (hors TIH) et du fondaparinux ?
A: - Toutes : **saignements**
- Héparines : **ostéoporose** (long cours), **hyperkaliémie**, hépatite (cytolyse), éosinophilie, réactions au point d'injection
- Fondaparinux : hépatite, troubles digestifs, œdèmes
Interactions : fibrinolytiques, AVK, AOD, antiagrégants, **AINS**, ISRS, corticoïdes forte dose.

Q: TIH de type 2 : détails à connaître ?
A: Anticorps anti-**PF4/héparine** → activation plaquettaire et **thromboses** artérielles et veineuses.
- Typiquement **J4–J14** (plus tôt si exposition récente)
- Chute des plaquettes **> 50 %** ou < 100 G/L, rarement < 20 G/L
- **HNF (> 1 %) > HBPM** (0,1–1 %) > fondaparinux (exceptionnel) ; plus fréquente en **chirurgie** et cancer ; mortalité > 10 %
- **Score 4T** ; arrêt de l'héparine et relais par **danaparoïde** ou **argatroban**

Q: Surveillance des plaquettes sous héparine ?
A: Selon le risque de TIH :
- **Élevé** (HNF en chirurgie ou circulation extracorporelle) : 2 à 3 fois/semaine de **J4 à J14**, puis 1/semaine pendant 1 mois
- **Intermédiaire** (HBPM en chirurgie ou cancer, HNF curative en médecine) : 1 à 2 fois/semaine J4–J14, puis hebdomadaire
- **Faible** (HBPM en médecine, obstétrique) : **pas de surveillance**

Q: Surveillance biologique de l'HNF et des HBPM ?
A: - **HNF** : TCA quotidien ou **4 h** après chaque changement de dose (IV) ; anti-Xa si TCA ininterprétable
- **HBPM** : anti-Xa (4 h après injection) **seulement** si situation extrême (poids, fonction rénale limite) ; **créatinine** si risque rénal
- Hémoglobine si haut risque hémorragique

Q: Interactions des AVK et des AOD ?
A: - **INR augmenté** : antibiotiques, azolés, **amiodarone**, allopurinol, fibrates, statines, paracétamol 4 g/j, lévothyroxine, corticoïdes
- **INR diminué** : **rifampicine**, anticonvulsivants, **millepertuis**, azathioprine, antiprotéases
- AOD : **inhibiteurs** CYP3A4/P-gp (azolés, macrolides, amiodarone, vérapamil) ↑ ; **inducteurs** (rifampicine, antiépileptiques, millepertuis) ↓
- Tous : risque hémorragique avec antiagrégants, AINS, ISRS, corticoïdes ; association majeure avec un autre anticoagulant
!: **INR 2–3 jours après toute modification d'ordonnance.**

Q: Surveillance biologique des anticoagulants oraux ?
A: - **AVK** : **INR au moins une fois par mois**, hémogramme, fonction hépatique, rénale
- **AOD** : **créatinine (clairance)** et bilan hépatique ; vérifier l'**observance** (souvent surestimée)

## 329 | Produits sanguins labiles
Q: Groupes sanguins érythrocytaires : principes ?
A: Antigènes de surface des globules rouges, génétiquement déterminés, reconnus par des anticorps (~380 antigènes, 43 systèmes). Leur caractère immunogène s'oppose à la transfusion, à la grossesse et parfois à la greffe incompatibles.
Les plus importants : **ABO**, **RH** (D, C, E, c, e), **KEL** (K), puis Duffy, Kidd, MNS.

Q: Anticorps naturels du système ABO ?
A: Anticorps **naturels et réguliers** : **anti-B** chez les A, **anti-A** chez les B, **anti-A et anti-B** chez les O, **aucun** chez les AB. D'où la compatibilité **ABO obligatoire** pour les CGR.

Q: Examens immuno-hématologiques avant transfusion ?
A: **Deux déterminations du groupe ABO-RhD** (sur 2 prélèvements distincts), phénotype RH-KEL, + **RAI** (recherche d'agglutinines irrégulières) datant de moins de 72 h.

Q: Donneur universel de globules rouges et de plasma ?
A: - CGR : **groupe O**
- Plasma : **groupe AB**

Q: Don du sang et préparation des produits ?
A: Don **bénévole, anonyme, volontaire, non rémunéré**, organisé par l'**EFS**, avec critères d'aptitude.
Chaque don : groupage, dépistage d'agents transmissibles (**VHB, VHC, VIH, syphilis**, selon les cas paludisme, dengue, Zika, West Nile), puis préparation : **CGR** (tous déleucocytés), **concentrés plaquettaires** (aphérèse ou mélange), **plasma** (sécurisé, traité, lyophilisé).

Q: Seuils transfusionnels en globules rouges ?
A: Dans une démarche de « patient blood management » : Hb **< 7 g/dL** en général ; **< 8–9 g/dL** en cas d'ATCD cardiovasculaire ; **< 10 g/dL** en cas de mauvaise tolérance ou de syndrome coronarien aigu. Un CGR augmente l'Hb d'environ 1 g/dL chez l'adulte.

Q: Qualifications et transformations des CGR : indications ?
A: - **Phénotypés** (RH-KEL étendu) : femme en âge de procréer, polytransfusé, allo-immunisé
- **Compatibilisés** (épreuve directe) : **RAI positive**, drépanocytose
- **Irradiés** : prévention de la GVH transfusionnelle (allogreffe, autogreffe, Hodgkin, analogues des purines, déficit immunitaire)
- **Déplasmatisés** : réactions allergiques graves, déficit en IgA
- Réduction de volume : pédiatrie

Q: Seuils de transfusion plaquettaire ?
A: Thrombopénie centrale **prophylactique** :
- **10 G/L** sans facteur de risque
- **20 G/L** si fièvre, chute rapide, antiplaquettaire, lésion à risque
- **50 G/L** si CIVD, geste invasif, anticoagulant
- **100 G/L** en neurochirurgie ou chirurgie ophtalmologique postérieure
Thrombopénie avec hémorragie : transfusion **en urgence**.
!: Pas de transfusion de plaquettes dans la TIH ni dans le PTT (sauf hémorragie vitale).

Q: Indications du plasma frais congelé ?
A: - **Hémorragie** aiguë ou geste à risque + anomalie profonde de l'hémostase (**fibrinogène < 1 g/L**, **TP < 40 %**, TCA > 1,5–1,8 × témoin) : **10–15 mL/kg**
- **Échanges plasmatiques** (microangiopathie thrombotique) : 40–60 mL/kg
- **CIVD** avec TP < 35–40 % et saignement
Compatibilité : selon les anticorps anti-A et anti-B du donneur (plasma AB universel).

Q: Principes de l'épargne transfusionnelle ?
A: - **Optimiser la masse érythrocytaire** : dépister et traiter l'anémie préopératoire (carence martiale), EPO en orthopédie
- **Réduire les pertes** : dépister les troubles de l'hémostase, gérer les antithrombotiques, hémostase chirurgicale soigneuse
- **Améliorer la tolérance à l'anémie** : seuil individualisé, oxygénation, hémodynamique

Q: Étapes prétransfusionnelles ?
A: - **Information** du patient (tracée dans le dossier)
- **Prescription** des PSL avec indication, antécédents et **bilan immuno-hématologique valide**
- Délivrance par l'EFS ou un dépôt de sang
- Au lit : vérification de **concordance identité-produit-documents** et **contrôle ultime prétransfusionnel** (test ABO au lit pour les CGR)

Q: Contrôle ultime au lit du patient (CULM) ?
A: Obligatoire avant chaque CGR, **même en urgence** : vérification de la **concordance d'identité** patient / produit / documents et **test de compatibilité ABO** au lit (carte de contrôle).

Q: Surveillance pendant et après une transfusion ?
A: Surveillance **rapprochée**, surtout au début (constantes, tolérance) ; **traçabilité** (dossier et retour à l'EFS) ; efficacité : Hb attendue ~15 min après (≈ +1 g/dL par CGR) ; **RAI post-transfusionnelle** (1 à 3 mois) pour dépister une allo-immunisation ; information du patient après la transfusion.

Q: Accidents transfusionnels immédiats ?
A: - **Incompatibilité ABO** : fièvre, frissons, douleurs lombaires, hémoglobinurie, choc, **hémolyse**, CIVD (Coombs direct positif)
- **TRALI** : œdème pulmonaire **lésionnel** dans les 6 h
- **TACO** : **surcharge volémique** (sujet âgé, cardiaque)
- **Allergie** (urticaire à anaphylaxie ; déficit en IgA), **contamination bactérienne** (choc septique, surtout plaquettes), **réaction fébrile non hémolytique**

Q: Conduite à tenir devant un accident transfusionnel immédiat ?
A: **Arrêter la transfusion**, **garder la voie veineuse**, appeler le médecin, constantes, diurèse et couleur des urines, traitement symptomatique ; **vérifier la concordance** patient-produit-documents, inspecter la poche ; conserver poche et contrôle ultime ; prélèvements (hémolyse, Coombs, hémocultures du patient et de la poche) ; **déclaration d'hémovigilance**.

Q: Complications retardées de la transfusion ?
A: - **Allo-immunisation** (RH, KEL, Duffy, Kidd ; HLA, HPA) → RAI post-transfusionnelle
- **Purpura post-transfusionnel** (5–12 jours après, anti-HPA, thrombopénie profonde)
- **Surcharge en fer** (200–250 mg de fer par CGR) : chélation au-delà de **20 CGR** et/ou ferritine **> 1 000 ng/mL**
- Infections transmises (très rares), GVH transfusionnelle

Q: Prescription d'un CGR chez l'enfant ?
A: **Accord parental** ; volume = **ΔHb × 3 à 4 × poids (kg)** sans dépasser **20 mL/kg** ; isogroupe, iso-rhésus, déleucocyté ; phénotypé si transfusions itératives, compatibilisé si RAI positive ou drépanocytose, irradié si cancer en traitement, greffe ou déficit immunitaire.

Q: Femme en âge de procréer RhD négatif : quelle précaution ?
A: Transfuser des CGR **RhD négatif** (et Kell négatif) pour éviter l'allo-immunisation et le risque de maladie hémolytique du nouveau-né.

Q: Anticorps naturels (ABO) vs anticorps immuns (RH, KEL…) ?
A: - **ABO** (antigènes glucidiques, aussi présents sur les **tissus** et chez des bactéries du microbiote) : anticorps **naturels et réguliers**, dangereux **dès la 1re transfusion** ; détectés par le **groupage**
- **RH, KEL, Duffy, Kidd, MNS** (protéiques, propres à l'homme) : anticorps **immuns et irréguliers**, après **transfusion ou grossesse** ; détectés par la **RAI**
!: Duffy Fy(a−b−) fréquent chez les sujets d'origine subsaharienne : transfusion difficile chez le drépanocytaire.

Q: Règles de compatibilité RH-KEL des CGR ?
A: - **RhD** : compatibilité **obligatoire pour tous** (antigène le plus immunogène)
- **C, c, E, e et K** : **obligatoire** chez la femme jusqu'à la fin de la période procréative (≈ **50 ans**), **recommandée** chez le polytransfusé → phénotype RH-KEL avant transfusion
- Si anticorps connu : CGR **phénotypés étendus** (Duffy, Kidd, MNS)

Q: Seuils transfusionnels selon le contexte (HAS) ?
A: - **Périopératoire** : 7 g/dL ; 8–9 si ATCD cardiovasculaire ; 10 si mauvaise tolérance, coronaropathie aiguë ou **bêtabloquant**
- **Traumatisé** hors transfusion massive : 8–9 g/dL
- **Onco-hématologie** : **8 g/dL** (10 si mauvaise tolérance ou cardiopathie)
- **Anémies carentielles** progressives : traitement spécifique, presque jamais de transfusion

Q: Transfusion massive : définition et packs ?
A: **> 10 CGR en moins de 24 h** ou la moitié de la masse sanguine en moins de 3 h. Objectif : prévenir la coagulopathie → **packs de 3 CGR + 3 PFC**, avec **1 concentré plaquettaire** dès le 2e pack.

Q: Préparation et types de concentrés plaquettaires ?
A: - **Mélange** (MCP, 6 à 8 dons de sang total) ou **aphérèse** (CPA, un seul donneur) : même efficacité
- **CPA réservé** aux patients **immunisés anti-HLA ou anti-HPA** (compatibles)
- **Atténuation des pathogènes** (amotosalen) des plaquettes et du plasma ; plasma sinon en **quarantaine 2 mois**
Dose : **0,5 à 0,7 × 10¹¹ / 10 kg** ; seul le **groupe ABO** est nécessaire (compatibilité préférable, isogroupe si anticorps hémolysants).

Q: Rendement plaquettaire et état réfractaire ?
A: Efficacité : arrêt du saignement (curatif), ou gain **> 10 G/L à 24 h** / **CCI > 7** (prophylactique).
**État réfractaire** : 2 rendements nuls avec des CP adaptés (dose, ABO, < 48 h) → éliminer consommation (fièvre, CIVD, hypersplénisme, amphotéricine B) puis chercher **anti-HLA/anti-HPA** → CPA compatibles.

Q: Plaquettes dans une thrombopénie périphérique ?
A: Seulement si **hémorragie menaçant le pronostic vital** (PTI : plaquettes détruites aussi) ; exception : **CIVD de la LAM promyélocytaire** avec plaquettes < 50 G/L.
!: Plasma **testé VHE négatif** chez les greffés, immunodéprimés congénitaux, hépatopathes chroniques.

Q: Réactions transfusionnelles immédiates : détails cliniques ?
A: - **TRALI** : dyspnée, fébricule, hypotension **pendant ou < 6 h** ; pas de surcharge, **pas d'amélioration sous furosémide** (anticorps anti-HLA ou anti-granuleux du donneur)
- **TACO** : OAP **réversible sous furosémide** ; prévention : 1 CGR à la fois, débit lent (~2 h par poche) chez le très âgé
- **Allergie** (< 4 h) : urticaire à anaphylaxie ; prévention : produits **déplasmatisés**
- **RFNH** : +1 °C, rarement 39 °C, < 4 h ; diagnostic d'exclusion
- **Bactérienne** (surtout plaquettes) : fièvre **≥ 39 °C** précoce, troubles digestifs, choc

Q: Orientation selon le signe d'alerte pendant une transfusion ?
A: - Fièvre 38–39 °C dans les 4 h : RFNH, TRALI, anti-HLA
- Fièvre ≥ 39 °C dans les **15 min** + frissons, choc, hémoglobinurie : **bactérie** ou **hémolyse**
- Dyspnée sévère : **TRALI, TACO**, anaphylaxie
- **Hémoglobinurie** : incompatibilité ABO, ou hémolyse mécanique, **thermique** (réchauffeur), toxique

Q: Réaction transfusionnelle minime : peut-on reprendre ?
A: **RFNH isolée** ou **allergie mineure** (prurit localisé) : arrêt temporaire, vérifications au lit, échantillon (hémolyse), antipyrétique ou antihistaminique, puis **reprise lente sous surveillance**. Toujours **déclarer** à l'hémovigilance.

Q: Pourquoi l'accident hémolytique par allo-immunisation est-il retardé ?
A: L'anticorps de primo-immunisation (IgM, peu hémolytique) apparaît en ~1 mois, puis devient souvent **indétectable** (évanescent). À la réexposition, réponse **mémoire en 3 à 5 jours** qui détruit les GR transfusés : de l'inefficacité à l'hémolyse grave.
Prévention : **RAI avant toute transfusion**, compatibilité RH-KEL, **RAI 1 à 3 mois après** (ordonnance remise à la sortie).

Q: Allo-immunisation anti-HLA et anti-HPA ?
A: - **Anti-HLA** : femmes **multipares**, transfusions de plaquettes ; non prévenable → CPA HLA-compatibles si état réfractaire
- **Anti-HPA** (surtout HPA-1a) : transfusion ou grossesse ; CPA HPA-compatibles, y compris pour la **thrombopénie néonatale** alloimmune

Q: Risque infectieux transfusionnel résiduel ?
A: Très faible pour **VIH, VHC, VHB** (sélection des donneurs, dépistage génomique, déleucocytation pour le **CMV**, inactivation des pathogènes). Persistent quelques cas d'**hépatite E et A** ; autres agents possibles : parvovirus B19, arboviroses, paludisme, syphilis, prions.

`);
