<template>
  <div>
    <HeroV2
      layout="split"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Formulaires et réponses illimités avec l’offre Free"
      :mockupHtml="heroMockupHtml"
      class="page-component-item"
    />

    <TrustSeals class="page-component-item" />

    <Trustbadges :title="badgesTitle" class="page-component-item" />

    <CardGrid
      id="why-switch"
      eyebrow="Limites de Google Forms"
      columns="3"
      :title="whyTitle"
      :description="whyDescription"
      :cards="whyCards"
      class="page-component-item"
    />

    <section id="which-one" class="gfa-pick page-component-item">
      <div class="gfa-inner">
        <SectionHeader
          eyebrow="Lequel choisir ?"
          :title="pickTitle"
          description="Google Forms est gratuit, simple et intégré à Google Workspace. Formester est aussi gratuit pour commencer : le choix dépend donc de ce que votre formulaire doit faire."
        />
        <div class="gfa-pick__grid">
          <div
            v-for="card in pickCards"
            :key="card.title"
            class="gfa-pick__card"
            :class="{ 'gfa-pick__card--us': card.us }"
          >
            <h3 class="gfa-pick__title">{{ card.title }}</h3>
            <ul class="gfa-pick__list">
              <li v-for="point in card.points" :key="point">{{ point }}</li>
            </ul>
          </div>
        </div>
      </div>
    </section>

    <section id="compare" class="gfa-compare page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Côte à côte"
          :title="compareTitle"
          description="Les prix de Formester sont par mois, facturés annuellement. Tous les prix sont en dollars américains (USD)."
        />
        <table class="gfa-table">
          <thead>
            <tr>
              <th scope="col"><span class="gfa-sr">Fonctionnalité</span></th>
              <th scope="col" class="gfa-us">Formester</th>
              <th scope="col">Google Forms</th>
            </tr>
          </thead>
          <tbody v-for="group in compareGroups" :key="group.title">
            <tr class="gfa-table__group">
              <th colspan="3" scope="rowgroup">{{ group.title }}</th>
            </tr>
            <tr v-for="row in group.rows" :key="row.label">
              <th scope="row">{{ row.label }}</th>
              <td data-label="Formester" class="gfa-us">{{ row.us }}</td>
              <td data-label="Google Forms">{{ row.google }}</td>
            </tr>
          </tbody>
        </table>
        <p class="gfa-footnote">
          Les informations sur Google Forms proviennent des pages d’aide de Google sur les types de questions, les
          sections et le partage. Vous comparez d’autres outils ? Consultez
          <NuxtLink :to="lp('/blog/top-google-forms-alternatives/')"
            >les meilleures alternatives à Google Forms, comparées (en anglais)</NuxtLink
          >.
        </p>
      </div>
    </section>

    <section id="switch" class="gfa-switch page-component-item">
      <div class="gfa-inner gfa-inner--narrow">
        <SectionHeader
          eyebrow="Changer d’outil"
          :title="switchTitle"
          description="Inutile de reconstruire vos formulaires à la main. L’outil d’import les lit depuis votre compte Google, ils n’ont donc pas besoin d’être publics, et il est disponible avec toutes les offres."
        />
        <ol class="gfa-steps">
          <li class="gfa-step">
            <h3 class="gfa-step__title">Ouvrez l’outil d’import</h3>
            <p>
              Dans votre tableau de bord Formester, cliquez sur <strong>Créer</strong>, puis sur
              <strong>Importer un formulaire</strong>, et choisissez <strong>Google Forms</strong>. Vous avez déjà un
              compte ? <a :href="importUrl">Accédez directement à l’outil d’import</a>.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Choisissez vos formulaires</h3>
            <p>
              Cliquez sur <strong>Connect Your Google Account</strong>, connectez-vous, puis sélectionnez un ou
              plusieurs formulaires dans le sélecteur de fichiers de Google. Formester ne peut lire que les formulaires
              que vous choisissez, et les importe tous en une seule fois.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Vérifiez le formulaire importé</h3>
            <p>
              Chaque formulaire s’ouvre dans l’éditeur Formester avec ses questions, ses réponses obligatoires, ses
              sections, ses sauts entre sections, ses images, ses vidéos YouTube et la notation des quiz pour les
              questions à choix. Les sauts nécessitent l’offre Personal pour fonctionner. Relisez le formulaire une fois
              avant de le partager.
            </p>
          </li>
          <li class="gfa-step">
            <h3 class="gfa-step__title">Ajoutez ce que Google Forms ne permettait pas</h3>
            <p>
              Ajoutez un <NuxtLink :to="lp('/features/online-payments/')">champ de paiement</NuxtLink> ou des règles qui
              affichent ou masquent des questions (les deux avec Free), ou activez la vérification de l’e-mail
              (Personal). Partagez ensuite le nouveau lien ou intégrez le formulaire à votre site. Si votre équipe
              travaille encore à partir d’une feuille de calcul,
              <NuxtLink :to="lp('/integrations/google-sheets/')">connectez Google Sheets</NuxtLink> et les nouvelles
              réponses continueront d’y arriver.
            </p>
          </li>
        </ol>
        <div class="gfa-switch__cta">
          <FButton variant="primary" size="lg" :href="importSignUpUrl">Importer gratuitement vos Google Forms</FButton>
        </div>
      </div>
    </section>

    <section id="after-submit" class="gfa-after page-component-item">
      <div class="gfa-inner gfa-after__grid">
        <div class="gfa-after__copy">
          <SectionHeader
            eyebrow="Après l’envoi"
            :title="afterTitle"
            align="left"
            description="Dans Google Forms, une réponse attend dans l’onglet Résumé ou dans une feuille de calcul jusqu’à ce que quelqu’un s’en occupe. Formester peut lancer l’étape suivante pour vous."
          />
          <ul class="gfa-after__list">
            <li>Envoyez à chaque répondant un e-mail de confirmation personnalisé, avec l’offre Free.</li>
            <li>
              Envoyez chaque réponse par e-mail à un approbateur : sa décision détermine quel suivi part ensuite.
              <NuxtLink :to="lp('/features/workflows/')">Les workflows</NuxtLink> fonctionnent avec toutes les offres et
              envoient les e-mails depuis le compte e-mail que vous connectez.
            </li>
            <li>
              Transformez chaque réponse en
              <NuxtLink :to="lp('/features/document-generation/')">PDF avec votre propre mise en page</NuxtLink>, comme
              un récapitulatif de commande ou un formulaire d’accueil signé. Cette fonction fait partie de l’offre
              Business, 45 $/mois facturés annuellement.
            </li>
            <li>
              Envoyez les réponses vers Google Sheets, Slack, Notion ou Zapier, ou vers votre propre système avec un
              webhook.
            </li>
          </ul>
        </div>
        <div
          class="gfa-mail"
          role="img"
          aria-label="Exemple d’e-mail d’approbation : Maya Torres s’est inscrite à un atelier, et l’approbateur peut cliquer sur Approuver ou Rejeter."
        >
          <p class="gfa-mail__subject">Approuver l’inscription de Maya à l’atelier ?</p>
          <p class="gfa-mail__to">À : workshops@example.com</p>
          <dl class="gfa-mail__answers">
            <div>
              <dt>Nom complet</dt>
              <dd>Maya Torres</dd>
            </div>
            <div>
              <dt>Session</dt>
              <dd>Samedi matin</dd>
            </div>
            <div>
              <dt>Frais de l’atelier</dt>
              <dd>40,00 $</dd>
            </div>
          </dl>
          <span class="gfa-mail__btn">Approuver</span>
          <span class="gfa-mail__btn gfa-mail__btn--reject">Rejeter</span>
        </div>
      </div>
    </section>

    <CardGrid
      eyebrow="Champs avancés"
      :title="fieldsTitle"
      description="Google Forms propose 12 types de questions. Formester couvre aussi les plus courants, et ajoute des champs comme ceux-ci."
      :cards="fieldCards"
      class="page-component-item"
    />

    <TestimonialsV2
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <FaqSection
      :title="faqTitle"
      description="Les questions que l’on se pose avant de quitter Google Forms."
      :faqList="faqList"
      class="page-component-item"
    />

    <CallToActionSection :ctaValue="ctaValue" class="page-component-item" />
  </div>
</template>

<script setup>
import CallToActionSection from '@/components/CallToActionSection.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import Trustbadges from '@/components/strapi/Trustbadges.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/fr/alternative-google-forms/'
const META_TITLE = 'Alternative Google Forms gratuite avec paiements | Formester'
const META_DESCRIPTION =
  'Alternative à Google Forms gratuite avec paiements, signatures et validation des réponses. Importez vos Google Forms. Réponses illimitées avec l’offre Free.'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'
const signUpUrl = 'https://app.formester.com/users/sign_up?locale=fr'
const IMPORT_PATH = '/forms/create/import/google-forms'
const importUrl = `https://app.formester.com${IMPORT_PATH}`
// New visitors sign up first; `next` then opens the importer. The plain import URL sends them to sign-in instead.
const importSignUpUrl = `${signUpUrl}&next=${IMPORT_PATH}`

const heroTitle = [
  { id: 1, text: 'L’alternative gratuite à Google Forms avec ', highlight: false },
  { id: 2, text: 'paiements, signatures et validations', highlight: true },
]
const heroDescription =
  'Encaissez des paiements et recueillez des signatures dans le formulaire, puis envoyez chaque réponse à quelqu’un pour validation. Vous pouvez importer les Google Forms que vous avez déjà.'
const heroButtons = [
  { id: 1, link: signUpUrl, text: 'Commencer gratuitement', type: 'Primary', showArrow: true },
  { id: 2, link: importSignUpUrl, text: 'Importer vos Google Forms', type: 'Secondary' },
]
// Drawn to match how each product renders a published form, so the colors, radii and fonts below are theirs.
const heroMockupHtml = `
<div class='gfa-hero' role='img' aria-label='Le même formulaire d’inscription à un atelier dans Google Forms et dans Formester. La version Formester recueille aussi une signature et un paiement de 40 $.'>
  <div class='gfa-hero__col gfa-hero__col--google'>
    <span class='gfa-hero__tag'>Google Forms</span>
    <div class='gfa-g'>
      <div class='gfa-g__card gfa-g__card--head'>
        <p class='gfa-g__title'>Inscription à l’atelier</p>
        <p class='gfa-g__note'>* Indique une question obligatoire</p>
      </div>
      <div class='gfa-g__card'>
        <p class='gfa-g__q'>Nom complet <i>*</i></p>
        <p class='gfa-g__line'>Votre réponse</p>
      </div>
      <div class='gfa-g__card'>
        <p class='gfa-g__q'>Quelle session ? <i>*</i></p>
        <p class='gfa-g__radio'>Samedi matin</p>
        <p class='gfa-g__radio'>Dimanche matin</p>
      </div>
      <div class='gfa-g__foot'><span class='gfa-g__submit'>Envoyer</span><span class='gfa-g__clear'>Effacer le formulaire</span></div>
    </div>
  </div>
  <div class='gfa-hero__col gfa-hero__col--formester'>
    <span class='gfa-hero__tag gfa-hero__tag--us'>Formester</span>
    <div class='gfa-f'>
      <p class='gfa-f__title'>Inscription à l’atelier</p>
      <p class='gfa-f__label'>Nom complet <i>*</i></p>
      <p class='gfa-f__input'>Maya Torres</p>
      <p class='gfa-f__label'>Quelle session ? <i>*</i></p>
      <p class='gfa-f__radio gfa-f__radio--on'>Samedi matin</p>
      <p class='gfa-f__radio'>Dimanche matin</p>
      <p class='gfa-f__label'>Signature <i>*</i></p>
      <p class='gfa-f__sign'></p>
      <p class='gfa-f__label'>Frais de l’atelier</p>
      <div class='gfa-f__pay'><p class='gfa-f__input'>USD</p><p class='gfa-f__input'>40</p></div>
      <span class='gfa-f__submit'>Payer et s’inscrire</span>
    </div>
  </div>
</div>`

const badgesTitle = [{ id: 1, text: 'Noté par les utilisateurs de Formester', highlight: false }]

const whyTitle = [
  { text: 'Pourquoi chercher une ', highlight: false },
  { text: 'alternative à Google Forms ?', highlight: true },
]
const whyDescription =
  'Google Forms convient bien aux formulaires simples et internes. Ces limites apparaissent quand des clients, des candidats ou des parents remplissent votre formulaire.'
const whyCards = [
  {
    title: 'L’import de fichiers exige une connexion Google',
    body: 'Ajoutez une question d’import de fichier à un Google Form et les répondants doivent se connecter à un compte Google pour y répondre. Tout le monde peut ouvrir un formulaire Formester public et joindre des fichiers sans compte.',
    link: lp('/features/file-upload-forms/'),
    linkText: 'Formulaires avec import de fichiers',
  },
  {
    title: 'Impossible d’encaisser un paiement',
    body: 'Il faut un module complémentaire ou un lien de paiement séparé pour les commandes et les événements payants. Formester propose des champs Stripe, PayPal et Authorize.net avec l’offre Free.',
    link: lp('/features/online-payments/'),
    linkText: 'Paiements en ligne',
  },
  {
    title: 'Pas de question de signature',
    body: 'Les répondants peuvent seulement saisir leur nom ou importer un fichier signé. Formester propose un champ de signature avec l’offre Free : ils signent à la souris ou du doigt.',
    link: lp('/features/electronic-signature/'),
    linkText: 'Signatures électroniques',
  },
  {
    title: 'Sa logique se limite aux sauts entre sections',
    body: 'Google Forms peut envoyer les répondants vers une autre section selon une seule réponse. Formester propose une logique conditionnelle avancée : combinez plusieurs réponses pour afficher des questions, les rendre obligatoires, passer des pages ou modifier un total. Elle commence avec l’offre Personal.',
    link: lp('/features/conditional-logic/'),
    linkText: 'Logique conditionnelle',
  },
  {
    title: 'Pas d’étape de validation',
    body: 'Google Forms peut vous envoyer un e-mail pour une nouvelle réponse, le reste vous revient. Formester peut l’envoyer par e-mail à un approbateur et envoyer un suivi différent selon chaque décision.',
    link: lp('/features/workflows/'),
    linkText: 'Workflows',
  },
  {
    title: 'Peu de possibilités de personnalisation',
    body: 'Google Forms permet de changer les couleurs, les polices et l’image d’en-tête. Formester ajoute des thèmes prêts à l’emploi, votre logo, des mises en page et le contrôle des espacements, des bordures et des boutons. Business ajoute le CSS personnalisé et votre propre domaine.',
    link: lp('/features/branding-kit/'),
    linkText: 'Kit de marque',
  },
]

const pickTitle = [
  { text: 'Google Forms ou ', highlight: false },
  { text: 'Formester ?', highlight: true },
]
const pickCards = [
  {
    title: 'Google Forms reste le bon choix quand',
    points: [
      'Vos formulaires sont internes et tout le monde se connecte déjà à Google Workspace.',
      'Vous organisez des quiz dans Google Classroom.',
      'Vous voulez les réponses dans une feuille Google Sheets, sans configuration ni compte supplémentaire.',
    ],
  },
  {
    title: 'Formester convient mieux quand',
    us: true,
    points: [
      'Des personnes extérieures à votre organisation remplissent vos formulaires, importent des fichiers ou paient.',
      'Les questions doivent changer selon les réponses précédentes.',
      'Chaque réponse doit envoyer un e-mail, lancer une validation ou créer un PDF.',
      'Vous voulez plus de contrôle sur le design que les couleurs, les polices et une image d’en-tête.',
    ],
  },
]

// Formester plan facts: constants/plan.js and formester.com/pricing (December 2026).
// Google Forms facts: Google's Docs Editors Help pages (December 2026); cells saying Google Forms has no
// built-in signature question, approval step or custom domain come from the product's question types and links.
// See Drive formester-marketing/google-forms-alternative/capability-audit.md.
const compareTitle = [
  { text: 'Formester contre ', highlight: false },
  { text: 'Google Forms', highlight: true },
]
const compareGroups = [
  {
    title: 'Là où Formester fait plus',
    rows: [
      {
        label: 'Paiements',
        us: 'Champs Stripe, PayPal et Authorize.net, Free',
        google: 'Uniquement via des modules complémentaires tiers',
      },
      { label: 'Signatures', us: 'Champ de signature, Free', google: 'Pas de question de signature' },
      {
        label: 'Validations',
        us: 'Toutes les offres. Free inclut 100 exécutions de workflow par mois',
        google: 'Pas d’étape de validation',
      },
      {
        label: 'Import de fichiers',
        us: 'Sans connexion sur les formulaires publics',
        google: 'Tout le formulaire demande une connexion Google',
      },
      {
        label: 'Logique conditionnelle',
        us: 'Afficher ou masquer des questions, Free. Les rendre obligatoires, passer des pages et modifier des totaux : Personal, 12 $/mois',
        google: 'Aller à une section selon une seule réponse',
      },
      { label: 'Calculs', us: 'Champ de calcul, Free', google: 'Non disponible' },
      {
        label: 'Design du formulaire',
        us: 'Thèmes, logo, mises en page, polices, couleurs, espacements et bordures',
        google: 'Couleurs, polices et image d’en-tête',
      },
      {
        label: 'Vérifier l’e-mail d’un répondant',
        us: 'Un code envoyé à n’importe quelle boîte de réception. Personal, 12 $/mois',
        google: 'Nécessite une connexion Google',
      },
      {
        label: 'PDF de chaque réponse',
        us: 'Automatique, avec votre mise en page. Business, 45 $/mois',
        google: 'À imprimer soi-même',
      },
      { label: 'Domaine personnalisé', us: 'Business, 45 $/mois', google: 'Liens Google uniquement' },
    ],
  },
  {
    title: 'À peu près équivalent',
    rows: [
      { label: 'Prix de départ', us: '0 $', google: '0 $ pour un usage personnel' },
      {
        label: 'Quiz',
        us: 'Notation automatique et retour immédiat, Free',
        google: 'Corrigés, points et retours',
      },
      {
        label: 'Clôture à une date ou à un nombre de réponses',
        us: 'Incluse',
        google: 'Incluse',
      },
    ],
  },
  {
    title: 'Là où Google Forms offre plus gratuitement',
    rows: [
      {
        label: 'Stockage des fichiers importés',
        us: '100 Mo au total avec Free',
        google: '1 Go par formulaire par défaut, dans votre Google Drive',
      },
      {
        label: 'Enregistrer une réponse à moitié remplie',
        us: 'Business, 45 $/mois',
        google: 'Enregistrée pendant 30 jours si l’utilisateur est connecté',
      },
      {
        label: 'Envoyer aux répondants une copie de leurs réponses par e-mail',
        us: 'Personal, 12 $/mois',
        google: 'Inclus',
      },
      { label: 'Modifier un formulaire à plusieurs', us: 'Business, 45 $/mois', google: 'Inclus' },
      {
        label: 'Google Sheets',
        us: '1 feuille connectée avec Free, illimitées avec Personal',
        google: 'Intégré',
      },
    ],
  },
]
const switchTitle = [
  { text: 'Comment quitter ', highlight: false },
  { text: 'Google Forms', highlight: true },
]
const afterTitle = [
  { text: 'Ce qui se passe ', highlight: false },
  { text: 'après l’envoi', highlight: true },
]

const fieldsTitle = [
  { text: 'Des champs que vous ne trouverez pas ', highlight: false },
  { text: 'dans Google Forms', highlight: true },
]
// Field list and limits: formester-app app/javascript/components/builder/form-initials.json.
const fieldCards = [
  {
    tag: 'Offre Free',
    title: 'Répéteur',
    body: 'Les répondants ajoutent une ligne pour chaque enfant, invité ou ancien poste : inutile de deviner combien en prévoir.',
  },
  {
    tag: 'Offre Free',
    title: 'Matrice à colonnes mixtes',
    body: 'Les grilles de Google Forms acceptent une ou plusieurs cases cochées par ligne. Ici, chaque colonne peut aussi être du texte, un nombre ou une liste déroulante.',
  },
  {
    tag: 'Offre Free',
    title: 'Identifiant unique automatique',
    body: 'Donnez à chaque réponse son propre numéro, avec le préfixe de votre choix, pour des factures, des tickets ou des candidatures.',
    link: lp('/features/auto-unique-id/'),
    linkText: 'Voir l’identifiant unique automatique',
  },
  {
    tag: 'Offre Free',
    title: 'Calcul',
    body: 'Additionnez des prix, des scores ou des quantités pendant que les répondants remplissent le formulaire.',
    link: lp('/features/calculating-fields/'),
    linkText: 'Voir les calculs',
  },
  {
    tag: 'Offre Free',
    title: 'Catalogue de produits',
    body: 'Présentez des produits avec leurs prix, leurs options et leurs quantités, et prenez la commande dans un seul formulaire.',
    link: lp('/features/product-order-form/'),
    linkText: 'Voir les bons de commande',
  },
  {
    tag: 'Offre Business',
    title: 'Prise de rendez-vous',
    body: 'Laissez les répondants choisir un créneau libre et le réserver dans le formulaire.',
    link: lp('/features/appointment-scheduler/'),
    linkText: 'Voir la prise de rendez-vous',
  },
  {
    tag: 'Offre Free',
    title: 'Classement',
    body: 'Les répondants font glisser les options dans l’ordre, pour que vous sachiez ce qui compte le plus pour eux.',
  },
  {
    tag: 'Offre Free',
    title: 'Localisation',
    body: 'Enregistrez où se trouve quelqu’un grâce au GPS de son téléphone, pour des visites de site, des inspections et des livraisons.',
  },
  {
    tag: 'Offre Free',
    title: 'Relecture des réponses',
    body: 'Montrez aux répondants toutes leurs réponses avant l’envoi, pour qu’ils corrigent d’abord leurs erreurs.',
  },
]

const testimonialsHeading = [
  { text: 'Ce que disent nos utilisateurs ', highlight: false },
  { text: 'de Formester', highlight: true },
]
// Verbatim excerpts. Trustpilot (trustpilot.com/review/formester.com) read 11 Dec 2026, G2 (g2.com/products/formester/reviews) read 13 Oct 2026.
const testimonials = [
  {
    id: 1,
    name: 'Ye Qi Lai',
    position: 'Singapore (Trustpilot review)',
    comment:
      'Formester a tout ce que je veux dans un créateur de formulaires. … Formester est assurément une alternative viable à Google Forms.',
  },
  {
    id: 2,
    name: 'Heléne Jordaan',
    position: 'Trustpilot review',
    comment: 'L’offre gratuite est la meilleure de toutes celles que j’ai comparées. L’IA est aussi très utile.',
  },
  {
    id: 3,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment:
      'La page des résultats est bien présentée, sous forme de tableau des entrées … Les options PDF et e-mail sont solides et faciles à utiliser.',
  },
  {
    id: 4,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Leur support est excellent. Ils répondent vite à toutes les questions, et aident aussi pour les questions techniques et le dépannage.',
  },
]

const faqTitle = 'Questions fréquentes'
// The visible FAQ and the FAQPage JSON-LD both read from this list, so they always match.
const faqList = [
  {
    id: 1,
    header: 'Existe-t-il une meilleure option que Google Forms ?',
    body: 'Cela dépend de l’usage. Pour des formulaires internes rapides et des quiz Google Classroom, Google Forms fonctionne bien et ne coûte rien. Si vous avez besoin de paiements, d’import de fichiers sans connexion Google, d’une logique conditionnelle avancée, ou d’une validation ou d’un PDF après chaque réponse, Formester convient mieux, et son offre Free couvre déjà les paiements et les imports de fichiers.',
  },
  {
    id: 2,
    header: 'Existe-t-il une alternative gratuite à Google Forms avec des réponses illimitées ?',
    body: 'Oui. L’offre Free de Formester inclut des formulaires et des réponses illimités, ainsi que les paiements Stripe, PayPal et Authorize.net, l’import de fichiers, la notation automatique des quiz et l’analyse des abandons. Les formulaires gratuits affichent un petit badge « Made with Formester », que vous pouvez retirer avec l’offre Personal pour 12 $/mois facturés annuellement (13 $ en facturation mensuelle).',
  },
  {
    id: 3,
    header: 'Puis-je importer mes Google Forms dans Formester ?',
    body: 'Oui, avec toutes les offres. Cliquez sur Créer, puis sur Importer un formulaire, choisissez Google Forms, connectez votre compte Google et sélectionnez les formulaires dans le sélecteur de fichiers de Google. Formester reconstruit les questions, les sections, les sauts entre sections, les images, les vidéos YouTube et la notation des quiz pour les questions à choix. Les sauts entre sections relèvent de la logique conditionnelle avancée : ils fonctionnent dès que vous passez à l’offre Personal. Vos réponses existantes restent dans Google Forms et Google Sheets.',
  },
  {
    id: 4,
    header: 'Les répondants ont-ils besoin d’un compte Google pour remplir un formulaire Formester ?',
    body: 'Non. Toute personne qui a le lien d’un formulaire public peut répondre à toutes les questions, y compris l’import de fichiers, sans se connecter. Dans Google Forms, les questions d’import de fichier, l’option « Limiter à 1 réponse » et la collecte d’e-mails vérifiés demandent toutes aux répondants de se connecter à Google. Si vous devez confirmer l’identité de la personne qui répond, la vérification de l’e-mail de Formester envoie un code dans sa boîte de réception avec l’offre Personal.',
  },
  {
    id: 5,
    header: 'Puis-je continuer à envoyer les réponses vers Google Sheets ?',
    body: 'Oui. Connectez une feuille Google Sheets et les nouvelles réponses y sont ajoutées au fur et à mesure. L’offre Free inclut une feuille connectée, et Personal et Business suppriment cette limite.',
  },
  {
    id: 6,
    header: 'Formester est-il sécurisé, et où sont stockées mes données ?',
    body: 'Formester est hébergé sur AWS, chiffre les données en transit avec TLS et les stocke aux États-Unis. Il respecte le RGPD. Toutes les offres incluent une protection contre le spam avec reCAPTCHA et Cloudflare Turnstile, et les offres payantes ajoutent un filtrage du spam par IA.',
  },
]

const ctaValue = {
  description:
    'Commencez gratuitement avec des formulaires et des réponses illimités, et emportez vos Google Forms avec vous.',
  title: [{ id: 1, text: 'Prêt à quitter Google Forms ?', highlight: false }],
  buttons: [{ id: 1, link: signUpUrl, text: 'Commencer gratuitement', type: 'Primary' }],
}

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo de Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'alternative Google Forms',
        'alternative à Google Forms',
        'alternatives à Google Forms',
        'alternative gratuite à Google Forms',
        'Google Forms RGPD',
        'limites de Google Forms',
        'mieux que Google Forms',
      ],
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@id': `${PAGE_URL}#webpage`,
        '@type': 'WebPage',
        url: PAGE_URL,
        name: META_TITLE,
        description: META_DESCRIPTION,
        inLanguage: 'fr-FR',
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${PAGE_URL}#breadcrumb` },
        dateModified: '2026-12-11',
      },
      {
        '@id': `${PAGE_URL}#breadcrumb`,
        '@type': 'BreadcrumbList',
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
          { '@type': 'ListItem', position: 2, name: 'Comparaisons', item: 'https://formester.com/vs/' },
          { '@type': 'ListItem', position: 3, name: 'Alternative à Google Forms', item: PAGE_URL },
        ],
      },
      {
        '@id': `${PAGE_URL}#faq`,
        '@type': 'FAQPage',
        mainEntity: faqList.map((faq) => ({
          '@type': 'Question',
          name: faq.header,
          acceptedAnswer: { '@type': 'Answer', text: faq.body },
        })),
      },
    ],
  },
])
</script>

<style scoped src="../assets/css/pages/google-forms-alternative.css"></style>

<style src="../assets/css/pages/google-forms-alternative.global.css"></style>
