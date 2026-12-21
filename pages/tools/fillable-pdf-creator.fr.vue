<template>
  <div class="fpc">
    <!-- Hero: the tool is the hero -->
    <section class="fpc-hero page-component-item">
      <div class="fpc-hero__glow" aria-hidden="true"></div>
      <div class="fpc-hero__inner">
        <SectionHeader
          tag="h1"
          size="xl"
          eyebrow="Outil gratuit · fonctionne dans votre navigateur"
          :title="[
            { text: 'Créateur de PDF remplissable :' },
            { text: 'rendez un PDF remplissable, gratuitement', highlight: true },
          ]"
          description="Ajoutez des champs de texte, des cases à cocher, des listes déroulantes et des zones de signature à n’importe quel PDF, ou créez un formulaire à partir d’une page vierge. Sans inscription, sans filigrane. Votre fichier ne quitte jamais cet onglet."
          spacing="none"
        />

        <div class="fpc-hero__tool">
          <ClientOnly>
            <FillablePdfEditor @started="toolStarted = true" @closed="toolStarted = false" />
            <template #fallback>
              <div class="fpc-skeleton" aria-hidden="true">
                <div class="fpc-skeleton__drop"></div>
                <div class="fpc-skeleton__card"></div>
              </div>
            </template>
          </ClientOnly>
        </div>

        <div class="fpc-strip">
          <span class="fpc-strip__text"
            >Vous voulez que l’on remplisse ce document en ligne et recevoir toutes les réponses au même endroit ?
            Envoyez un lien plutôt qu’un fichier.</span
          >
          <FButton variant="primary" size="sm" :href="stripHref" @click="stripClick"
            >Le transformer en formulaire en ligne</FButton
          >
        </div>

        <ul class="fpc-trust">
          <li>
            <Lock :size="20" /><span><strong>Confidentiel.</strong> Rien n’est envoyé en ligne.</span>
          </li>
          <li>
            <CircleCheck :size="20" /><span><strong>Sans inscription.</strong> Téléchargement immédiat.</span>
          </li>
          <li>
            <Infinity :size="20" /><span><strong>Sans filigrane.</strong> Sans limite horaire.</span>
          </li>
          <li>
            <FileCheck :size="20" /><span
              ><strong>De vrais champs.</strong> Fonctionne dans tous les lecteurs PDF.</span
            >
          </li>
        </ul>
        <button type="button" class="fpc-bookmark" @click="bookmark">
          <Bookmark :size="16" />
          <span>{{ bookmarkMsg || 'Ajoutez cet outil à vos favoris pour la prochaine fois' }}</span>
        </button>
      </div>
    </section>

    <!-- How it works -->
    <CardGrid
      class="page-component-item"
      eyebrow="Comment rendre un PDF remplissable"
      :title="[{ text: 'Trois étapes, environ deux minutes.' }]"
      description="Sans Acrobat, sans compte, sans rien installer."
      :columns="3"
      :cards="howCards"
    />

    <!-- Field types -->
    <section class="fpc-fields page-component-item">
      <div class="fpc-fields__inner">
        <SectionHeader
          eyebrow="Tous les types de champs d’un formulaire PDF"
          :title="[{ text: 'De vrais champs AcroForm, pas des dessins' }]"
          description="Chaque champ est écrit comme un vrai widget interactif, il fonctionne donc dans Acrobat, Aperçu sur macOS, Chrome, Firefox et sur téléphone."
        />
        <div class="fpc-fields__grid">
          <article v-for="f in fieldTypes" :key="f.name" class="fpc-field">
            <span class="fpc-field__icon" :style="{ background: f.bg, color: f.fg }"
              ><component :is="f.icon" :size="18"
            /></span>
            <h3>{{ f.name }}</h3>
            <p>{{ f.body }}</p>
          </article>
        </div>
      </div>
    </section>

    <!-- Bridge to the product -->
    <section class="fpc-bridge page-component-item">
      <div class="fpc-bridge__inner">
        <div class="fpc-bridge__copy">
          <SectionHeader
            align="left"
            eyebrow="Après le PDF"
            :title="[{ text: 'Votre PDF est remplissable ? Arrêtez de collecter des PDF par e-mail.' }]"
            description="Envoyez un lien Formester plutôt qu’un fichier. Chacun le remplit sur n’importe quel appareil, toutes les réponses arrivent au même endroit, et votre PDF peut être rempli automatiquement pour chaque réponse."
            spacing="none"
          />
          <ul class="fpc-bridge__list">
            <li><CircleCheck :size="18" /> Formulaires et réponses illimités avec l’offre gratuite</li>
            <li><CircleCheck :size="18" /> Notifications, rappels et un tableau des envois</li>
            <li>
              <CircleCheck :size="18" /> Copies de votre PDF remplies automatiquement avec l’offre Business,
              {{ businessMonthly.price }}/mois
            </li>
          </ul>
          <div class="d-flex gap-3 flex-wrap">
            <FButton variant="primary" size="lg" :href="signupHref">Essayer gratuitement</FButton>
            <FButton variant="violet-outline" size="lg" :href="lp('/features/document-generation/')"
              >Voir comment les réponses remplissent automatiquement des PDF (en anglais)</FButton
            >
          </div>
        </div>
        <div class="fpc-bridge__visual" aria-hidden="true">
          <div class="fpc-bridge__paper">
            <div class="fpc-bridge__paper-line" style="width: 60%"></div>
            <div class="fpc-bridge__paper-line" style="width: 90%"></div>
            <div class="fpc-bridge__paper-field"></div>
            <div class="fpc-bridge__paper-line" style="width: 40%"></div>
            <div class="fpc-bridge__paper-field"></div>
          </div>
          <div class="fpc-bridge__arrow"><ArrowRight :size="20" /></div>
          <div class="fpc-bridge__phone">
            <div class="fpc-bridge__phone-bar"></div>
            <div class="fpc-bridge__phone-field"></div>
            <div class="fpc-bridge__phone-field"></div>
            <div class="fpc-bridge__phone-btn"></div>
          </div>
        </div>
      </div>
    </section>

    <!-- Compare -->
    <section class="fpc-compare page-component-item">
      <div class="fpc-compare__inner">
        <SectionHeader eyebrow="Comparatif" :title="[{ text: 'Créateurs de PDF remplissable, côte à côte' }]" />
        <div class="fpc-compare__wrap">
          <table class="fpc-compare__table">
            <thead>
              <tr>
                <th></th>
                <th class="is-us">Formester</th>
                <th>Adobe Acrobat</th>
                <th>Sejda</th>
                <th>PDF24</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>Prix</td>
                <td class="is-us">Gratuit</td>
                <td>À partir de 12,99 $/mois</td>
                <td>Offre gratuite</td>
                <td>Gratuit</td>
              </tr>
              <tr>
                <td>Compte requis</td>
                <td class="is-us">Non</td>
                <td>Oui</td>
                <td>Non</td>
                <td>Non</td>
              </tr>
              <tr>
                <td>Le fichier reste sur votre appareil</td>
                <td class="is-us">Oui</td>
                <td>Application de bureau uniquement</td>
                <td>Envoyé en ligne</td>
                <td>Envoyé en ligne</td>
              </tr>
              <tr>
                <td>Limites d’usage</td>
                <td class="is-us">Aucune</td>
                <td>Aucune</td>
                <td>3 tâches par heure</td>
                <td>Aucune</td>
              </tr>
              <tr>
                <td>Filigrane</td>
                <td class="is-us">Aucun</td>
                <td>Aucun</td>
                <td>Aucun</td>
                <td>Aucun</td>
              </tr>
              <tr>
                <td>Collecte des réponses en ligne</td>
                <td class="is-us">Oui, gratuit</td>
                <td>Adobe Sign, payant</td>
                <td>Non</td>
                <td>Non</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="fpc-compare__note">
          Informations sur les concurrents telles que publiées sur leurs sites en septembre 2026. Dites-nous si quelque
          chose a changé.
        </p>
      </div>
    </section>

    <FaqSection
      class="page-component-item"
      :title="[{ text: 'Questions sur les PDF remplissables' }]"
      :faq-list="faqs"
      :description-fallback="false"
    />

    <section class="fpc-related page-component-item">
      <div class="fpc-related__inner">
        <SectionHeader eyebrow="À lire aussi" :title="[{ text: 'Guides sur les formulaires PDF' }]" spacing="none" />
        <ul class="fpc-related__list">
          <li v-for="g in guides" :key="g.href">
            <NuxtLink :to="lp(g.href)">{{ g.title }}</NuxtLink>
          </li>
        </ul>
      </div>
    </section>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import {
  Lock,
  CircleCheck,
  Infinity,
  FileCheck,
  ArrowRight,
  RectangleHorizontal,
  AlignLeft,
  SquareCheck,
  CircleDot,
  ChevronDown,
  Calendar,
  PenLine,
  Bookmark,
} from '@lucide/vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import FillablePdfEditor from '@/components/tools/pdf/FillablePdfEditor.vue'
import { useToolAnalytics } from '@/composables/useToolAnalytics'
import { businessMonthly } from '@/constants/plan.fr'

const config = useRuntimeConfig()
const lp = useLocalePath()
const toolStarted = ref(false)
const bookmarkMsg = ref('')
/** Browsers cannot add bookmarks from a page; show the shortcut for this OS instead. */
function bookmark() {
  const mac = /Mac|iPhone|iPad/.test(navigator.platform || navigator.userAgent)
  bookmarkMsg.value = `Appuyez sur ${mac ? '⌘' : 'Ctrl'} + D pour ajouter cette page à vos favoris`
  setTimeout(() => (bookmarkMsg.value = ''), 4000)
}
const stripHref = computed(
  () => `${config.public.appUrl}/users/sign_up?locale=fr&utm_source=pdf-tool&utm_medium=tool-strip`,
)
const { track } = useToolAnalytics()
function stripClick() {
  track('pdf_tool_bridge_click', { target: 'tool-strip' })
}
const signupHref = computed(
  () => `${config.public.appUrl}/users/sign_up?locale=fr&utm_source=pdf-tool&utm_medium=bridge-section`,
)

const howCards = [
  {
    tag: 'Étape 1',
    title: 'Ouvrez votre PDF',
    body: 'Déposez-le dans l’outil. Les pages s’affichent comme un canevas. S’il contient déjà des champs, ils apparaissent prêts à être modifiés. Vous pouvez aussi partir d’une page vierge au format Letter ou A4.',
  },
  {
    tag: 'Étape 2',
    title: 'Placez les champs',
    body: 'Faites glisser sur la page des zones de texte, des cases à cocher, des groupes de boutons radio, des listes déroulantes, des dates et des zones de signature. Nommez-les, rendez-les obligatoires, définissez des valeurs par défaut.',
  },
  {
    tag: 'Étape 3',
    title: 'Testez, puis téléchargez',
    body: 'Passez en mode Test de remplissage et saisissez vous-même des réponses dans le formulaire. Téléchargez ensuite un PDF remplissable, ou une copie aplatie pour l’impression.',
  },
]

const fieldTypes = [
  {
    name: 'Texte',
    body: 'Réponses sur une ligne : noms, e-mails, montants. Définissez une longueur maximale et l’alignement.',
    icon: RectangleHorizontal,
    bg: '#f0ebfa',
    fg: '#6434d0',
  },
  {
    name: 'Paragraphe',
    body: 'Texte sur plusieurs lignes qui revient à la ligne dans la zone, pour les notes et les descriptions.',
    icon: AlignLeft,
    bg: '#f0ebfa',
    fg: '#6434d0',
  },
  {
    name: 'Case à cocher',
    body: 'Oui ou non, et choix multiples. Peut être cochée par défaut.',
    icon: SquareCheck,
    bg: '#e6faef',
    fg: '#027a48',
  },
  {
    name: 'Groupe de boutons radio',
    body: 'Un seul choix parmi plusieurs. Les boutons radio qui portent le même nom forment un seul groupe.',
    icon: CircleDot,
    bg: '#fef3e2',
    fg: '#dc6803',
  },
  {
    name: 'Liste déroulante',
    body: 'Une liste d’options. Vous pouvez aussi autoriser la saisie de valeurs personnalisées.',
    icon: ChevronDown,
    bg: '#e8f1fd',
    fg: '#175cd3',
  },
  {
    name: 'Date',
    body: 'Un champ de texte en peigne, avec un caractère par case et une indication de format.',
    icon: Calendar,
    bg: '#e4f7f5',
    fg: '#0e9384',
  },
  {
    name: 'Signature',
    body: 'Un vrai champ de signature. Acrobat affiche « Signer ici » ; les autres lecteurs affichent la zone.',
    icon: PenLine,
    bg: '#fdf2fa',
    fg: '#c11574',
  },
]

const faqs = [
  {
    id: 'what',
    question: 'Qu’est-ce qu’un PDF remplissable ?',
    answer:
      'Un PDF doté de champs de formulaire interactifs (appelés champs AcroForm) dans lesquels on peut écrire, cocher et choisir dans un lecteur PDF, puis enregistrer ou imprimer. Un PDF ordinaire est l’image figée d’une page ; un PDF remplissable ajoute des champs actifs par-dessus.',
  },
  {
    id: 'how',
    question: 'Comment rendre un PDF existant remplissable ?',
    answer:
      'Déposez le PDF dans l’outil ci-dessus. Chaque page s’affiche comme un canevas. Faites glisser les champs depuis la gauche vers les endroits à remplir, nommez-les, puis téléchargez. Le contenu d’origine n’est pas modifié ; les champs se placent par-dessus sous forme de vrais widgets.',
  },
  {
    id: 'acrobat',
    question: 'Peut-on créer un PDF remplissable sans Adobe Acrobat ?',
    answer:
      'Oui. Cet outil écrit des champs AcroForm standard directement dans votre navigateur. Le résultat s’ouvre et se remplit dans Acrobat Reader, Aperçu sur macOS, Chrome, Firefox, Edge, ainsi que sur iOS et Android.',
  },
  {
    id: 'free',
    question: 'Est-ce vraiment gratuit ? Où est le piège ?',
    answer:
      'Le créateur est gratuit, sans compte, sans filigrane et sans limite d’usage. Formester gagne de l’argent avec son créateur de formulaires : si vous préférez collecter des réponses en ligne plutôt que d’échanger des PDF par e-mail, vous pouvez transformer votre document en formulaire Formester. C’est facultatif.',
  },
  {
    id: 'privacy',
    question: 'Mon PDF est-il envoyé sur un serveur ?',
    answer:
      'Non. La lecture du PDF, le placement des champs et l’écriture du nouveau fichier se font dans votre navigateur. Votre document est enregistré localement dans ce navigateur pour que vous puissiez y revenir ; rien n’est envoyé à Formester, sauf si vous choisissez de créer un lien de remplissage.',
  },
  {
    id: 'existing',
    question: 'Mon PDF contient déjà des champs. Seront-ils conservés ?',
    answer:
      'Oui. Les champs de texte, cases à cocher, groupes de boutons radio, listes déroulantes et champs de signature existants sont importés, pour que vous puissiez les déplacer, les renommer ou les supprimer en même temps que les nouveaux.',
  },
  {
    id: 'sign',
    question: 'Peut-on signer le PDF ?',
    answer:
      'Vous pouvez ajouter un champ de signature. Acrobat et Acrobat Reader le reconnaissent et proposent de signer ; la plupart des autres lecteurs affichent la zone pour une signature dessinée ou saisie. Pour des signatures électroniques juridiquement valables, avec une piste d’audit, collectez plutôt le formulaire avec Formester.',
  },
  {
    id: 'flatten',
    question: 'Qu’est-ce qu’une copie aplatie ?',
    answer:
      'Une version où les champs sont convertis en contenu de page statique. C’est utile pour obtenir une version imprimable ou archivable, qui ne peut plus être modifiée.',
  },
  {
    id: 'limits',
    question: 'Quelles sont les limites ?',
    answer:
      'Jusqu’à 10 Mo et 50 pages par PDF, car tout s’exécute sur votre propre ordinateur. Le nombre de PDF que vous créez n’est pas limité.',
  },
  {
    id: 'word',
    question: 'Peut-on créer un PDF remplissable à partir d’un document Word ?',
    answer:
      'Exportez le document Word en PDF (Fichier → Enregistrer sous → PDF), puis déposez ce PDF ici et ajoutez les champs. Cela prend environ une minute.',
  },
]

const guides = [
  {
    href: '/blog/how-to-add-fillable-fields-in-pdf/',
    title: 'Comment ajouter des champs remplissables dans un PDF (en anglais)',
  },
  { href: '/blog/how-to-make-canva-pdf-fillable/', title: 'Comment rendre un PDF Canva remplissable (en anglais)' },
  { href: '/blog/best-pdf-form-creator/', title: 'Les 9 meilleurs créateurs de formulaires PDF comparés (en anglais)' },
  {
    href: '/blog/how-to-fill-out-pdf-forms-an-easy-step-by-step-guide/',
    title: 'Comment remplir un formulaire PDF (en anglais)',
  },
  { href: '/features/document-generation/', title: 'Générer des PDF à partir des envois d’un formulaire (en anglais)' },
]

const pageUrl = 'https://formester.com/fr/pdf-remplissable/'
const title = 'Créer un PDF remplissable gratuit en ligne | Formester'
const description =
  'Créer un PDF remplissable gratuit : ajoutez champs, cases à cocher et signatures à un PDF ou à une page vide. Sans inscription ni filigrane, dans le navigateur.'

useLocalizedHead()

useHead({
  title,
  meta: [
    { hid: 'description', name: 'description', content: description },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: pageUrl },
    { hid: 'og:title', property: 'og:title', content: title },
    { hid: 'og:description', property: 'og:description', content: description },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Créateur de PDF remplissable gratuit Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: title },
    { hid: 'twitter:description', name: 'twitter:description', content: description },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
  link: [{ hid: 'canonical', rel: 'canonical', href: pageUrl }],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Organization',
        '@id': 'https://formester.com/#organization',
        name: 'Formester',
        url: 'https://formester.com/',
        logo: 'https://formester.com/formester-logo-meta-image.png',
      },
      {
        '@type': 'WebPage',
        '@id': `${pageUrl}#webpage`,
        url: pageUrl,
        name: title,
        description,
        isPartOf: { '@id': 'https://formester.com/#website' },
        breadcrumb: { '@id': `${pageUrl}#breadcrumb` },
      },
      {
        '@type': 'BreadcrumbList',
        '@id': `${pageUrl}#breadcrumb`,
        itemListElement: [
          { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
          { '@type': 'ListItem', position: 2, name: 'Outils gratuits', item: 'https://formester.com/tools/' },
          { '@type': 'ListItem', position: 3, name: 'PDF remplissable', item: pageUrl },
        ],
      },
      {
        '@type': 'SoftwareApplication',
        '@id': `${pageUrl}#software`,
        name: 'Créateur de PDF remplissable Formester',
        applicationCategory: 'BusinessApplication',
        operatingSystem: 'Web',
        url: pageUrl,
        description,
        offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
        publisher: { '@id': 'https://formester.com/#organization' },
      },
      {
        '@type': 'HowTo',
        name: 'Comment rendre un PDF remplissable',
        totalTime: 'PT2M',
        step: howCards.map((c, i) => ({ '@type': 'HowToStep', position: i + 1, name: c.title, text: c.body })),
      },
      {
        '@type': 'FAQPage',
        mainEntity: faqs.map((f) => ({
          '@type': 'Question',
          name: f.question,
          acceptedAnswer: { '@type': 'Answer', text: f.answer },
        })),
      },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/fillable-pdf-creator.css"></style>
