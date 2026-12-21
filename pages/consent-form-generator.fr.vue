<template>
  <div class="cfg-page">
    <AiHero
      :title="heroTitle"
      :description="heroDescription"
      type="Form"
      buttonText="Générer mon formulaire de consentement"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <StickyStepsSection
      id="how-it-works"
      badge="Comment ça marche"
      heading="Comment créer un formulaire de consentement en ligne"
      description="Partez d’un prompt, d’un modèle ou du formulaire papier que vous utilisez aujourd’hui. Vous pouvez modifier chaque champ avant de le partager."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="what-it-captures"
      eyebrow="Ce qui est enregistré"
      :title="capturesTitle"
      description="Chaque réponse conserve ensemble les réponses du signataire et sa signature, avec les informations qui montrent qui a donné son accord et quand."
      :rows="capturesRows"
      class="page-component-item"
    />

    <CardGrid
      id="devices"
      eyebrow="Téléphones et tablettes"
      description="Chacun signe où cela lui convient, sur place ou avant d’arriver. Le formulaire s’ouvre dans le navigateur : il n’y a rien à installer."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="devicesTitle"
      :cards="deviceCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="signed-pdf"
      eyebrow="Offre Business"
      :title="pdfTitle"
      :description="pdfDescription"
      :rows="pdfRows"
      class="page-component-item"
    />

    <CardGrid
      id="templates"
      eyebrow="Modèles"
      description="Formester propose plus de 20 modèles de formulaire de consentement prêts à l’emploi. Chacun ci-dessous comporte déjà un champ de signature : ouvrez-en un, adaptez le texte à votre situation et partagez-le. Les modèles sont en anglais."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="templatesTitle"
      :cards="templateCards"
      class="cfg-templates page-component-item"
    />
    <div class="cfg-more">
      <NuxtLink :to="lp('/templates/categories/consent-forms/')" class="cfg-more__link">
        Voir plus de 20 modèles de formulaire de consentement (en anglais) <span aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>

    <CardGrid
      id="use-cases"
      eyebrow="Cas d’usage"
      description="Les équipes marketing, événementielles, scolaires, RH et de recherche utilisent Formester pour remplacer les formulaires de consentement papier."
      columns="3"
      :title="useCasesTitle"
      :cards="useCaseCards"
      class="page-component-item"
    />

    <CardGrid
      id="security"
      eyebrow="Sécurité"
      description="Un formulaire de consentement contient des données personnelles : vos données sont donc chiffrées et ne servent jamais à entraîner une IA."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="securityTitle"
      :cards="securityCards"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <FaqSection id="faq" centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Gratuit pour commencer"
      heading="Créez votre formulaire de consentement"
      :description="ctaDescription"
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'
import { businessYearly } from '@/constants/plan.fr'
import * as englishPlans from '@/constants/plan'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const PAGE_URL = 'https://formester.com/fr/formulaire-de-consentement/'
const META_TITLE = 'Créer un formulaire de consentement en ligne | Formester'
const META_DESCRIPTION =
  'Créez un formulaire de consentement en ligne avec l’IA ou un modèle. Recueillez des signatures manuscrites sur tout appareil et gardez un PDF signé.'
const OG_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp'

// "45 $", from the French plan constants.
const BUSINESS_PRICE = businessYearly.price
// "45", for the structured data.
const amount = (plan) => plan.price.replace('$', '')

// Hero: the live AI generator (components/features/AiHero.vue), preset with consent prompts.
const heroTitle = [
  { text: 'Formulaire de consentement en ligne gratuit ', highlight: false, color: '#000000', bold: false },
  { text: 'avec signature électronique', highlight: true, color: '#000000', bold: false },
]
const heroDescription =
  'Décrivez le consentement dont vous avez besoin ou importez votre formulaire papier. Formester crée un formulaire de consentement en ligne avec un champ de signature, prêt à être partagé par lien.'
const heroPlaceholder =
  'Décrivez votre formulaire de consentement. Exemple : une autorisation de droit à l’image pour un shooting de lancement de produit, avec nom, e-mail, l’usage que nous pouvons faire des images, une case de consentement et une signature.'
const heroSuggestions = [
  {
    label: 'Droit à l’image',
    text: 'Crée un formulaire d’autorisation de photos et de vidéos pour un shooting marketing. Demande le nom et l’e-mail de la personne, l’usage que nous pouvons faire de ses images, une case de consentement et une signature.',
  },
  {
    label: 'Décharge d’événement',
    text: 'Crée une décharge de responsabilité pour un week-end de randonnée avec les informations du participant, un contact en cas d’urgence, une case de reconnaissance des risques et une signature.',
  },
  {
    label: 'Autorisation parentale',
    text: 'Crée une autorisation parentale pour une sortie scolaire avec le nom de l’élève, le nom et le numéro de téléphone du parent, des cases d’autorisation et la signature du parent.',
  },
  {
    label: 'Consentement de recherche',
    text: 'Crée un formulaire de consentement pour un entretien dans une étude utilisateur. Il explique comment les enregistrements sont utilisés, avec des cases à cocher pour l’enregistrement et les citations, et une signature.',
  },
]
const heroFooterItems = [
  { text: 'Création et signatures gratuites' },
  { text: 'PDF signés avec l’offre Business' },
  { text: 'Essai sans inscription' },
]

// Section: how it works.
const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary' }]
const howSteps = [
  {
    title: 'Décrivez-le ou choisissez un modèle',
    description:
      'Indiquez ce que couvre le consentement, importez votre formulaire papier ou PDF actuel, ou partez d’un modèle de formulaire de consentement. L’IA le transforme en formulaire modifiable en quelques secondes.',
  },
  {
    title: 'Ajoutez les détails du consentement',
    description:
      'Rédigez le texte du consentement, puis ajoutez une case Conditions générales et un champ Signature. Rendez les deux obligatoires : personne ne peut envoyer le formulaire sans accepter et signer.',
  },
  {
    title: 'Partagez-le et recueillez les signatures',
    description:
      'Envoyez le lien ou intégrez le formulaire à votre site. Chacun lit, coche et signe avec le doigt, la souris ou le pavé tactile, et chaque réponse est enregistrée dans Results.',
  },
]

// Real product screenshots, reused from the form-to-PDF and auto-fill PDF work. Sizing lives in the page CSS below.
const shot = (file, width, height, alt) =>
  `<img src='${file}' width='${width}' height='${height}' alt='${alt}' loading='lazy' class='cfg-shot' />`

// Section: what a signed consent captures.
const capturesTitle = [
  { text: 'Ce que ', highlight: false, color: '#475467', bold: false },
  { text: 'enregistre', highlight: true, color: '#475467', bold: false },
  { text: ' un formulaire de consentement signé', highlight: false, color: '#475467', bold: false },
]
const capturesRows = [
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/021d1a77ccdba7fe_form-with-signature.webp',
      1280,
      1440,
      'Éditeur de formulaires Formester avec un champ Signature obligatoire ajouté en bas d’un formulaire d’exemple',
    ),
    kicker: 'Champ de signature',
    title: 'Un enregistrement pour chaque signataire',
    body: 'Le champ de signature permet de dessiner sa signature sur un téléphone, une tablette ou un ordinateur. Elle est enregistrée avec les autres réponses : la signature et ce que la personne a accepté restent ensemble.',
    bullets: [
      { text: 'Une signature manuscrite, avec un bouton pour l’effacer et signer à nouveau' },
      { text: 'Une case de consentement et des champs obligatoires, pour qu’aucun formulaire ne parte incomplet' },
      { text: 'Nom, date, informations du tuteur légal ou tout ce que vous demandez' },
      { text: 'Import de fichiers pour une pièce d’identité ou un justificatif' },
      {
        text: 'Heure d’envoi, adresse IP et informations sur le navigateur, sauf si vous activez les envois anonymes',
      },
      { text: 'Historique des versions quand votre équipe modifie ensuite une réponse' },
    ],
    link: lp('/features/electronic-signature/'),
    linkText: 'Découvrir le champ de signature',
  },
]

// Section: phones and tablets. Signature pad uses pointer events, so it works with touch.
const devicesTitle = [
  { text: 'Une appli de formulaire de consentement pour ', highlight: false, color: '#475467', bold: false },
  { text: 'téléphones et tablettes', highlight: true, color: '#475467', bold: false },
]
const deviceCards = [
  {
    tag: 'Sur place',
    tagColor: 'violet',
    title: 'Sur une tablette à l’accueil',
    body: 'Ouvrez le formulaire sur une tablette à la réception ou à la table d’enregistrement. Chacun lit les conditions, coche la case et signe avec le doigt avant son rendez-vous ou son activité.',
  },
  {
    tag: 'À distance',
    tagColor: 'blue',
    title: 'Sur son propre téléphone',
    body: 'Envoyez le lien du formulaire par e-mail ou par SMS, ou imprimez un QR code à scanner à l’entrée. Chacun lit et signe sur son téléphone, et la réponse arrive dans votre Results.',
    link: lp('/features/qr-code-generator/'),
    linkText: 'Des QR codes pour vos formulaires',
  },
]

// Section: signed PDF. Business only.
const pdfTitle = [
  { text: 'Un PDF signé pour ', highlight: false, color: '#475467', bold: false },
  { text: 'chaque consentement', highlight: true, color: '#475467', bold: false },
]
const pdfDescription = `Certains consentements doivent exister sous forme de document. Avec l’offre Business, à partir de ${BUSINESS_PRICE} par mois en paiement annuel, chaque réponse peut devenir un PDF avec la signature manuscrite en place.`
const pdfRows = [
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp',
      1440,
      755,
      'Un PDF d’accord vierge à côté du même PDF rempli à partir d’une réponse de formulaire, avec la signature manuscrite sur la ligne de signature',
    ),
    kicker: 'Votre mise en page ou la nôtre',
    title: 'La signature apparaît dans le PDF',
    body: 'Utilisez une mise en page toute prête qui liste chaque réponse, ou concevez votre propre document dans l’éditeur de PDF et placez la signature, le texte du consentement et l’heure d’envoi où vous voulez.',
    link: lp('/features/document-generation/'),
    linkText: 'Concevoir votre propre PDF de consentement',
  },
  {
    mediaHtml: shot(
      'https://formester-strapi.s3.ap-south-1.amazonaws.com/64abf4909be9a42e_pdf-settings.webp',
      1280,
      794,
      'Paramètres PDF de Formester avec l’option permettant aux répondants de télécharger un PDF activée et le type de PDF par défaut réglé sur Connected PDF',
    ),
    kicker: 'Envoi',
    title: 'Envoyez-le où il doit aller',
    body: 'Chaque PDF signé est créé dès que la réponse arrive. Choisissez sa destination :',
    bullets: [
      { text: 'Une copie pour le signataire, jointe à l’e-mail de réponse automatique' },
      { text: 'Une pièce jointe à l’e-mail de notification de votre équipe' },
      { text: 'Un bouton de téléchargement sur la page de remerciement' },
      { text: 'Un fichier dans votre dossier Google Drive' },
      { text: 'Un ou plusieurs PDF téléchargés depuis Results' },
    ],
    link: lp('/features/form-to-pdf/'),
    linkText: 'Comment fonctionne le formulaire vers PDF',
  },
]

// Section: consent templates (English templates).
const templatesTitle = [
  { text: 'Modèles de ', highlight: false, color: '#475467', bold: false },
  { text: 'formulaire de consentement', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'Marketing',
    tagColor: 'violet',
    title: 'Autorisation de photos et de médias',
    body: 'Obtenez l’autorisation d’utiliser les photos et les vidéos de quelqu’un dans des publicités, des publications sociales et des supports imprimés.',
    link: lp('/templates/photo-release-form/'),
    linkText: 'Utiliser le modèle',
  },
  {
    tag: 'Médias',
    tagColor: 'blue',
    title: 'Consentement vidéo',
    body: 'Recueillez le consentement avant de filmer des entretiens, des témoignages ou un événement.',
    link: lp('/templates/video-consent-form/'),
    linkText: 'Utiliser le modèle',
  },
  {
    tag: 'Écoles',
    tagColor: 'green',
    title: 'Consentement d’un élève',
    body: 'Les parents donnent leur autorisation pour les sorties, les activités et les photos depuis leur téléphone.',
    link: lp('/templates/student-consent-form-template/'),
    linkText: 'Utiliser le modèle',
  },
  {
    tag: 'Événements',
    tagColor: 'amber',
    title: 'Décharge d’événement et droit à l’image',
    body: 'Les participants acceptent les risques de l’événement et d’être photographiés dans un seul formulaire.',
    link: lp('/templates/event-waiver-form/'),
    linkText: 'Utiliser le modèle',
  },
  {
    tag: 'Sport',
    tagColor: 'rose',
    title: 'Adhésion à une salle de sport et décharge de responsabilité',
    body: 'Les nouveaux membres signent la décharge de responsabilité au moment de leur inscription.',
    link: lp('/templates/gym-waiver-form/'),
    linkText: 'Utiliser le modèle',
  },
  {
    tag: 'RH',
    tagColor: 'violet',
    title: 'Autorisation de vérification des antécédents',
    body: 'Les candidats donnent leur accord pour une vérification des antécédents avant que vous n’en commandiez une.',
    link: lp('/templates/background-check-authorization-form-22780/'),
    linkText: 'Utiliser le modèle',
  },
  {
    tag: 'Recherche',
    tagColor: 'blue',
    title: 'Consentement d’entretien',
    body: 'Les participants acceptent un entretien et la façon dont vous allez l’enregistrer et l’utiliser.',
    link: lp('/templates/interview-consent-form-13882/'),
    linkText: 'Utiliser le modèle',
  },
  {
    tag: 'Général',
    tagColor: 'green',
    title: 'Formulaire de consentement numérique',
    body: 'Un formulaire de consentement général que vous pouvez adapter à votre propre accord.',
    link: lp('/templates/digital-consent-form-47461/'),
    linkText: 'Utiliser le modèle',
  },
]

// Section: use cases. Each card links to the category or feature that does that job.
const useCasesTitle = [
  { text: 'Des formulaires de consentement pour ', highlight: false, color: '#475467', bold: false },
  { text: 'chaque équipe', highlight: true, color: '#475467', bold: false },
]
const useCaseCards = [
  {
    tag: 'Marketing',
    tagColor: 'violet',
    title: 'Équipes marketing et médias',
    body: 'Recueillez une autorisation signée de chaque personne présente à un shooting avant que les photos ne servent dans une campagne.',
    link: lp('/templates/categories/media-release/'),
    linkText: 'Modèles d’autorisation média (en anglais)',
  },
  {
    tag: 'Événements',
    tagColor: 'amber',
    title: 'Événements, salles de sport et studios',
    body: 'Faites signer la décharge en ligne à chaque participant avant son arrivée, pour que l’accueil reste rapide.',
    link: lp('/templates/categories/releases-waivers/'),
    linkText: 'Modèles de décharge de responsabilité (en anglais)',
  },
  {
    tag: 'Écoles',
    tagColor: 'green',
    title: 'Écoles et programmes jeunesse',
    body: 'Envoyez à chaque famille un lien avec le nom de l’élève déjà rempli : les parents n’ont plus qu’à lire, cocher et signer.',
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Préremplir les champs du formulaire',
  },
  {
    tag: 'RH',
    tagColor: 'blue',
    title: 'RH et recrutement',
    body: 'Les candidats signent le consentement et importent une pièce d’identité dans le même formulaire.',
    link: lp('/features/file-upload-forms/'),
    linkText: 'Formulaires avec import de fichiers',
  },
  {
    tag: 'Recherche',
    tagColor: 'rose',
    title: 'Équipes de recherche et d’UX',
    body: 'N’affichez les questions sur l’enregistrement qu’aux personnes qui acceptent d’être enregistrées, grâce à la logique conditionnelle de l’offre Personal.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Logique conditionnelle',
  },
  {
    tag: 'Toute équipe',
    tagColor: 'violet',
    title: 'Associations, structures à but non lucratif et petites entreprises',
    body: 'Parcourez tous les modèles de formulaire de consentement et adaptez le plus proche à votre propre texte.',
    link: lp('/templates/categories/consent-forms/'),
    linkText: 'Tous les modèles de formulaire de consentement (en anglais)',
  },
]

// Section: security.
const securityTitle = [
  { text: 'Vos formulaires de consentement ', highlight: false, color: '#475467', bold: false },
  { text: 'restent privés', highlight: true, color: '#475467', bold: false },
]
const securityCards = [
  {
    tag: 'Chiffrement',
    tagColor: 'violet',
    title: 'Chiffré en transit et au repos',
    body: 'Les réponses transitent par HTTPS et sont chiffrées là où elles sont stockées. Les sauvegardes sont chiffrées aussi.',
    link: lp('/security/'),
    linkText: 'Présentation de la sécurité',
  },
  {
    tag: 'Vos données',
    tagColor: 'blue',
    title: 'Jamais utilisées pour entraîner une IA',
    body: 'Formester n’utilise pas les données de vos formulaires pour l’analyse, la publicité, le marketing ou l’entraînement de ses produits.',
  },
  {
    tag: 'Confidentialité',
    tagColor: 'green',
    title: 'Un DPA pour le RGPD, le UK GDPR et le CCPA',
    body: 'L’accord de traitement des données (DPA) de Formester couvre le RGPD, le UK GDPR et le CCPA, pour les équipes qui doivent en conserver un exemplaire.',
    link: lp('/dpa/'),
    linkText: 'Lire le DPA',
  },
]

// Translated from the English G2 reviews on pages/consent-form-generator.vue; the section says so.
// Names, companies and job titles stay as each person wrote them.
const testimonialsHeading = [
  { text: 'Ce que disent les équipes ', highlight: false, color: '#475467', bold: false },
  { text: 'sur G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'La page des résultats d’envoi est bien présentée, sous forme de tableau d’entrées … les options PDF et e-mail sont solides et faciles à utiliser.',
  },
  {
    id: 2,
    name: 'Mark J.',
    position: 'Webmaster, small business (G2 review)',
    comment:
      'Formester est une solution complète, simple à intégrer, de formulaire vers e-mail, qui offre toutes les fonctions dont mon site a besoin.',
  },
  {
    id: 3,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Leur support est excellent. Ils répondent vite à toutes les questions et aident aussi pour les questions techniques et le dépannage.',
  },
]

// FAQ: plain text, reused verbatim in FAQPage JSON-LD.
const faqTitle = [
  { text: 'Questions sur le formulaire de consentement', highlight: false, color: '#475467', bold: false },
]
const faqList = [
  {
    id: 1,
    header: 'Comment créer un formulaire de consentement en ligne ?',
    body: 'Décrivez le consentement dont vous avez besoin dans le générateur en haut de cette page, importez votre formulaire papier ou ouvrez un modèle de formulaire de consentement. Ajoutez ensuite votre texte de consentement, une case Conditions générales et un champ Signature, puis partagez le formulaire par lien ou intégrez-le à votre site.',
  },
  {
    id: 2,
    header: 'Un formulaire de consentement peut-il être signé électroniquement ?',
    body: 'Oui. Ajoutez un champ Signature : chacun dessine sa signature électronique à l’écran avec le doigt, la souris ou le pavé tactile. Elle est enregistrée dans la même réponse que ses réponses et la case de consentement.',
  },
  {
    id: 3,
    header: 'Un formulaire de consentement en ligne a-t-il une valeur juridique ?',
    body: 'Dans de nombreux cas, oui. Les signatures électroniques sont généralement reconnues par des textes comme l’ESIGN Act et l’UETA aux États-Unis et le règlement eIDAS de l’UE, qui prévoient qu’une signature ne peut pas être refusée au seul motif qu’elle est électronique. Formester enregistre la signature manuscrite avec l’heure d’envoi, l’adresse IP et les informations sur le navigateur et l’appareil, sauf si vous activez l’envoi anonyme. Certains domaines et certains pays imposent des règles supplémentaires pour certains consentements : vérifiez donc les exigences qui s’appliquent au vôtre.',
  },
  {
    id: 4,
    header: 'Puis-je créer mon propre formulaire de consentement ?',
    body: 'Oui. Vous rédigez le texte et choisissez les champs. Beaucoup d’équipes partent d’un modèle ou du générateur IA pour gagner du temps, puis modifient chaque question. Si le consentement comporte un risque juridique, faites relire le texte par un avocat.',
  },
  {
    id: 5,
    header: 'Qu’est-ce qu’un formulaire de consentement numérique ?',
    body: 'Un formulaire de consentement numérique, ou électronique, est un formulaire que l’on remplit et signe en ligne au lieu du papier. La personne lit les conditions, coche une case pour accepter et signe à l’écran. Vous obtenez ses réponses, sa signature et l’heure d’envoi dans un seul enregistrement. Pour un consentement éclairé, par exemple avant une étude ou un soin, le texte doit expliquer clairement à quoi la personne s’engage.',
  },
  {
    id: 6,
    header: 'Qu’est-ce qu’un formulaire de consentement signé, et comment en garder une copie PDF ?',
    body: `Un formulaire de consentement signé est le formulaire rempli avec la signature de la personne, qui montre ce qu’elle a accepté. Avec l’offre Business (${BUSINESS_PRICE} par mois en paiement annuel), Formester peut transformer chaque réponse en PDF avec la signature en place. Vous pouvez l’envoyer par e-mail au signataire, le joindre à la notification de votre équipe, l’enregistrer dans Google Drive ou le télécharger depuis Results.`,
  },
  {
    id: 7,
    header: 'Existe-t-il une appli de formulaire de consentement gratuite ?',
    body: 'Oui. L’offre gratuite de Formester vous permet de créer des formulaires de consentement, d’ajouter un champ de signature et de recueillir un nombre illimité de réponses. Les formulaires s’ouvrent dans le navigateur sur téléphone, tablette et ordinateur : les signataires n’ont rien à installer. Les PDF signés nécessitent l’offre Business.',
  },
  {
    id: 8,
    header: 'Que doit contenir un formulaire de consentement ?',
    body: 'Un titre clair, qui demande et pourquoi, à quoi la personne consent, les risques éventuels, comment ses données ou ses images seront utilisées, comment retirer son consentement, et un contact. Terminez par une case de consentement, le nom de la personne, la date et sa signature. Pour un mineur, ajoutez le nom du parent ou du tuteur légal et son lien avec l’enfant.',
  },
  {
    id: 9,
    header: 'Comment obtenir une autorisation parentale en ligne ?',
    body: 'Envoyez aux parents un lien vers un formulaire avec les informations de l’enfant, l’activité et un champ de signature pour le parent ou le tuteur légal. Vous pouvez préremplir le nom de l’élève dans le lien pour que les parents n’aient qu’à vérifier et signer. Avec l’offre Personal, vous pouvez aussi demander aux parents de vérifier leur e-mail avec un code à usage unique avant l’envoi.',
  },
]

const ctaDescription = `Créez-le et recueillez des signatures avec l’offre gratuite. Ajoutez les PDF signés avec l’offre Business, à partir de ${BUSINESS_PRICE} par mois en paiement annuel.`
const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true },
  { link: '#ai-form-builder', text: 'Essayer le générateur', type: 'White', showArrow: false },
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
    { property: 'og:image', content: OG_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: OG_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Générateur de formulaire de consentement Formester',
    inLanguage: 'fr',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: [
      {
        '@type': 'Offer',
        name: 'Free',
        price: amount(englishPlans.free),
        priceCurrency: 'USD',
        description:
          'Créez des formulaires de consentement et recueillez des signatures électroniques avec des réponses illimitées',
      },
      {
        '@type': 'Offer',
        name: 'Business',
        price: amount(englishPlans.businessYearly),
        priceCurrency: 'USD',
        description: 'Ajoute un PDF signé pour chaque réponse. Prix par mois, en paiement annuel',
      },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
      { '@type': 'ListItem', position: 2, name: 'Formulaire de consentement', item: PAGE_URL },
    ],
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

<style src="../assets/css/pages/consent-form-generator.global.css"></style>

<style scoped src="../assets/css/pages/consent-form-generator.css"></style>
