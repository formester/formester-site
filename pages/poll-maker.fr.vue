<template>
  <div class="pm-page">
    <AiHero
      ref="hero"
      type="Form"
      buttonText="Créer mon vote"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Plus de ${TEAM_COUNT} équipes nous font confiance dans le monde`"
      showTrustBadges
      class="page-component-item"
    />

    <section id="ready-polls" class="pm-ready page-component-item">
      <div class="pm-ready__inner">
        <SectionHeader eyebrow="Votes prêts à l’emploi" :title="readyTitle" :description="readyDescription" />
        <ul class="pm-ready__list">
          <li v-for="poll in readyPolls" :key="poll.question" class="pm-ready__item">
            <span class="pm-ready__use">{{ poll.use }}</span>
            <h3 class="pm-ready__question">{{ poll.question }}</h3>
            <p class="pm-ready__answers">{{ poll.answers.join(' · ') }}</p>
            <FButton
              variant="secondary"
              size="sm"
              :aria-label="`Utiliser ce vote : ${poll.question}`"
              @click="hero.fillPrompt(readyPrompt(poll))"
            >
              Utiliser ce vote
            </FButton>
          </li>
        </ul>
      </div>
    </section>

    <StickyStepsSection
      id="how-it-works"
      badge="Comment ça marche"
      heading="Comment créer un vote en ligne"
      description="Décrivez votre vote dans la zone ci-dessus, ou partez d’un formulaire vide et ajoutez la question vous-même. Dans les deux cas, vous pouvez modifier chaque mot avant le premier vote."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <CardGrid
      id="poll-types"
      eyebrow="Types de votes"
      description="Créez un vote rapide entre amis, ou une question à envoyer à tous vos clients."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="typesTitle"
      :cards="typeCards"
      class="page-component-item"
    />

    <AlternatingRows
      id="picture-polls"
      eyebrow="Votes avec images"
      :title="pictureTitle"
      :rows="pictureRows"
      class="page-component-item"
    />

    <section id="anonymous-polls" class="pm-anon page-component-item">
      <div class="pm-anon__inner">
        <SectionHeader eyebrow="Votes anonymes" :title="anonTitle" :description="anonDescription" />
        <table class="pm-anon__table">
          <thead>
            <tr>
              <th scope="col">Enregistré avec chaque vote</th>
              <th scope="col">Vote normal</th>
              <th scope="col">Vote anonyme</th>
            </tr>
          </thead>
          <tbody>
            <tr v-for="row in anonRows" :key="row.what">
              <th scope="row">{{ row.what }}</th>
              <td>{{ row.normal }}</td>
              <td>{{ row.anonymous }}</td>
            </tr>
          </tbody>
        </table>
        <p class="pm-anon__note">
          Les réponses sont toujours enregistrées telles qu’elles sont saisies. Pour un vote anonyme, ne demandez ni nom
          ni adresse e-mail.
        </p>

        <h3 class="pm-fair__title">Comment empêcher de voter deux fois</h3>
        <p class="pm-fair__text">
          Ouvrez <strong>Settings</strong>, puis <strong>Access and scheduling</strong>, et activez
          <strong>Prevent duplicate submissions</strong>. Choisissez ensuite ce qu’il faut vérifier :
        </p>
        <ul class="pm-fair__text pm-fair__list">
          <li>
            <strong>IP Address :</strong> un vote par connexion internet. Les personnes connectées au même Wi-Fi, au
            bureau ou à l’école, partagent souvent la même adresse. Seule la première peut alors voter.
          </li>
          <li>
            <strong>Une question sur l’adresse e-mail :</strong> un vote par adresse. Vous verrez qui a voté, alors
            prévenez les participants avant qu’ils répondent.
          </li>
        </ul>
        <p class="pm-fair__text">
          La vérification par IP a besoin de l’adresse que le mode anonyme masque. Les deux ne fonctionnent donc pas
          ensemble. Choisissez ce qui compte le plus pour votre vote.
        </p>
      </div>
    </section>

    <section id="share" class="pm-share page-component-item">
      <div class="pm-share__inner">
        <SectionHeader eyebrow="Partagez votre vote" :title="shareTitle" :description="shareDescription" />
        <div class="pm-share__grid">
          <ul class="pm-share__list">
            <li v-for="way in shareWays" :key="way.title" class="pm-share__item">
              <span class="pm-share__icon"><LucideIcon :name="way.icon" :size="20" /></span>
              <div>
                <h3 class="pm-share__title">{{ way.title }}</h3>
                <p class="pm-share__text">
                  {{ way.body }}
                  <NuxtLink v-if="way.link" :to="way.link">{{ way.linkText }}</NuxtLink>
                </p>
              </div>
            </li>
          </ul>
          <div class="pm-share__mock" aria-hidden="true">
            <div class="pm-share__bar"><span></span><span></span><span></span></div>
            <div class="pm-share__page">
              <i style="width: 46%"></i>
              <i style="width: 92%"></i>
              <i style="width: 84%"></i>
              <i style="width: 58%"></i>
              <div class="pm-share__poll" v-html="shareMock"></div>
            </div>
          </div>
        </div>
      </div>
    </section>

    <AlternatingRows
      id="results"
      eyebrow="Résultats du vote"
      background="var(--gray-25, #fcfcfd)"
      :title="resultsTitle"
      :rows="resultsRows"
      class="page-component-item"
    />

    <ComparisonTable
      id="google-forms"
      eyebrow="Formester ou Google Forms"
      colThem="Google Forms"
      :title="compareTitle"
      :description="compareDescription"
      :rows="compareRows"
      class="page-component-item"
    />
    <p class="pm-more">
      Vous restez sur Google ? Lisez
      <NuxtLink :to="lp('/blog/how-to-make-a-poll-on-google-forms/')"
        >comment créer un vote dans Google Forms (en anglais)</NuxtLink
      >. Pour comparer d’autres outils, consultez notre liste des
      <NuxtLink :to="lp('/blog/best-poll-maker/')">meilleurs outils de vote (en anglais)</NuxtLink>.
    </p>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      badge="Gratuit pour commencer"
      heading="Posez votre question et recevez vos premiers votes"
      description="Créez votre vote gratuitement, partagez un seul lien et consultez les votes au même endroit."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import AiHero from '@/components/features/AiHero.vue'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FButton from '@/components/UI/FButton.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import LucideIcon from '@/components/LucideIcon.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const PAGE_URL = 'https://formester.com/fr/vote-en-ligne/'
const META_TITLE = 'Vote en ligne gratuit : créez un vote en quelques minutes'
const META_DESCRIPTION =
  'Créez un vote en ligne gratuit : l’IA écrit la question et les réponses, vous partagez un lien ou un QR code. Pas de compte pour voter.'
const DATE_MODIFIED = '2026-12-24'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

const hero = useTemplateRef('hero')

const plain = (text) => [{ text, highlight: false, color: '#475467', bold: false }]

// Hero: the live AI form generator. A poll is a form with one choice question.
const heroTitle = [
  { text: 'Créez un ', highlight: false, color: '#000000', bold: false },
  { text: 'vote en ligne', highlight: true, color: '#000000', bold: false },
  { text: ' gratuit', highlight: false, color: '#000000', bold: false },
]
const heroDescription =
  'Décrivez votre vote et l’IA écrit la question et les réponses. Partagez-le avec un lien ou un QR code. On peut voter sur tous les appareils, sans compte.'
const heroPlaceholder =
  'Décrivez votre vote. Exemple : où l’équipe va-t-elle déjeuner vendredi ? Pizza, sushi, tacos ou salade.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Déjeuner d’équipe',
    text: 'Crée un vote avec une seule question pour savoir où l’équipe va déjeuner vendredi, avec quatre réponses : pizza, sushi, tacos et salade.',
  },
  {
    id: 2,
    label: 'Prochaine fonction',
    text: 'Crée un vote qui demande aux clients laquelle de cinq fonctions nous devons développer ensuite. Ils peuvent en choisir jusqu’à deux. Ajoute une question facultative sur la raison.',
  },
  {
    id: 3,
    label: 'Bilan de cours',
    text: 'Crée un vote pour la classe qui demande si les élèves ont bien compris le cours d’aujourd’hui, avec quatre réponses de pas encore à très bien, et un champ facultatif pour les questions.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Offre Free' },
  { id: 2, text: 'Sans carte bancaire' },
  { id: 3, text: 'Voter sans compte' },
]

// Ready polls: a click puts the poll in the box at the top. Nothing is generated until the visitor presses the button.
const readyTitle = plain('Partez d’un vote prêt à l’emploi')
const readyDescription =
  'Choisissez-en un et il s’affiche dans la zone en haut de la page. Modifiez la question ou les réponses, puis créez le vote.'
const readyPolls = [
  {
    use: 'Équipe',
    question: 'Que fait-on pour notre prochaine sortie d’équipe ?',
    answers: ['Bowling', 'Escape game', 'Pique-nique', 'Cours de cuisine'],
  },
  {
    use: 'Travail',
    question: 'Quels jours voulez-vous travailler au bureau ?',
    answers: ['Lundi', 'Mardi', 'Mercredi', 'Jeudi', 'Vendredi'],
    several: true,
  },
  {
    use: 'Clients',
    question: 'Comment nous avez-vous connus ?',
    answers: ['Moteur de recherche', 'Réseaux sociaux', 'Par un ami', 'Lors d’un événement'],
  },
  {
    use: 'Produit',
    question: 'Qu’est-ce qui vous empêche d’utiliser plus souvent notre application ?',
    answers: ['Le prix', 'Des fonctions manquantes', 'Trop difficile à utiliser', 'Le manque de temps'],
  },
  {
    use: 'Classe',
    question: 'Quel sujet faut-il revoir avant le contrôle ?',
    answers: ['Les fractions', 'Les décimaux', 'Les pourcentages', 'Les problèmes'],
    several: true,
  },
  {
    use: 'Événements',
    question: 'Que pensez-vous de la durée de l’événement d’aujourd’hui ?',
    answers: ['Trop court', 'Juste bien', 'Trop long'],
  },
  {
    use: 'Communauté',
    question: 'Que doit financer en premier la caisse du quartier ?',
    answers: ['Aire de jeux', 'Éclairage public', 'Jardin partagé', 'Supports à vélos'],
  },
  {
    use: 'Amis',
    question: 'Que fait-on samedi soir ?',
    answers: ['Jeux de société', 'Restaurant', 'Karaoké', 'Rester à la maison'],
  },
]
const readyPrompt = ({ question, answers, several }) =>
  `Crée un vote avec une seule question. Question : ${question} Réponses : ${answers.join(', ')}. ${
    several ? 'On peut choisir plusieurs réponses.' : 'On peut choisir une seule réponse.'
  }`

// Real screenshots from the Formester app (demo data).
const shot = (file, width, height, alt) =>
  `<img src='https://formester-strapi.s3.ap-south-1.amazonaws.com/${file}.webp' alt='${alt}' width='${width}' height='${height}' loading='lazy' class='pm-shot' />`

const howButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Créer un vote gratuit', type: 'Primary' }]
const howSteps = [
  {
    id: 1,
    title: 'Écrivez la question',
    description:
      'Posez une seule question et gardez des réponses courtes. L’IA ci-dessus rédige les deux pour vous. Dans un formulaire vide, ajoutez un champ « Single Choice » et saisissez-les.',
    rawHtml: shot(
      '90a9656ce9b8e681_poll_maker_step_1_question',
      930,
      690,
      'Une question de vote dans l’éditeur Formester sur le lieu du déjeuner de vendredi, avec les réponses pizza, sushi, tacos et salade',
    ),
  },
  {
    id: 2,
    title: 'Choisissez la façon de voter',
    description:
      'Autorisez une réponse ou plusieurs. Vous pouvez limiter le nombre de choix et mélanger l’ordre, pour que la première réponse ne reçoive pas de votes en trop.',
    rawHtml: shot(
      '19e34bd30451935f_poll_maker_step_2_options',
      790,
      625,
      'Réglages du choix multiple dans Formester, avec l’ordre aléatoire activé et une limite de 2 réponses',
    ),
  },
  {
    id: 3,
    title: 'Décidez de la fin du vote',
    description:
      'Fixez une date de clôture, ou fermez le vote après un certain nombre de voix. C’est aussi ici que vous bloquez les votes répétés.',
    rawHtml: shot(
      '0369bdebe8d8ab79_poll_maker_step_3_settings',
      650,
      720,
      'Réglages d’accès dans Formester : date d’ouverture, date de fermeture, limite d’envois et blocage des envois en double activé',
    ),
  },
  {
    id: 4,
    title: 'Publiez et partagez le vote',
    description:
      'Il vous faut un compte gratuit pour publier, afin que vos votes soient enregistrés. Ouvrez ensuite l’onglet « Share » pour copier le lien ou créer un QR code.',
    rawHtml: shot(
      '69cf7638ebceeb23_poll_maker_step_4_share',
      1040,
      735,
      'L’onglet de partage dans Formester avec le lien du vote, un bouton pour générer le QR code et les icônes des réseaux sociaux',
    ),
  },
]

// Small drawings of a poll, in the app's own field style.
const option = (label, picked, square) =>
  `<div style='display:flex;align-items:center;gap:9px;padding:8px 10px;border:1px solid ${picked ? '#6434d0' : '#eaecf0'};border-radius:8px;background:${picked ? '#f0ebfa' : '#fff'};font-size:12px;color:#101828;'><span style='flex:none;width:13px;height:13px;border-radius:${square ? '4px' : '50%'};box-sizing:border-box;border:${picked ? '4px solid #6434d0' : '1px solid #d0d5dd'};background:#fff;'></span>${label}</div>`
const pollMock = (question, answers, picked, square = false) =>
  `<div style='display:grid;gap:6px;text-align:left;'><div style='font-size:12.5px;font-weight:600;color:#101828;'>${question}</div>${answers.map((a, i) => option(a, picked.includes(i), square)).join('')}</div>`

const typesTitle = plain('Créez un vote pour chaque décision')
const typeCards = [
  {
    title: 'Choisir une réponse',
    body: 'Chacun fait un seul choix, et la réponse qui reçoit le plus de voix gagne.',
    mockHtml: pollMock('Quel jour vous convient pour le pique-nique ?', ['Samedi', 'Dimanche', 'Les deux'], [1]),
  },
  {
    title: 'Choisir plusieurs réponses',
    body: 'Autorisez plusieurs choix et fixez le maximum. C’est pratique pour les longues listes.',
    mockHtml: pollMock(
      'Choisissez jusqu’à deux fonctions',
      ['Mode sombre', 'Application mobile', 'Synchro d’agenda'],
      [0, 2],
      true,
    ),
  },
  {
    title: 'Votes en classe',
    body: 'Vérifiez si les élèves ont suivi le cours. Ils ouvrent le lien sur un téléphone ou un ordinateur et répondent sans s’inscrire.',
    mockHtml: pollMock(
      'Avez-vous bien compris le cours d’aujourd’hui ?',
      ['Pas encore', 'En grande partie', 'Très bien'],
      [1],
    ),
  },
  {
    title: 'Votes lors d’un événement',
    body: 'Placez le QR code du vote sur une diapositive ou une affiche. Les gens le scannent avec leur téléphone et votent.',
    mockHtml: pollMock('Quel sujet aborder ensuite ?', ['Tarifs', 'Recrutement', 'Marketing'], [2]),
    link: lp('/features/qr-code-generator/'),
    linkText: 'QR codes pour formulaires',
  },
  {
    title: 'Votes d’équipe',
    body: 'Prenez une décision sans réunion de plus. Envoyez le lien dans la messagerie et fermez le vote à une date précise.',
    mockHtml: pollMock('Déplacer la réunion hebdomadaire au mardi ?', ['Oui', 'Non', 'Les deux me vont'], [0]),
    link: lp('/features/form-limiter/'),
    linkText: 'Fixer une date de clôture',
  },
  {
    title: 'Votes avec une question en plus',
    body: 'Un vote montre ce que les gens ont choisi. Ajoutez en dessous une question à réponse libre pour savoir pourquoi.',
    mockHtml: `${pollMock('Reviendriez-vous ?', ['Oui', 'Non'], [0])}<div style='margin-top:8px;padding:9px 10px;border:1px solid #eaecf0;border-radius:8px;background:#fff;font-size:12px;color:#697586;text-align:left;'>Qu’avez-vous préféré ?</div>`,
    link: lp('/ai-survey-generator/'),
    linkText: 'Besoin d’un sondage complet ?',
  },
]

const pictureTitle = plain('Créez un vote avec des images')
const pictureRows = [
  {
    title: 'Faites voter sur ce que l’on voit',
    body: 'Certains choix sont difficiles à décrire avec des mots, comme deux logos ou trois modèles de gâteau. Utilisez un champ « Picture Choice » et ajoutez une image à chaque réponse.',
    bullets: [
      { text: 'Comparez des logos, des photos de produits, des tenues ou des plans de salle.' },
      { text: 'Ajoutez une courte légende sous chaque image.' },
      { text: 'Autorisez une image ou plusieurs.' },
    ],
    mediaHtml: shot(
      '43796169bcd5604c_poll_maker_picture_poll',
      1420,
      660,
      'Un vote avec images créé dans Formester qui demande lequel de trois logos de café utiliser, avec le logo à feuille de chêne sélectionné',
    ),
  },
]

// Checked in the app: anonymous mode saves N/A for the IP address, browser and referrer.
const anonTitle = plain('Organisez un vote anonyme')
const anonDescription =
  'C’est utile quand les gens risquent de se retenir si l’on peut remonter jusqu’à eux. Activez « Anonymous submission » dans les réglages « General », et Formester n’enregistre plus les informations qui désignent un votant.'
const anonRows = [
  { what: 'Adresse IP', normal: 'Oui', anonymous: 'Non' },
  { what: 'Navigateur et appareil', normal: 'Oui', anonymous: 'Non' },
  { what: 'Page de provenance', normal: 'Oui', anonymous: 'Non' },
  { what: 'Heure du vote', normal: 'Oui', anonymous: 'Oui' },
  { what: 'Leurs réponses', normal: 'Oui', anonymous: 'Oui' },
]

const shareTitle = plain('Partagez votre vote là où se trouvent déjà les gens')
const shareDescription =
  'Plus un vote est facile à trouver, plus les gens votent. Après la publication, vous pouvez utiliser une de ces options, ou toutes.'
const shareWays = [
  {
    icon: 'link',
    title: 'Envoyez le lien',
    body: 'Copiez-le depuis l’onglet « Share » et collez-le dans une discussion de groupe, un SMS ou une invitation d’agenda.',
  },
  {
    icon: 'qr-code',
    title: 'Imprimez ou affichez un QR code',
    body: 'Téléchargez-le et ajoutez-le à une affiche, un carton de table ou votre dernière diapositive.',
    link: lp('/features/qr-code-generator/'),
    linkText: 'Créer un QR code',
  },
  {
    icon: 'app-window',
    title: 'Ajoutez-le à votre site web',
    body: 'Placez le vote dans une page, ou ouvrez-le dans une fenêtre pop-up ou un panneau latéral.',
    link: lp('/features/embed-forms/'),
    linkText: 'Voir les options d’intégration',
  },
  {
    icon: 'mail',
    title: 'Mettez la question dans un e-mail',
    body: 'Collez le code dans un outil d’e-mailing comme Mailchimp. Un clic sur une réponse ouvre le vote avec cette réponse déjà choisie.',
    link: lp('/features/embed-form-in-email/'),
    linkText: 'Intégrer un formulaire dans un e-mail (en anglais)',
  },
  {
    icon: 'share-2',
    title: 'Publiez-le sur les réseaux sociaux',
    body: 'L’onglet « Share » contient des boutons pour Facebook, X et LinkedIn.',
  },
]
const shareMock = pollMock('Sur quel sujet écrire ensuite ?', ['Recettes', 'Voyages', 'Bricolage'], [1])

const resultsTitle = plain('Consultez les résultats et choisissez qui d’autre peut les voir')
const resultsRows = [
  {
    title: 'Un graphique pour chaque question à choix',
    body: 'Ouvrez l’onglet « Summary » dans les résultats de votre vote. Le graphique montre le nombre de voix et la part de chaque réponse.',
    bullets: [
      { text: 'Filtrez le résumé pour regarder un seul groupe de votes.' },
      { text: 'Téléchargez un graphique en image, ou tout le résumé en PDF.' },
    ],
    mediaHtml: shot(
      '119815a9a9dd23c8_poll_maker_results_owner',
      1660,
      890,
      'Résultats d’un vote dans Formester : sushi 36 %, tacos 31 %, pizza 23 % et salade 10 % sur 39 votes',
    ),
  },
  {
    title: 'Les votants peuvent aussi voir les résultats',
    body: 'Cette option est désactivée au départ. Activez « Show Results Button » sur la page de remerciement, et les gens pourront ouvrir les résultats après avoir voté.',
    bullets: [
      { text: 'Le bouton apparaît dès que 5 personnes ont voté. Vous pouvez changer ce nombre.' },
      { text: 'Laissez-le désactivé si les premiers résultats risquent d’influencer les votes suivants.' },
    ],
    mediaHtml: shot(
      'b1ee57be6893a6e7_poll_maker_results_voter',
      1360,
      1020,
      'La page de résultats que voit un votant dans Formester, avec sa propre réponse, tacos, signalée par une barre plus foncée',
    ),
  },
]

const compareTitle = plain('Formester et Google Forms pour les votes')
const compareDescription =
  'Google Forms convient bien quand tous les votants ont déjà un compte Google. La plus grande différence est la façon dont chaque outil empêche les votes répétés.'
const compareRows = [
  {
    feature: 'Limiter les votes répétés',
    us: 'Par adresse IP ou par e-mail, sans connexion',
    them: 'Une réponse par personne, et les votants doivent se connecter à Google',
  },
  {
    feature: 'Images comme réponses',
    us: 'Champ « Picture Choice »',
    them: 'Une image sur chaque option',
  },
  {
    feature: 'Montrer les résultats aux votants',
    us: 'Un bouton après le vote, dès que suffisamment de personnes ont voté',
    them: 'Un lien vers le résumé après le vote',
  },
  {
    feature: 'Apparence',
    us: 'Vos propres couleurs, polices et logo',
    them: 'Image d’en-tête, couleur du thème et polices',
  },
]

const testimonialsHeading = plain('Ce que l’on dit de Formester')
const testimonials = [
  {
    id: 1,
    name: 'Jilson',
    position: 'Organiser',
    comment:
      'Formester est très facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour nos appels à communications, l’inscription de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
  },
  {
    id: 2,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    comment:
      'Je cherchais depuis longtemps un produit pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé de nombreux logiciels différents et beaucoup étaient difficiles à utiliser et longs à prendre en main. Mais Formester était super facile à configurer, et l’utilisation est fluide ! Je le recommande vivement !',
  },
  {
    id: 3,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    comment: 'J’apprécie vraiment Formester. C’est clair et direct, et ça fait très bien ce que c’est censé faire.',
  },
]

const faqTitle = plain('Questions sur le vote en ligne')
const faqList = [
  {
    id: 1,
    header: 'Le vote en ligne avec Formester est-il gratuit ?',
    body: 'Oui. L’offre Free de Formester comprend des votes illimités, des réponses illimitées et tous les types de questions. Les votes gratuits affichent un petit badge « Made with Formester », que vous pouvez retirer avec une offre payante.',
  },
  {
    id: 2,
    header: 'Puis-je créer un vote sur Formester sans m’inscrire ?',
    body: 'Vous pouvez créer un vote sur la page de vote de Formester et en voir l’aperçu sans compte. Pour le publier et recevoir des votes, il vous faut un compte gratuit. Aucune carte bancaire n’est demandée.',
  },
  {
    id: 3,
    header: 'Faut-il un compte Formester pour voter ?',
    body: 'Non. Toute personne qui a le lien ou le QR code peut participer à un vote Formester depuis un téléphone ou un ordinateur, sans se connecter ni installer d’application.',
  },
  {
    id: 4,
    header: 'Puis-je organiser un vote indicatif ?',
    body: 'Oui. Un vote indicatif, ou straw poll en anglais, est un vote rapide et informel qui montre ce que pense un groupe avant la vraie décision. Posez une question, ajoutez quelques réponses et partagez le lien.',
  },
  {
    id: 5,
    header: 'Puis-je utiliser Formester pour faire voter le public pendant une présentation ?',
    body: 'Oui, Formester convient bien si vous voulez que les gens votent avec un lien ou un QR code, puis regarder les résultats ensuite. Si vous voulez que les résultats s’affichent sur vos diapositives pendant le vote, utilisez un outil de présentation comme Slido ou Mentimeter.',
  },
  {
    id: 6,
    header: 'Puis-je utiliser Formester pour une élection officielle ?',
    body: 'Formester sert d’outil de vote en ligne pour les décisions informelles, comme un vote d’équipe ou la consultation d’un club. Il ne vérifie pas l’identité de chaque votant. Pour un vote légal ou officiel, utilisez un service spécialisé dans les élections.',
  },
  {
    id: 7,
    header: 'Comment l’IA crée-t-elle un vote ?',
    body: 'Vous décrivez le vote en une phrase, et l’IA crée un formulaire avec votre question et vos réponses. Vous pouvez modifier le texte, ajouter ou retirer des réponses et choisir vos couleurs avant de le partager.',
  },
]

const ctaButtons = [{ id: 1, link: SIGN_UP_URL, text: 'Créer un vote gratuit', type: 'Primary', showArrow: true }]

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
    { property: 'og:image', content: META_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: META_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester Poll Maker',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
      { '@type': 'ListItem', position: 2, name: 'Vote en ligne', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped src="../assets/css/pages/poll-maker.css"></style>
