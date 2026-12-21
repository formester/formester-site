<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="L’offre gratuite inclut la génération de tests et la notation automatique, avec des réponses illimitées. Aucune carte bancaire requise."
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#ecfdf3"
      blobColorC="#eff8ff"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Plus de ${TEAM_COUNT} équipes nous font confiance dans le monde`"
      showTrustBadges
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Là où l’évaluation coince"
      :description="problemDescription"
      columns="3"
      :title="problemTitle"
      :cards="problemCards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="De quoi s’agit-il"
      description="Un outil de correction IA évalue les copies avec l’aide de l’IA. Dans Formester, cette boucle compte quatre étapes, et la correction commence avant que le premier élève ne s’installe."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="categoryTitle"
      :cards="categoryCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="how-grading-works"
      eyebrow="Plateforme"
      :title="platformTitle"
      :rows="platformRows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Cas d’usage"
      description="La même boucle fonctionne pour un partiel, un contrôle de conformité, un test de compétences ou un point hebdomadaire sur les notions."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="useCasesTitle"
      :cards="useCaseCards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Comment ça marche"
      heading="Quatre étapes, du support aux notes"
      description="Aucun projet de mise en place. Ajoutez votre source, vérifiez le brouillon, partagez le lien et relisez les résultats."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Comparatif"
      colUs="Formester"
      colThem="Formulaire et notation sur tableur"
      colThem2="Générateur de questions IA seul"
      :title="compareTitle"
      :rows="compareRows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Points de départ"
      description="Choisissez le test que vous deviez de toute façon préparer, ajoutez le support, et laissez Formester le rédiger avec son corrigé."
      columns="3"
      :title="startTitle"
      :cards="startCards"
      class="page-component-item"
    />

    <StatsBanner eyebrow="Offres" heading="La correction commence dès l’offre gratuite" :stats="planStats" />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Offre gratuite, réponses illimitées"
      heading="Faites passer le test vendredi. Voyez les résultats avant lundi."
      description="Créez le test à partir de votre support, laissez les questions fermées se corriger seules et relisez les réponses rédigées avec l’aide de l’IA, au lieu d’affronter une pile de copies. Vos élèves reçoivent un retour quand il peut encore changer quelque chose."
      trustText="L’offre gratuite inclut la génération de tests et la notation automatique. Aucune carte bancaire requise."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()
const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const PAGE_URL = 'https://formester.com/fr/correction-de-copies-ia/'
const META_TITLE = 'Correction de copies par IA : créez et corrigez | Formester'
const META_DESCRIPTION =
  'Correction de copies par IA : générez un test et son corrigé depuis un PDF. Notation auto à l’envoi, notes suggérées pour les réponses rédigées. Gratuit.'

// Shared mock styles. Mockups are inline HTML so they render without image assets.
const CARD = `background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);`
const pill = (text, fg, bg) =>
  `<span style='font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const GREEN = ['#027a48', '#ecfdf3']
const RED = ['#b42318', '#fef3f2']
const AMBER = ['#b54708', '#fffaeb']
const BLUE = ['#175cd3', '#eff8ff']
const VIOLET = ['#6434d0', '#f0ebfa']
const GRAY = ['#475467', '#f2f4f7']

const row = (label, status) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#101828;border:1px solid #eaecf0;border-radius:9px;padding:8px 10px;'><span>${label}</span>${status}</div>`
const option = (label, correct) =>
  `<div style='display:flex;align-items:center;gap:8px;font-size:11px;color:#344054;border:1px solid ${correct ? '#a6f4c5' : '#eaecf0'};background:${correct ? '#ecfdf3' : '#fff'};border-radius:8px;padding:6px 9px;'><span style='width:12px;height:12px;flex-shrink:0;border-radius:50%;border:2px solid ${correct ? '#027a48' : '#d0d5dd'};background:${correct ? '#027a48' : 'transparent'};'></span>${label}</div>`
const modelAnswer = (text) =>
  `<div style='font-size:11px;color:#475467;background:#f9fafb;border:1px dashed #d0d5dd;border-radius:8px;padding:7px 9px;line-height:1.4;'><b style='color:#6434d0;'>Réponse type :</b> ${text}</div>`
const approveBar = `<div style='display:flex;gap:6px;'><span style='flex:1;text-align:center;font-size:11px;font-weight:600;color:#fff;background:#6434d0;border-radius:999px;padding:6px;'>Valider</span><span style='flex:1;text-align:center;font-size:11px;font-weight:600;color:#344054;border:1px solid #d0d5dd;border-radius:999px;padding:6px;'>Ajuster</span></div>`

// Generated test beside the results view with one AI-suggested written score.
const testMock = `<div style='flex:1 1 230px;min-width:0;max-width:260px;${CARD}padding:14px;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:12px;font-weight:700;color:#101828;'>Quiz sur la photosynthèse</span>${pill('Généré', ...VIOLET)}</div><div style='font-size:11px;font-weight:600;color:#101828;'>1. Où se déroule la photosynthèse ? <span style='color:#697586;font-weight:400;'>(1 pt)</span></div>${option('Mitochondrie', false)}${option('Chloroplaste', true)}${option('Noyau', false)}<div style='font-size:11px;font-weight:600;color:#101828;margin-top:2px;'>2. Pourquoi les feuilles ont-elles besoin de lumière ? <span style='color:#697586;font-weight:400;'>(3 pts)</span></div>${modelAnswer('L’énergie lumineuse permet de transformer le CO₂ et l’eau en glucose.')}</div>`
const resultsMock = `<div style='flex:1 1 230px;min-width:0;max-width:260px;${CARD}padding:14px;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;gap:6px;'><span style='font-size:12px;font-weight:700;color:#101828;'>Résultats · Priya S.</span>${pill('3 / 4', ...GREEN)}</div>${row('Q1 · Choix multiple', pill('Noté auto 1/1', ...GREEN))}<div style='border:1px solid #d9cbf7;background:#faf8ff;border-radius:9px;padding:9px 10px;display:flex;flex-direction:column;gap:7px;'><div style='display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;color:#101828;'><span>Q2 · Réponse courte</span>${pill('IA suggère 2/3', ...VIOLET)}</div><div style='font-size:11px;color:#475467;font-style:italic;line-height:1.4;'>« La lumière donne à la plante l’énergie pour fabriquer sa nourriture à partir de l’eau. »</div>${approveBar}</div></div>`
const heroMockupHtml = `<div style='display:flex;align-items:flex-start;justify-content:center;gap:14px;flex-wrap:wrap;max-width:560px;margin:0 auto;'>${testMock}${resultsMock}</div>`

const heroBadge = { text: 'Correction de copies IA', tag: 'Gratuit', link: null }
const heroTitle = [
  { text: 'La correction de copies par IA qui crée le test ', highlight: false, color: '#475467', bold: false },
  { text: 'et le note aussi', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Avec la correction de copies par IA, importez le chapitre, la politique interne ou vos notes. Formester construit le test avec son corrigé, note les questions fermées dès l’envoi et suggère une note pour les réponses rédigées, par rapport à votre réponse type. Vous relisez, ajustez et publiez. Corriger n’est plus votre deuxième journée de travail.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Créer un test gratuitement', type: 'Primary', showArrow: true },
  { link: '#how-grading-works', text: 'Voir comment fonctionne la correction', type: 'Secondary', showArrow: false },
]

const problemTitle = [
  { text: 'Le test, c’est la partie facile. ', highlight: false, color: '#475467', bold: false },
  { text: 'Le vrai travail, c’est la correction.', highlight: true, color: '#475467', bold: false },
]
const problemDescription =
  'Créer un test équitable prend une soirée. Corriger trente copies prend le week-end. Quand les résultats arrivent aux élèves, la classe est déjà passée à autre chose. La plupart des outils ne règlent que la moitié du problème : les générateurs de tests vous laissent la correction, et les formulaires vous laissent un tableur.'
const problemCards = [
  {
    tag: 'Corrigé',
    tagColor: 'violet',
    title: 'Le corrigé est une corvée à part',
    body: 'Les questions sont écrites dans un document, le corrigé dans un autre, et les deux divergent à chaque modification.',
  },
  {
    tag: 'Répétition',
    tagColor: 'amber',
    title: 'Corriger les questions fermées est purement répétitif',
    body: 'Les QCM et les questions vrai ou faux n’exigent pas le jugement d’un enseignant. Il leur faut un corrigé et une machine.',
  },
  {
    tag: 'Réponses rédigées',
    tagColor: 'rose',
    title: 'Les réponses rédigées attendent le plus longtemps',
    body: 'Les réponses courtes en disent le plus et prennent le plus de temps, donc elles sont corrigées en dernier, ou à la va-vite.',
  },
  {
    tag: 'Retour tardif',
    tagColor: 'blue',
    title: 'Le retour arrive quand il ne sert plus',
    body: 'Une note rendue une semaine plus tard constate ce qui s’est passé. Elle ne change pas ce que l’élève fera ensuite.',
  },
  {
    tag: 'Copier-coller',
    tagColor: 'green',
    title: 'Les résultats ne sont pas là où il faut',
    body: 'Les notes finissent recopiées à la main dans un carnet de notes ou un LMS, ligne par ligne.',
  },
]

const categoryTitle = [
  { text: 'La correction IA couvre toute la boucle, ', highlight: false, color: '#475467', bold: false },
  { text: 'pas seulement la note', highlight: true, color: '#475467', bold: false },
]
const categoryCards = [
  {
    tag: 'Étape 1',
    tagColor: 'violet',
    title: 'Créer',
    body: 'Générez le test à partir de votre support, avec les questions, les points et le corrigé rédigés ensemble.',
  },
  {
    tag: 'Étape 2',
    tagColor: 'green',
    title: 'Noter',
    body: 'Les questions fermées sont notées automatiquement à l’envoi. Les élèves voient un retour immédiat là où vous l’autorisez.',
  },
  {
    tag: 'Étape 3',
    tagColor: 'amber',
    title: 'Relire',
    body: 'L’IA lit les réponses rédigées par rapport à votre réponse type et suggère une note. Vous validez ou corrigez avant que les résultats ne soient définitifs.',
  },
  {
    tag: 'Étape 4',
    tagColor: 'blue',
    title: 'Agir',
    body: 'Orientez les élèves selon leur note, envoyez les résultats où ils doivent aller et repérez les questions ratées par toute la classe.',
  },
]

const platformTitle = [
  { text: 'Du support de cours aux résultats corrigés ', highlight: false, color: '#475467', bold: false },
  { text: 'au même endroit', highlight: true, color: '#475467', bold: false },
]
const media = (inner) =>
  `<div style='max-width:460px;margin:0 auto;${CARD}padding:18px;display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const chip = (label) =>
  `<span style='font-size:12px;font-weight:600;color:#344054;background:#f9fafb;border:1px solid #eaecf0;border-radius:9px;padding:7px 11px;'>${label}</span>`
const branch = (label, target, colors) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:8px;font-size:12px;color:#101828;border:1px solid #eaecf0;border-left:3px solid ${colors[0]};border-radius:9px;padding:9px 11px;'><span>${label}</span>${pill(target, ...colors)}</div>`
const bar = (label, pct, color) =>
  `<div style='display:flex;flex-direction:column;gap:4px;'><div style='display:flex;justify-content:space-between;font-size:11px;color:#344054;'><span>${label}</span><span>${pct} % de réussite</span></div><div style='height:7px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:${pct}%;height:100%;background:${color};border-radius:999px;'></div></div></div>`

const platformRows = [
  {
    kicker: 'Génération',
    title: 'Générez le test à partir de ce que vous enseignez déjà',
    body: 'Partez d’un PDF, d’un DOCX, d’un PPTX ou d’un fichier texte, collez vos notes, donnez un prompt, ou indiquez une URL ou une vidéo de cours. Formester rédige le test en quelques secondes, dans plus de 180 langues.',
    bullets: [
      { text: 'QCM, vrai ou faux, texte à trous, association, réponse numérique, réponse courte et question ouverte' },
      { text: 'Mélangez les types de questions dans un même test, avec des points par question' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Source</div><div style='display:flex;gap:8px;flex-wrap:wrap;'>${chip('&#128196; Chapitre 4.pdf')}${chip('Diapos.pptx')}${chip('URL')}${chip('Vidéo de cours')}</div><div style='font-size:12px;color:#475467;margin-top:4px;'>Rédigé en quelques secondes</div>${row('12 QCM', pill('12 pts', ...VIOLET))}${row('4 textes à trous', pill('4 pts', ...VIOLET))}${row('2 réponses courtes', pill('6 pts', ...VIOLET))}`,
    ),
  },
  {
    kicker: 'Corrigé',
    title: 'Le corrigé se construit en même temps que les questions',
    body: 'L’IA établit le corrigé au fil de la rédaction de chaque question, écrit des distracteurs plausibles plutôt que des options bouche-trou, et fournit aux questions à réponse courte une réponse type pour la correction. Chaque brouillon arrive dans l’éditeur. L’IA produit le premier jet, votre jugement produit le test.',
    bullets: [
      { text: 'Reformulez une question, remplacez un distracteur ou changez la difficulté' },
      { text: 'Régénérez une seule question ou modifiez le corrigé directement' },
    ],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;font-weight:700;color:#101828;'><span>Q3 · Quel gaz les plantes absorbent-elles ?</span>${pill('Modifiable', ...GRAY)}</div>${option('Oxygène', false)}${option('Dioxyde de carbone', true)}${option('Azote', false)}<div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;'>${pill('&#8635; Régénérer la question', ...VIOLET)}${pill('Difficulté : moyenne', ...BLUE)}${pill('Corrigé défini', ...GREEN)}</div>`,
    ),
  },
  {
    kicker: 'Notation automatique',
    title: 'Les questions fermées se corrigent seules',
    body: 'Attribuez des points à chaque réponse et les totaux se calculent en temps réel. Quand un élève envoie son test, les QCM, les questions vrai ou faux, les textes à trous, les associations et les réponses numériques sont déjà corrigés. Activez le retour en temps réel pour montrer aux élèves ce qu’ils ont réussi au fur et à mesure, ou gardez les résultats jusqu’à leur publication.',
    bullets: [{ text: 'Totaux calculés en temps réel' }, { text: 'Retour immédiat, ou résultats à la publication' }],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#475467;'><span>Envoyé il y a 2 min</span>${pill('16 / 18', ...GREEN)}</div>${row('Q1 · Choix multiple', pill('Correct', ...GREEN))}${row('Q2 · Vrai ou faux', pill('Correct', ...GREEN))}${row('Q3 · Texte à trous', pill('Incorrect', ...RED))}${row('Q4 · Numérique', pill('Correct', ...GREEN))}`,
    ),
  },
  {
    kicker: 'Relecture assistée par IA',
    title: 'L’IA relit les réponses rédigées, vous décidez',
    body: 'Pour les réponses courtes et ouvertes, la relecture assistée par IA suggère une note d’après la réponse type et les points que vous avez fixés. Relisez la suggestion, ajustez-la si votre jugement diffère, et publiez les résultats quand vous êtes prêt. La partie de la correction qui attendait le week-end devient une file de relecture.',
    bullets: [
      { text: 'Notée par rapport à votre réponse type' },
      { text: 'La note finale reste toujours une décision humaine' },
    ],
    mediaHtml: media(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#475467;'><span>File de relecture</span>${pill('7 restantes', ...AMBER)}</div>${modelAnswer('L’offre augmente quand le prix augmente, car les producteurs gagnent davantage par unité.')}<div style='border:1px solid #d9cbf7;background:#faf8ff;border-radius:9px;padding:9px 10px;display:flex;flex-direction:column;gap:7px;'><div style='display:flex;justify-content:space-between;align-items:center;gap:6px;font-size:12px;color:#101828;'><span>Arjun M.</span>${pill('IA suggère 3/4', ...VIOLET)}</div><div style='font-size:11px;color:#475467;font-style:italic;line-height:1.4;'>« Des prix plus élevés veulent dire que les vendeurs gagnent plus, donc ils produisent plus. »</div>${approveBar}</div>`,
    ),
  },
  {
    kicker: 'Fenêtre de test',
    title: 'Organisez une session de test qui se comporte comme une vraie salle de classe',
    body: 'Fixez les règles avant l’envoi du lien, pour que le test se déroule comme vous le feriez en salle.',
    bullets: [
      { text: 'Fixez une durée limite et une note de réussite' },
      { text: 'Ouvrez et fermez le test selon un horaire, et plafonnez le nombre total d’envois' },
      { text: 'Vérifiez les e-mails des participants et bloquez le spam avant qu’il ne prenne une place' },
      {
        text: 'Faites passer le test hors ligne : les envois se mettent en file d’attente et se synchronisent au retour de la connexion',
      },
    ],
    mediaHtml: media(
      `${row('Durée limite', pill('40 min', ...BLUE))}${row('Note de réussite', pill('60 %', ...VIOLET))}${row('Ouverture · Clôture', pill('Ven. 9 h · Ven. 17 h', ...GRAY))}${row('Vérification de l’e-mail', pill('Activée', ...GREEN))}${row('Mode hors ligne', pill('Activé', ...GREEN))}`,
    ),
  },
  {
    kicker: 'Orientation selon la note',
    title: 'Orientez selon la note, automatiquement',
    body: 'Grâce à la logique conditionnelle, envoyez chaque participant vers la bonne étape suivante dès qu’il envoie son test.',
    bullets: [
      { text: 'En dessous de la note de réussite : une page de remise à niveau ou un parcours de repassage' },
      { text: 'Réussite : un certificat généré à partir du résultat' },
      { text: 'Meilleure tranche : le module suivant ou le contenu avancé' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Après l’envoi</div>${branch('Note inférieure à 60 %', 'Remise à niveau', RED)}${branch('Note de 60 % à 89 %', 'Certificat', GREEN)}${branch('Note de 90 % et plus', 'Module suivant', VIOLET)}`,
    ),
  },
  {
    kicker: 'Résultats',
    title: 'Les résultats là où vous en avez besoin',
    body: 'Consultez chaque réponse dans l’onglet des résultats, avec des synthèses par champ qui montrent comment chaque question a été réussie. Exportez les résultats en CSV, synchronisez-les avec Google Sheets, ou envoyez les notes vers votre LMS ou votre carnet de notes via l’API REST et les webhooks. Connectez Formester à un assistant IA grâce au serveur MCP et demandez quelles questions ont fait trébucher le plus d’élèves ce trimestre.',
    bullets: [
      { text: 'CSV, Google Sheets, API REST et webhooks' },
      { text: 'Serveur MCP pour interroger vos résultats' },
    ],
    mediaHtml: media(
      `<div style='font-size:12px;color:#475467;'>Analyse par question · 28 élèves</div>${bar('Q1 · Chloroplaste', 93, '#12b76a')}${bar('Q3 · Dioxyde de carbone', 71, '#6434d0')}${bar('Q7 · Phase lumineuse', 32, '#f04438')}<div style='display:flex;gap:6px;flex-wrap:wrap;margin-top:4px;'>${pill('Sheets synchronisé', ...GREEN)}${pill('Webhook envoyé', ...BLUE)}${pill('CSV', ...GRAY)}</div>`,
    ),
  },
  {
    kicker: 'Confidentialité',
    title: 'Les données des élèves restent celles des élèves',
    body: 'Les réponses aux tests ne servent ni à entraîner des modèles d’IA, ni à la publicité, ni aux statistiques d’usage. Formester l’indique dans son accord de traitement des données et décrit son traitement comme conforme au RGPD, au UK GDPR et au CCPA, avec un chiffrement en transit et au repos.',
    bullets: [
      { text: 'Aucun entraînement sur les réponses aux tests' },
      { text: 'Chiffrement en transit et au repos' },
    ],
    mediaHtml: media(
      `${row('Utilisées pour entraîner des modèles d’IA', pill('Jamais', ...GREEN))}${row('Utilisées pour la publicité ou les statistiques', pill('Jamais', ...GREEN))}${row('Chiffrement', pill('En transit et au repos', ...BLUE))}<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:4px;'>${chip('RGPD')}${chip('UK GDPR')}${chip('CCPA')}</div>`,
    ),
  },
]

const useCasesTitle = [
  { text: 'La correction IA, au-delà de la classe ', highlight: false, color: '#475467', bold: false },
  { text: 'aussi', highlight: true, color: '#475467', bold: false },
]
const flow = (steps) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;text-align:left;'>${steps
    .map(([label, colors]) => pill(label, ...colors))
    .join(`<span style='font-size:11px;color:#98a2b3;'>&rarr;</span>`)}</div>`
const useCaseCards = [
  {
    tag: 'Enseignants et professeurs',
    tagColor: 'violet',
    title: 'Déposez le chapitre que vous venez d’enseigner',
    body: 'Générez un partiel à partir du chapitre ou des diapositives, relisez le brouillon et le corrigé, puis partagez le lien. Les questions fermées sont notées à l’envoi, les réponses rédigées arrivent avec une note suggérée, et les résultats par question montrent ce qu’il faut reprendre lundi.',
    mockHtml: flow([
      ['Chapitre importé', VIOLET],
      ['Test avec corrigé', BLUE],
      ['Les élèves envoient', AMBER],
      ['Notes prêtes', GREEN],
    ]),
  },
  {
    tag: 'Formation en entreprise',
    tagColor: 'blue',
    title: 'Transformez la politique que personne ne lit en un test qui se corrige seul',
    body: 'Importez la politique de conformité ou de sécurité et générez un test rédigé à partir du document lui-même. Notez-le automatiquement, fixez la note de réussite et envoyez le résultat réussi ou échoué à votre LMS via l’API, au lieu de relancer chacun par e-mail.',
    mockHtml: flow([
      ['Politique importée', VIOLET],
      ['Test de conformité', BLUE],
      ['Les employés envoient', AMBER],
      ['Résultat vers le LMS', GREEN],
    ]),
  },
  {
    tag: 'Recruteurs et équipes de recrutement',
    tagColor: 'amber',
    title: 'Évaluez les compétences avant les entretiens',
    body: 'Créez un test propre au poste à partir de la fiche de poste. Corrigez les questions fermées instantanément, utilisez la relecture assistée par IA sur les réponses courtes, puis établissez votre présélection depuis une seule vue de résultats.',
    mockHtml: flow([
      ['Fiche de poste', VIOLET],
      ['Test de compétences', BLUE],
      ['Les candidats envoient', AMBER],
      ['Présélection', GREEN],
    ]),
  },
  {
    tag: 'Coachs et bootcamps',
    tagColor: 'green',
    title: 'Vérifiez la compréhension chaque semaine, en quelques minutes',
    body: 'Transformez les notes de séance de la semaine en un court contrôle des notions. Partagez-le dans votre groupe de discussion, suivez les réponses en direct et repérez les apprenants qui ont raté la même notion avant la séance suivante.',
    mockHtml: flow([
      ['Notes collées', VIOLET],
      ['Contrôle des notions', BLUE],
      ['Les apprenants envoient', AMBER],
      ['Lacunes visibles', GREEN],
    ]),
  },
]

const howButtons = [{ link: SIGN_UP_URL, text: 'Créer un test gratuitement', type: 'Primary', showArrow: true }]
const stepCard = (inner) =>
  `<div style='margin-top:16px;background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;box-shadow:0 1px 2px rgba(16,24,40,.05);display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const howSteps = [
  {
    title: 'Ajoutez votre source',
    description:
      'Importez le chapitre, les diapositives, la politique ou les notes, ou écrivez un prompt décrivant le test.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('PDF', ...VIOLET)}${pill('Diapositives', ...BLUE)}${pill('Notes', ...GREEN)}${pill('Prompt', ...AMBER)}</div>`,
    ),
  },
  {
    title: 'Relisez le brouillon',
    description:
      'Vérifiez les questions, les distracteurs, les réponses types, les points et le corrigé. Modifiez tout ce que vous voulez, régénérez ce qui ne vous plaît pas, et fixez la durée limite et la note de réussite.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('18 questions', ...VIOLET)}${pill('Corrigé défini', ...GREEN)}${pill('40 min', ...BLUE)}${pill('Réussite 60 %', ...AMBER)}</div>`,
    ),
  },
  {
    title: 'Partagez le test',
    description:
      'Envoyez le lien ou le QR code, fixez la fenêtre de test et laissez les élèves répondre depuis n’importe quel appareil, en ligne ou hors ligne.',
    rawHtml: stepCard(
      `<div style='display:flex;justify-content:space-between;align-items:center;font-size:12px;color:#101828;'><span>formester.com/f/bio-midterm</span>${pill('Ouvert', ...GREEN)}</div>`,
    ),
  },
  {
    title: 'Relisez et publiez',
    description:
      'Les notes des questions fermées sont déjà calculées. Passez en revue les notes suggérées par l’IA pour les réponses rédigées, ajustez si besoin, puis exportez ou synchronisez les résultats.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:8px;flex-wrap:wrap;'>${pill('28 notés auto', ...GREEN)}${pill('6 à relire', ...AMBER)}${pill('Sheets synchronisé', ...BLUE)}</div>`,
    ),
  },
]

const compareTitle = [
  { text: 'Formester face aux formulaires, aux tableurs ', highlight: false, color: '#475467', bold: false },
  { text: 'et aux générateurs de questions', highlight: true, color: '#475467', bold: false },
]
const compareRows = [
  {
    feature: 'Test créé à partir de votre support',
    us: 'Oui, PDF, diapositives, documents, prompts, URL, vidéo',
    them: 'Non, vous rédigez chaque question',
    them2: 'Oui',
  },
  {
    feature: 'Corrigé',
    us: 'Construit au fil de la rédaction, modifiable directement',
    them: 'Tenu à la main, à part',
    them2: 'Souvent un export séparé',
  },
  {
    feature: 'Notation automatique des questions fermées',
    us: 'À l’envoi, totaux en temps réel',
    them: 'Manuel ou à coups de formules',
    them2: 'Variable, souvent limitée',
  },
  {
    feature: 'Correction des réponses rédigées',
    us: 'L’IA suggère une note, vous validez ou corrigez',
    them: 'Entièrement manuelle',
    them2: 'Généralement absente',
  },
  {
    feature: 'Délai du retour',
    us: 'Immédiat là où vous l’autorisez, ou à la publication',
    them: 'Plusieurs jours après',
    them2: 'Selon votre organisation',
  },
  {
    feature: 'Suite donnée selon la note',
    us: 'Remise à niveau, certificat ou module suivant selon la note',
    them: 'Manuelle',
    them2: 'Absente',
  },
  {
    feature: 'Résultats vers carnet de notes ou LMS',
    us: 'Sheets, CSV, API REST, webhooks',
    them: 'Copier-coller',
    them2: 'Export uniquement',
  },
  {
    feature: 'Tests hors ligne',
    us: 'Oui, les envois sont mis en file d’attente puis synchronisés',
    them: 'Repli sur papier',
    them2: 'Rarement',
  },
  {
    feature: 'Coût de départ',
    us: 'Gratuit, réponses illimitées',
    them: 'Gratuit, mais il vous coûte vos soirées',
    them2: 'Offre gratuite souvent limitée',
  },
]

const startTitle = [
  { text: 'Partez du test ', highlight: false, color: '#475467', bold: false },
  { text: 'que vous deviez déjà préparer', highlight: true, color: '#475467', bold: false },
]
const startCards = [
  {
    tag: 'Enseignants',
    tagColor: 'violet',
    title: 'Un partiel à partir d’un chapitre',
    body: 'Importez le texte à lire, obtenez un test aux formats variés avec son corrigé.',
  },
  {
    tag: 'Formation',
    tagColor: 'blue',
    title: 'Un contrôle de conformité à partir d’une politique interne',
    body: 'Générez-le depuis le document, fixez la note de réussite.',
  },
  {
    tag: 'Recrutement',
    tagColor: 'amber',
    title: 'Un test de compétences à partir d’une fiche de poste',
    body: 'Questions fermées et réponses courtes relues par l’IA.',
  },
  {
    tag: 'Coaching',
    tagColor: 'green',
    title: 'Un contrôle hebdomadaire des notions à partir des notes de séance',
    body: 'Un court quiz que vos apprenants terminent en quelques minutes.',
  },
  {
    tag: 'Entraînement',
    tagColor: 'rose',
    title: 'Un test d’entraînement à partir de notes de cours',
    body: 'Avec des explications, pour que les élèves puissent le repasser.',
    link: lp('/ai-quiz-maker/'),
    linkText: 'Essayez notre créateur de quiz IA gratuit',
  },
]

const planStats = [
  { value: 'Gratuit', label: 'génération de tests et notation automatique' },
  { value: 'Illimitées', label: 'réponses aux tests avec l’offre Free' },
  { value: '2 à 50', label: 'générations IA par jour, de Free à Business' },
  { value: 'Business', label: 'API REST pour votre carnet de notes ou LMS' },
]

const faqTitle = [{ text: 'Questions fréquentes', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Qu’est-ce qu’un outil de correction de copies IA ?',
    body: 'Un outil de correction de copies IA utilise l’IA pour évaluer le travail des élèves, comme des quiz, des tests et des réponses rédigées. Dans Formester, l’IA aide aussi à créer l’évaluation : elle rédige les questions et le corrigé à partir de votre support, note automatiquement les questions fermées et suggère des notes pour les réponses rédigées, qu’un enseignant relit.',
  },
  {
    id: 2,
    header: 'Quels types de questions sont corrigés automatiquement ?',
    body: 'Les QCM, les questions vrai ou faux, les textes à trous, les associations et les questions numériques sont notés d’après le corrigé dès qu’un élève envoie son test. Les totaux sont calculés en temps réel.',
  },
  {
    id: 3,
    header: 'Comment fonctionne la correction IA pour les réponses courtes et ouvertes ?',
    body: 'Vous définissez une réponse type et des points pour la question. La relecture assistée par IA lit chaque réponse par rapport à cette réponse type et suggère une note. Vous pouvez valider la suggestion ou la modifier avant la publication des résultats : la note finale reste donc toujours une décision humaine.',
  },
  {
    id: 4,
    header: 'Puis-je modifier les questions et le corrigé créés par l’IA ?',
    body: 'Oui. Chaque test généré est un brouillon dans l’éditeur. Reformulez les questions, changez la difficulté, remplacez les distracteurs, régénérez des questions une par une et modifiez le corrigé directement.',
  },
  {
    id: 5,
    header: 'Les élèves peuvent-ils recevoir un retour immédiat ?',
    body: 'Oui, si vous le souhaitez. Le retour en temps réel peut indiquer aux élèves si une réponse est juste au moment où ils répondent, et l’orientation selon la note peut les envoyer vers une remise à niveau, un certificat ou le module suivant selon leur résultat. Vous pouvez aussi garder tous les résultats jusqu’à leur publication.',
  },
  {
    id: 6,
    header: 'Comment les notes arrivent-elles dans mon carnet de notes ou mon LMS ?',
    body: 'Exportez les résultats en CSV, synchronisez-les avec Google Sheets, ou envoyez les notes via l’API REST et les webhooks, disponibles avec l’offre Business. Il n’y a aucune étape de copier-coller.',
  },
  {
    id: 7,
    header: 'Un test peut-il se dérouler sans internet ?',
    body: 'Oui. Avec le mode hors ligne activé, les élèves peuvent passer le test sans connexion. Les envois sont mis en file d’attente sur l’appareil et se synchronisent à la reconnexion.',
  },
  {
    id: 8,
    header: 'Les données des élèves servent-elles à entraîner des modèles d’IA ?',
    body: 'Non. Formester indique dans son accord de traitement des données que les données des clients, y compris les réponses aux tests, ne sont utilisées ni pour des statistiques, ni pour la publicité, ni pour le marketing, ni pour l’entraînement de produits.',
  },
  {
    id: 9,
    header: 'Peut-on commencer gratuitement ?',
    body: 'Oui. L’offre gratuite inclut la génération de tests et la notation automatique, avec des réponses illimitées. La génération IA a un quota quotidien qui augmente avec les offres payantes, et l’orientation avancée et l’accès à l’API font partie des offres payantes, comme indiqué sur la page des tarifs.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Créer un test gratuitement', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Voir les tarifs', type: 'White', showArrow: false },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester AI Grading',
    applicationCategory: 'EducationalApplication',
    operatingSystem: 'Web, Android, iOS',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>
