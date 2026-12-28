<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      :trustText="PLAN_LINE"
      :mockupHtml="heroMockupHtml"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      class="page-component-item"
    />

    <TrustSeals label="Adopté par des organisations de premier plan" showTrustBadges class="page-component-item" />

    <section id="why-conditional-logic" class="cl-intro page-component-item">
      <SectionHeader eyebrow="Pourquoi l’utiliser" :title="introTitle" :description="introBody" spacing="none" />
      <p class="cl-more">
        Les règles, c’est nouveau pour vous ? Lisez
        <a :href="lp('/blog/what-is-conditional-logic-how-to-use-it/')"
          >ce qu’est la logique conditionnelle, avec des exemples (en anglais)</a
        >. Vous choisissez un outil ?
        <a :href="lp('/blog/best-form-builders-with-conditional-logic/')"
          >Comparez les créateurs de formulaire avec logique conditionnelle (en anglais)</a
        >
        selon la profondeur des règles, le prix et les offres gratuites.
      </p>
    </section>

    <StickyStepsSection
      id="how-to-add-conditional-logic"
      badge="Guide"
      heading="Comment ajouter de la logique conditionnelle à un formulaire"
      description="Chaque règle a deux parties : SI une condition est remplie, ALORS une action se déclenche. Vous construisez les deux à partir de listes déroulantes dans l’éditeur de formulaire."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows eyebrow="En action" :title="rowsTitle" :rows="rows" class="page-component-item" />

    <CardGrid
      id="actions"
      eyebrow="Actions"
      :description="actionsDescription"
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="actionsTitle"
      :cards="actionCards"
      class="page-component-item"
    />

    <section id="conditions" class="cl-conditions page-component-item">
      <SectionHeader
        eyebrow="Conditions et opérateurs"
        :title="conditionsTitle"
        description="Ce que vous pouvez vérifier dépend du type de question. Les règles ciblent le champ lui-même, pas son libellé : renommer une question ne les casse donc jamais."
      />
      <div class="cl-conditions__grid">
        <dl class="cl-ops">
          <div v-for="op in operators" :key="op.type" class="cl-ops__row">
            <dt>{{ op.type }}</dt>
            <dd>{{ op.ops }}</dd>
          </div>
        </dl>
        <div class="cl-combine">
          <h3>Combiner et comparer</h3>
          <ul>
            <li>
              À partir de l’offre {{ PLAN_NAME }}, une règle peut avoir plusieurs conditions.
              <strong>ET</strong> signifie que toutes doivent être remplies. <strong>OU</strong> signifie qu’une seule
              suffit.
            </li>
            <li>
              Utilisez <strong>Ajouter un groupe</strong> pour les mélanger, par exemple l’offre est Business ET (le
              pays est l’Allemagne OU le pays est la France).
            </li>
            <li>
              Tapez <strong>@</strong> pour comparer une réponse à un autre champ ou à une variable plutôt qu’à une
              valeur fixe.
            </li>
            <li>
              Les valeurs transmises dans le lien du formulaire peuvent aussi piloter des règles, grâce aux
              <a :href="lp('/features/pre-fill-fields/')">champs préremplis (en anglais)</a>.
            </li>
          </ul>
          <a :href="HELP_GROUPS_URL" class="cl-combine__link">Lire le guide des règles groupées (en anglais)</a>
        </div>
      </div>
    </section>

    <section id="ai" class="cl-ai page-component-item">
      <div class="cl-ai__card">
        <span class="cl-ai__eyebrow">Créer avec l’IA</span>
        <h2 class="cl-ai__title">Écrivez vos règles avec des mots simples</h2>
        <p>
          Un long formulaire avec beaucoup de règles ? Cliquez sur <strong>Créer avec l’IA</strong> dans le panneau des
          règles et décrivez ce qui doit se passer, par exemple afficher les champs de l’entreprise quand quelqu’un
          choisit Business. Chaque règle revient sous forme de suggestion que vous acceptez ou refusez, et les règles
          qui se contredisent sont signalées. Les règles écrites par l’IA sont disponibles à partir de l’offre
          {{ PLAN_NAME }}.
        </p>
        <a :href="lp('/build-conditional-logic-forms-with-ai/')" class="cl-ai__link">
          Voir comment l’IA écrit la logique conditionnelle à partir d’un prompt (en anglais)
          <span aria-hidden="true">&rarr;</span>
        </a>
      </div>
    </section>

    <CardGrid
      id="templates"
      eyebrow="Modèles"
      :description="templatesDescription"
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <div id="compare" class="cl-compare page-component-item">
      <ComparisonTable
        eyebrow="Comparatif"
        description="Google Forms et Microsoft Forms savent créer des embranchements, mais seulement d’une réponse vers la section ou la question suivante."
        colUs="Formester"
        colThem="Google Forms"
        colThem2="Microsoft Forms"
        :title="compareTitle"
        :rows="compareRows"
      />
      <p class="cl-compare-more">
        Vous restez sur Google Forms ? Voici comment
        <a :href="lp('/blog/how-to-add-conditional-questions-in-google-forms/')"
          >ajouter des questions conditionnelles dans Google Forms (en anglais)</a
        >. Prêt à changer ? Formester importe un formulaire Google avec ses sauts de section, voir l’
        <a :href="lp('/google-forms-alternative/')">alternative à Google Forms</a>. Vous venez de Typeform ou de
        Jotform ? Comparez Formester comme <a :href="lp('/typeform-alternative/')">alternative à Typeform</a> ou comme
        <a :href="lp('/jotform-alternative/')">alternative à Jotform</a>.
      </p>
    </div>

    <TestimonialsV2
      version="feature"
      note="Les témoignages ont été traduits de l’anglais."
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <CtaDark
      :badge="PLAN_LINE"
      heading="Créez un formulaire qui s’adapte à chacun"
      description="Ajoutez une règle, choisissez ce qui se passe, testez chaque parcours et publiez."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const PAGE_URL = 'https://formester.com/fr/formulaire-logique-conditionnelle/'
const HELP_URL = 'https://help.formester.com/en/article/conditional-logic-m1mges/'
const HELP_GROUPS_URL = 'https://help.formester.com/en/article/grouped-rules-1028wc4/'
const META_TITLE = 'Formulaire à logique conditionnelle sans code | Formester'
const META_DESCRIPTION =
  'Formulaire à logique conditionnelle gratuit, sans code : affichez ou masquez des questions selon chaque réponse. Règles ET/OU et calculs dès l’offre Personal.'

// Plan split for form logic. Every plan runs basic rules: one condition that shows or hides questions.
// Everything else is advanced and starts on PLAN_NAME. Source: formester-app app/services/basic_rules.rb.
const PLAN_NAME = 'Personal'
const PLAN_PRICE = '12'
const PLAN_LINE = `La logique de base est gratuite. La logique avancée, dès ${PLAN_PRICE} $ par mois avec facturation annuelle`
const FREE_LOGIC = 'Affichez ou masquez des questions avec des règles à une condition, autant que vous voulez.'
const ADVANCED_LOGIC =
  'Combinez des conditions avec ET, OU et des groupes, sautez des pages, rendez des questions obligatoires, calculez des totaux et affichez des fins différentes.'
const PLAN_FAQ_ANSWER = `Formester propose la logique conditionnelle avec toutes les offres. Avec l’offre Free, vous affichez ou masquez des questions selon une réponse, sans limite de règles, de formulaires ni de réponses. Chaque règle vérifie une condition. L’offre ${PLAN_NAME}, à partir de ${PLAN_PRICE} $ par mois avec facturation annuelle, ajoute la logique avancée : conditions ET/OU et groupes, saut de pages, questions obligatoires, calculs et pages de remerciement différentes.`

// Hero. Mockup kept from the previous version of the page.
const heroMockupHtml =
  "\u003Cstyle>.cl-opt{display:inline-flex;align-items:center;gap:6px;font-size:12px;font-weight:600;border-radius:999px;padding:5px 11px;border:1px solid #eaecf0;color:#697586;}.cl-opt .cl-dot{width:10px;height:10px;border-radius:50%;border:2px solid #d0d5dd;flex-shrink:0;}.cl-yes{border-color:#6434d0;background:#f0ebfa;color:#101828;animation:clYes 5s infinite;}.cl-yes .cl-dot{border-color:#6434d0;border-width:3px;animation:clDotYes 5s infinite;}.cl-no{animation:clNo 5s infinite;}.cl-no .cl-dot{animation:clDotNo 5s infinite;}.cl-field{display:grid;grid-template-rows:1fr;opacity:1;animation:clField 5s ease-in-out infinite;}.cl-field>div{overflow:hidden;min-height:0;}.cl-rule{animation:clRule 5s infinite;}@keyframes clYes{0%,40%,100%{border-color:#6434d0;background:#f0ebfa;color:#101828;}52%,88%{border-color:#eaecf0;background:#fff;color:#697586;}}@keyframes clDotYes{0%,40%,100%{border-color:#6434d0;border-width:3px;}52%,88%{border-color:#d0d5dd;border-width:2px;}}@keyframes clNo{0%,40%{border-color:#eaecf0;background:#fff;color:#697586;}52%,88%{border-color:#6434d0;background:#f0ebfa;color:#101828;}100%{border-color:#eaecf0;background:#fff;color:#697586;}}@keyframes clDotNo{0%,40%{border-color:#d0d5dd;border-width:2px;}52%,88%{border-color:#6434d0;border-width:3px;}100%{border-color:#d0d5dd;border-width:2px;}}@keyframes clField{0%,40%,100%{grid-template-rows:1fr;opacity:1;}52%,88%{grid-template-rows:0fr;opacity:0;}}@keyframes clRule{0%,40%,100%{opacity:1;}52%,88%{opacity:.3;}}@media (prefers-reduced-motion:reduce){.cl-yes,.cl-no,.cl-field,.cl-rule,.cl-yes .cl-dot,.cl-no .cl-dot{animation:none !important;}}\u003C/style><div style='max-width:560px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>app.formester.com · Logique</span></div><div style='padding:16px 16px 18px;text-align:left;'><div style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;margin-bottom:7px;'>Règle</div><div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;background:#fbfaff;border:1px solid #eee9fb;border-radius:10px;padding:11px 12px;'><span style='font-size:11px;font-weight:700;color:#472594;'>SI</span><span style='font-size:11px;font-weight:600;color:#101828;background:#fff;border:1px solid #eaecf0;border-radius:6px;padding:3px 8px;'>Client existant</span><span style='font-size:11px;color:#697586;'>est</span><span style='font-size:11px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:6px;padding:3px 8px;'>Oui</span><span style='color:#b9a6ec;font-weight:700;'>&#8594;</span><span style='font-size:11px;font-weight:700;color:#472594;'>AFFICHER</span><span style='font-size:11px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:6px;padding:3px 8px;'>ID de compte</span></div><div style='height:1px;background:#f2f4f7;margin:15px 0;'></div><div style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;margin-bottom:10px;'>Ce que voient les répondants</div><div style='display:flex;flex-direction:column;gap:11px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:8px;'>Êtes-vous déjà client ?</div><div style='display:flex;gap:8px;'><span class='cl-opt cl-yes'><span class='cl-dot'></span>Oui</span><span class='cl-opt cl-no'><span class='cl-dot'></span>Non</span></div></div><div class='cl-field'><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 13px;background:#fbfaff;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>ID de compte</div><div style='font-size:13px;color:#101828;'>FM-4827</div></div></div></div></div></div>"
const heroBadge = { text: 'Logique conditionnelle', tag: 'Gratuit', link: '#how-to-add-conditional-logic' }
const heroTitle = [
  { text: 'Formulaire avec ', highlight: false, color: '#475467', bold: false },
  { text: 'logique conditionnelle', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Des formulaires qui s’adaptent à chaque réponse. Formester est un créateur de formulaire à logique conditionnelle : affichez, masquez ou sautez des questions selon les choix des répondants, avec des règles sélectionnées dans des listes déroulantes. Sans code.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true },
  { link: 'https://youtu.be/ZDU-YOyvXEU', text: 'Voir la démo', type: 'Secondary', showArrow: false },
]

// Section: why. Replaces the old six benefit cards, which repeated each other.
const introTitle = [
  { text: 'Ne posez que ce qui ', highlight: false, color: '#475467', bold: false },
  { text: 'concerne chaque personne', highlight: true, color: '#475467', bold: false },
]
const introBody =
  'Les gens abandonnent un formulaire quand ils doivent faire défiler des questions qui ne les concernent pas. Avec des règles, un nouveau client ne voit jamais les questions sur le compte, et un sondage saute les pages qui ne correspondent pas. Le formulaire devient plus court pour chacun, et vos réponses ne contiennent que ce qui compte.'

// Section: how to. Steps follow the app UI (Advanced tab > Conditional logic and rules).
// Real screenshots of the current app (demo data), stored in the CMS folder Feature-pages/conditional-logic.
const STEP_SHOTS = {
  open: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/5fe6a7a426a1c75b_conditional-logic-advanced-tab.webp',
    width: 1440,
    height: 900,
    alt: 'Onglet Avancé de l’éditeur de formulaire Formester, avec Logique conditionnelle et règles en haut de la liste',
  },
  condition: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/df1ce6faf452cc79_conditional-logic-and-or-group.webp',
    width: 1440,
    height: 1308,
    alt: 'Éditeur de règles : si client existant est Oui ET un groupe où la taille de l’entreprise est supérieure à 50 OU le service est Facturation, alors rendre les champs de facturation obligatoires',
  },
  actions: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/30e4f6257c2c6ba4_conditional-logic-rule-show-field.webp',
    width: 1440,
    height: 808,
    alt: 'Une règle avec deux actions : si client existant est Oui, afficher ID de compte et le rendre obligatoire',
  },
  publish: {
    src: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/61c32ce204c26a38_conditional-logic-live-form-before-after.webp',
    width: 1440,
    height: 888,
    alt: 'Formulaire en ligne côte à côte : répondre Non masque ID de compte, répondre Oui affiche le champ ID de compte obligatoire',
  },
}
const stepShot = (shot) =>
  shot
    ? `<img src='${shot.src}' alt='${shot.alt}' width='${shot.width}' height='${shot.height}' loading='lazy' class='cl-step-img' />`
    : ''
const howButtons = [
  { link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true },
  { link: HELP_URL, text: 'Lire le guide (en anglais)', type: 'Secondary', showArrow: false },
]
const howSteps = [
  {
    title: 'Ouvrir Logique conditionnelle et règles',
    description:
      'Ouvrez votre formulaire dans l’éditeur, allez dans l’onglet Avancé et cliquez sur Logique conditionnelle et règles. Cliquez ensuite sur Ajouter une règle.',
    rawHtml: stepShot(STEP_SHOTS.open),
  },
  {
    title: 'Ajouter une condition',
    description: `Choisissez une question, un opérateur comme est égal à ou contient, et une valeur. À partir de l’offre ${PLAN_NAME}, vous pouvez ajouter d’autres conditions avec ET ou OU, ou en regrouper quelques-unes.`,
    rawHtml: stepShot(STEP_SHOTS.condition),
  },
  {
    title: 'Choisir les actions',
    description: `Choisissez les questions à afficher ou à masquer quand la condition est remplie. À partir de l’offre ${PLAN_NAME}, vous pouvez aussi passer à une page, rendre une question obligatoire, et plus encore. Une seule règle peut lancer plusieurs actions.`,
    rawHtml: stepShot(STEP_SHOTS.actions),
  },
  {
    title: 'Prévisualiser et publier',
    description:
      'Prévisualisez le formulaire et répondez-y de plusieurs façons pour vérifier chaque parcours. Publiez ensuite et partagez le lien.',
    rawHtml: stepShot(STEP_SHOTS.publish),
  },
]

// Section: three visual examples (kept from the previous page; kicker on the hide row fixed).
const rowsTitle = [
  { text: 'Trois façons dont la logique', highlight: false, color: '#475467', bold: false },
  { text: 'transforme un formulaire', highlight: true, color: '#475467', bold: false },
]
const rows = [
  {
    kicker: 'Embranchement',
    title: 'Passer à la bonne page',
    body: 'Faites passer les répondants au-delà des pages qui ne les concernent pas : un long sondage devient un sondage court et sur mesure.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;'><div style='display:flex;align-items:center;gap:8px;'><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #6434d0;background:#f0ebfa;border-radius:8px;padding:8px 12px;'>Page 1</span><span style='flex:1;height:2px;background:#6434d0;border-radius:2px;position:relative;'></span><span style='font-size:11px;color:#98a2b3;border:1px dashed #d0d5dd;border-radius:8px;padding:8px 12px;text-decoration:line-through;'>Page 2</span><span style='flex:1;height:2px;background:#6434d0;border-radius:2px;'></span><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #6434d0;background:#f0ebfa;border-radius:8px;padding:8px 12px;'>Page 3</span></div><div style='margin-top:9px;font-size:11px;color:#472594;text-align:center;'>Page 2 sautée pour cette réponse</div></div>",
  },
  {
    kicker: 'Affichage',
    title: 'Afficher des questions de suivi',
    body: 'Quand une réponse demande plus de détails, n’affichez la question de suivi qu’à ce moment-là, au lieu d’encombrer le formulaire pour tout le monde.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:9px;'><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12px;color:#101828;display:flex;justify-content:space-between;'><span>Cela a-t-il résolu votre problème ?</span><span style='font-weight:600;color:#d92d20;'>Non</span></div><div style='display:flex;align-items:center;gap:7px;font-size:11px;color:#472594;padding-left:8px;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2'><path d='M12 5v14M5 12l7 7 7-7'/></svg>affiche</div><div style='border:1px solid #6434d0;border-radius:9px;padding:9px 11px;font-size:12px;color:#101828;box-shadow:0 0 0 4px #f0ebfa;'>Qu’est-ce qui n’a pas fonctionné ?</div></div>",
  },
  {
    kicker: 'Afficher et masquer',
    title: 'Masquer ce qui ne concerne pas la personne',
    body: 'Choisissez les conditions et les champs à masquer. Les répondants ne voient que ce qui leur est destiné.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:center;gap:9px;font-size:12px;color:#101828;'><span style='width:30px;height:18px;border-radius:999px;background:#6434d0;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span>Taille de l’entreprise&nbsp;·&nbsp;<span style='color:#027a48;font-weight:600;'>affiché</span></div><div style='display:flex;align-items:center;gap:9px;font-size:12px;color:#697586;'><span style='width:30px;height:18px;border-radius:999px;background:#e4e7ec;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;left:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span>Numéro de TVA&nbsp;·&nbsp;masqué</div></div>",
  },
]

// Section: every action type. Source: formester-app lib/ai/rule_actions.rb (see capability-audit.md).
const actionsTitle = [
  { text: 'Tout ce qu’une règle ', highlight: false, color: '#475467', bold: false },
  { text: 'peut faire', highlight: true, color: '#475467', bold: false },
]
const actionsDescription = `Une règle peut lancer une action ou plusieurs à la fois. Afficher et masquer des questions fonctionne avec toutes les offres. Les autres actions font partie de la logique avancée, à partir de l’offre ${PLAN_NAME}.`
const actionCards = [
  {
    tag: 'Afficher / masquer',
    tagColor: 'violet',
    title: 'Afficher ou masquer des champs et des pages',
    body: `N’affichez une question que lorsqu’elle s’applique. Les titres, les images et les champs de paiement peuvent aussi être affichés ou masqués. À partir de l’offre ${PLAN_NAME}, vous pouvez aussi afficher ou masquer des pages entières.`,
  },
  {
    tag: 'Saut',
    tagColor: 'blue',
    title: 'Passer à une page ou à une fin',
    body: 'Quand quelqu’un clique sur Suivant, envoyez-le vers une page ultérieure ou directement vers une page de remerciement.',
  },
  {
    tag: 'Obligatoire',
    tagColor: 'green',
    title: 'Rendre une question obligatoire',
    body: 'Exigez une réponse seulement dans certains cas, par exemple demander une raison quand quelqu’un choisit Autre.',
  },
  {
    tag: 'Validation',
    tagColor: 'amber',
    title: 'Afficher un message d’erreur personnalisé',
    body: 'Bloquez le répondant avec votre propre message tant qu’une condition est remplie, par exemple quand deux e-mails ne correspondent pas.',
  },
  {
    tag: 'Options',
    tagColor: 'rose',
    title: 'Masquer des options de réponse',
    body: 'Retirez les choix qui ne conviennent pas d’une question à liste déroulante, à cases à cocher ou à choix multiple, ou des lignes et colonnes d’une matrice.',
  },
  {
    tag: 'Fins',
    tagColor: 'violet',
    title: 'Afficher une autre page de remerciement',
    body: 'Envoyez chaque personne vers la fin qui correspond à ses réponses. Chaque fin peut rediriger vers sa propre URL, comme une page de réservation.',
  },
  {
    tag: 'Filtrage',
    tagColor: 'blue',
    title: 'Ne pas enregistrer la réponse',
    body: 'Envoyez les personnes non admissibles vers une fin et activez Ne pas enregistrer la réponse, pour que l’entrée ne soit jamais stockée.',
  },
  {
    tag: 'Calculs',
    tagColor: 'green',
    title: 'Tenir des totaux et des scores à jour',
    body: 'Additionnez, soustrayez, multipliez ou divisez une variable au fil des réponses, puis affichez le résultat ou utilisez-le comme montant de paiement.',
    link: lp('/features/calculating-fields/'),
    linkText: 'Champs de calcul (en anglais)',
  },
  {
    tag: 'E-mails',
    tagColor: 'amber',
    title: 'Envoyer des e-mails selon les réponses',
    body: 'Prévenez le bon collègue, ou envoyez au répondant une réponse automatique seulement quand ses réponses correspondent à une règle.',
    link: lp('/features/email-notification-for-form-submission/'),
    linkText: 'Notifications par e-mail (en anglais)',
  },
]

// Section: operators by field type. Source: form-initials.json clauses (capability-audit.md).
const conditionsTitle = [
  { text: 'Les conditions que vous pouvez ', highlight: false, color: '#475467', bold: false },
  { text: 'vérifier', highlight: true, color: '#475467', bold: false },
]
const operators = [
  {
    type: 'Texte, e-mail, URL, adresse, date et heure',
    ops: 'est égal à, n’est pas égal à, contient, ne contient pas, est vide, est renseigné',
  },
  {
    type: 'Nombres, calculs, score de quiz et variables',
    ops: 'égal à, différent de, supérieur à, inférieur à, au moins, au plus',
  },
  {
    type: 'Notes par étoiles et échelles',
    ops: 'égal à, différent de, supérieur à, inférieur à, est vide, est renseigné',
  },
  { type: 'Choix multiple et liste déroulante', ops: 'est égal à, n’est pas égal à, est vide, est renseigné' },
  { type: 'Cases à cocher et sélection multiple', ops: 'les mêmes, plus contient et ne contient pas' },
  { type: 'E-mail ou téléphone avec vérification activée', ops: 'est vérifié' },
]

// Section: templates whose public form ships real rules (template_rules.json, all 200).
const templatesDescription = `Ces modèles contiennent déjà des règles qui fonctionnent. Ouvrez-en un pour voir comment chaque règle est construite, puis adaptez-le à votre formulaire. Tous utilisent la logique avancée, qui fonctionne à partir de l’offre ${PLAN_NAME}. Les modèles sont en anglais.`
const templatesTitle = [
  { text: 'Des modèles avec ', highlight: false, color: '#475467', bold: false },
  { text: 'la logique intégrée', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'Commandes',
    tagColor: 'violet',
    title: 'Formulaire de commande de boulangerie',
    body: 'Masque les champs qui ne s’appliquent pas et ajoute chaque article à un total cumulé. Certaines règles utilisent OU pour correspondre à l’une de plusieurs réponses.',
    link: '/templates/bakery-product-order-form-12962/',
    linkText: 'Ouvrir le formulaire de commande de boulangerie',
  },
  {
    tag: 'Paiements',
    tagColor: 'green',
    title: 'Formulaire de commande de repas en ligne avec Stripe',
    body: 'Ajoute chaque plat à une variable, et ce total est le montant que Stripe prélève.',
    link: '/templates/stripe-online-food-order-form-21581/',
    linkText: 'Ouvrir le formulaire de commande de repas',
  },
  {
    tag: 'Candidatures',
    tagColor: 'blue',
    title: 'Formulaire de candidature pour un poste en sécurité',
    body: 'Affiche des questions de suivi selon les réponses précédentes et saute les pages qui ne concernent pas le candidat.',
    link: '/templates/security-job-application-form-17394/',
    linkText: 'Ouvrir le formulaire de candidature',
  },
  {
    tag: 'Sondages',
    tagColor: 'amber',
    title: 'Sondage de retours sur un produit',
    body: 'Passe à différentes pages selon les réponses précédentes, pour que chaque personne reçoive un sondage plus court.',
    link: '/templates/product-feedback-survey-703/',
    linkText: 'Ouvrir le sondage de retours',
  },
  {
    tag: 'Rapports',
    tagColor: 'rose',
    title: 'Rapport journalier de chantier',
    body: 'Affiche un champ supplémentaire quand il est utile et le rend obligatoire, pour que ce détail ne soit pas oublié.',
    link: '/templates/construction-daily-report-template/',
    linkText: 'Ouvrir le rapport journalier',
  },
  {
    tag: 'Commandes',
    tagColor: 'violet',
    title: 'Formulaire de commande de T-shirts personnalisables',
    body: 'Masque les champs qui ne correspondent pas aux options choisies par le client, à l’aide de conditions OU.',
    link: '/templates/customizable-tshirt-order-form-12955/',
    linkText: 'Ouvrir le formulaire de commande de T-shirts',
  },
]

// Section: comparison. Competitor facts from vendor help pages (competitor-facts.md, checked 13 Dec 2026).
const compareTitle = [
  { text: 'Formester face à Google Forms et ', highlight: false, color: '#475467', bold: false },
  { text: 'Microsoft Forms', highlight: true, color: '#475467', bold: false },
]
const compareRows = [
  {
    feature: 'Afficher ou masquer une seule question',
    us: 'Oui',
    them: 'Non, sections entières uniquement',
    them2: 'Seulement en la contournant par un embranchement',
  },
  {
    feature: 'Où peut mener un saut',
    us: 'Toute page ou fin ultérieure',
    them: 'Une autre section, ou l’envoi',
    them2: 'Une question ultérieure, ou la fin',
  },
  {
    feature: 'Questions pouvant déclencher la logique',
    us: 'Texte, nombre, choix, note, date et plus encore',
    them: 'Choix multiple et liste déroulante uniquement',
    them2: 'Un embranchement par option de réponse',
  },
  { feature: 'Combiner des conditions avec ET / OU', us: 'Oui, avec des groupes imbriqués', them: 'Non', them2: 'Non' },
  {
    feature: 'Totaux cumulés et prix',
    us: 'Champ de calcul et variables',
    them: 'Notation de quiz uniquement',
    them2: 'Notation de quiz uniquement',
  },
  {
    feature: 'Une fin différente selon la réponse',
    us: 'Oui, et chacune peut rediriger',
    them: 'Un seul message de confirmation',
    them2: 'Un seul message de remerciement',
  },
]

const testimonialsHeading = [
  {
    text: 'Des équipes créent des formulaires plus intelligents avec Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const testimonials = [
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore ce logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform de mes sites et de ceux de mon mari par des formulaires Formester.',
    createdAt: '2024-06-18T03:47:14.605Z',
    updatedAt: '2025-01-22T02:57:30.159Z',
    publishedAt: '2024-06-18T03:47:18.889Z',
    companyLogo: {
      id: 227,
      imageAlt: 'Dr. Michele Ross',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1685,
        name: 'dr._michelelogo.webp',
        alternativeText: null,
        caption: null,
        width: 300,
        height: 59,
        formats: {
          thumbnail: {
            ext: '.webp',
            url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/thumbnail_dr_michelelogo_2269ae2211.webp',
            hash: 'thumbnail_dr_michelelogo_2269ae2211',
            mime: 'image/webp',
            name: 'thumbnail_dr._michelelogo.webp',
            path: null,
            size: 5.58,
            width: 245,
            height: 48,
          },
        },
        hash: 'dr_michelelogo_2269ae2211',
        ext: '.webp',
        mime: 'image/webp',
        size: 5.87,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/dr_michelelogo_2269ae2211.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.944Z',
        updatedAt: '2024-08-01T14:38:23.944Z',
      },
    },
  },
  {
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester est assez simple pour ceux qui ne sont pas développeurs et assez sophistiqué pour les développeurs. Pouvoir choisir entre simplicité et complexité est selon moi l’un des points forts de ce produit. De plus, le fondateur est disponible pour répondre aux questions et aux doutes, ce qui n’arrive pas tous les jours.',
    createdAt: '2024-06-18T03:51:15.232Z',
    updatedAt: '2025-01-22T02:58:03.674Z',
    publishedAt: '2024-06-18T03:51:21.477Z',
    companyLogo: {
      id: 225,
      imageAlt: 'wato-coding-hub-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1681,
        name: 'wato-coding-hub.webp',
        alternativeText: 'wato-coding-hub-logo',
        caption: 'wato-coding-hub-logo',
        width: 80,
        height: 81,
        formats: null,
        hash: 'wato_coding_hub_e054f0ea9d',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.88,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/wato_coding_hub_e054f0ea9d.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.738Z',
        updatedAt: '2024-12-01T07:49:13.371Z',
      },
    },
  },
  {
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester est très facile à utiliser et c’est une alternative exceptionnelle à Typeform. Nous l’utilisons pour les appels à communications, les inscriptions de prospects, les retours et les sondages, et on ne peut pas faire plus simple.',
    createdAt: '2024-06-18T03:48:46.610Z',
    updatedAt: '2025-01-22T02:57:08.760Z',
    publishedAt: '2024-06-18T03:48:50.595Z',
    companyLogo: {
      id: 228,
      imageAlt: 'photo-of-vue-conference',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1680,
        name: 'vueconf.webp',
        alternativeText: 'photo-of-vue-conference',
        caption: 'photo-of-vue-conference',
        width: 80,
        height: 80,
        formats: null,
        hash: 'vueconf_1bc3dc0827',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.07,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/vueconf_1bc3dc0827.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.731Z',
        updatedAt: '2024-12-01T07:47:11.024Z',
      },
    },
  },
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Je cherchais depuis longtemps un produit pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé de nombreux logiciels et beaucoup se sont révélés difficiles à utiliser et longs à prendre en main. Mais Formester a été très facile à configurer, et l’utilisation est fluide ! Je le recommande vivement !',
    createdAt: '2024-06-18T03:52:39.354Z',
    updatedAt: '2025-01-22T02:57:47.756Z',
    publishedAt: '2024-06-18T03:52:43.800Z',
    companyLogo: {
      id: 226,
      imageAlt: 'suggesterfy-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1683,
        name: 'suggesterfy_logo.webp',
        alternativeText: 'suggesterfy-logo',
        caption: 'suggesterfy-logo',
        width: 100,
        height: 50,
        formats: null,
        hash: 'suggesterfy_logo_d1d7f996b9',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.91,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/suggesterfy_logo_d1d7f996b9.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.921Z',
        updatedAt: '2024-12-01T07:49:52.459Z',
      },
    },
  },
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester est l’un des meilleurs outils de sondage sous-estimés qui existent… Il est extrêmement personnalisable… Leur support est génial… Je le recommande absolument à toute personne qui cherche une alternative aux créateurs de formulaires habituels.',
    createdAt: '2025-06-29T23:30:04.374Z',
    updatedAt: '2025-10-31T04:00:30.746Z',
    publishedAt: '2025-06-29T23:30:06.260Z',
    companyLogo: {
      id: 3648,
      imageAlt: 'eastview-logo-header',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4097,
        name: 'eastview-logo-header-300x120 1.png',
        alternativeText: 'eastview-logo-header',
        caption: 'eastview-logo-header',
        width: 200,
        height: 80,
        formats: null,
        hash: 'eastview_logo_header_300x120_1_d9c231e93b',
        ext: '.png',
        mime: 'image/png',
        size: 3.18,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/eastview_logo_header_300x120_1_d9c231e93b.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.854Z',
        updatedAt: '2025-10-31T04:00:11.854Z',
      },
    },
  },
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'J’utilise Formester pour créer mes formulaires et je suis vraiment impressionné. La plateforme est riche en fonctionnalités… Ce qui les distingue vraiment, c’est leur service client exceptionnel (réponses généralement en moins de 10 minutes). Les tarifs sont aussi très raisonnables… Je recommande vivement !\n',
    createdAt: '2025-06-29T23:29:19.225Z',
    updatedAt: '2025-10-31T04:00:58.697Z',
    publishedAt: '2025-06-29T23:29:21.134Z',
    companyLogo: {
      id: 3649,
      imageAlt: 'brightpath-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 4094,
        name: 'brightpath-logo.png',
        alternativeText: 'brightpath-logo',
        caption: 'brightpath-logo',
        width: 200,
        height: 49,
        formats: null,
        hash: 'brightpath_logo_6ef0922a60',
        ext: '.png',
        mime: 'image/png',
        size: 2.5,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/brightpath_logo_6ef0922a60.png',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2025-10-31T04:00:11.712Z',
        updatedAt: '2025-10-31T04:00:11.712Z',
      },
    },
  },
]

const faqTitle = [{ text: 'FAQ sur la logique conditionnelle', highlight: false, color: '#475467', bold: false }]
// Visible FAQ and FAQPage JSON-LD are both built from this array.
const faqList = [
  {
    id: 1,
    header: 'Qu’est-ce qu’un formulaire à logique conditionnelle ?',
    body: 'C’est un formulaire qui change selon les réponses données. Il affiche, masque ou saute des questions, de sorte que chaque répondant ne voit que ce qui le concerne.',
  },
  {
    id: 2,
    header: 'Comment créer un formulaire avec logique conditionnelle ?',
    body: 'Ouvrez votre formulaire dans l’éditeur Formester, allez dans l’onglet Avancé et cliquez sur « Logique conditionnelle et règles ». Ajoutez une règle, définissez la condition (question, opérateur et valeur), choisissez une ou plusieurs actions, puis prévisualisez et publiez.',
  },
  {
    id: 3,
    header: 'Que peut faire la logique conditionnelle dans Formester ?',
    body: `Avec toutes les offres Formester, la logique conditionnelle peut afficher ou masquer des questions. À partir de l’offre ${PLAN_NAME}, elle peut aussi afficher ou masquer des pages, passer à une page ou à une fin ultérieure, rendre une question obligatoire, afficher un message d’erreur personnalisé, masquer des options de réponse, envoyer les personnes vers une autre page de remerciement, filtrer des réponses sans les enregistrer, tenir des totaux à jour et envoyer des e-mails selon les réponses.`,
  },
  {
    id: 4,
    header: 'Puis-je combiner plusieurs conditions avec ET et OU ?',
    body: `Oui, à partir de l’offre ${PLAN_NAME}. Choisissez ET quand toutes les conditions doivent être remplies, ou OU quand une seule suffit. Utilisez des groupes pour mélanger les deux dans une même règle. Avec l’offre Free, chaque règle vérifie une condition. Avec toutes les offres, vous pouvez comparer une réponse à un autre champ plutôt qu’à une valeur fixe.`,
  },
  {
    id: 5,
    header: 'Puis-je rediriger les gens selon leurs réponses ?',
    body: `Oui, à partir de l’offre ${PLAN_NAME}. Utilisez une règle pour envoyer chaque personne vers une page de remerciement différente, et configurez cette fin pour rediriger vers une URL, comme une page de réservation ou une page de tarifs.`,
  },
  {
    id: 6,
    header: 'Les champs masqués par la logique collectent-ils encore des données ?',
    body: 'Non. Les réponses aux questions masquées par vos règles sont effacées avant l’envoi, et n’arrivent donc jamais dans vos réponses, vos e-mails ou vos PDF. Un champ que vous définissez comme Masqué pour transmettre des valeurs dans le lien du formulaire est différent : il collecte bien des données, et il peut piloter vos règles.',
  },
  {
    id: 7,
    header: 'Renommer une question casse-t-il mes règles ?',
    body: 'Non. Les règles ciblent la question elle-même, pas son libellé : vous pouvez donc renommer ou reformuler les questions librement.',
  },
  {
    id: 8,
    header: 'Quel créateur de formulaire gratuit propose la logique conditionnelle ?',
    body: PLAN_FAQ_ANSWER,
  },
  {
    id: 9,
    header: 'Google Forms propose-t-il de la logique conditionnelle ?',
    body: 'En partie. Google Forms peut envoyer les gens vers une autre section selon leur réponse, mais seulement à partir de questions à choix multiple et à liste déroulante. Il ne peut pas afficher ou masquer une seule question ni combiner des conditions.',
  },
  {
    id: 10,
    header: 'Microsoft Forms propose-t-il de la logique conditionnelle ?',
    body: 'Oui, sous forme d’embranchements. Pour chaque option de réponse, vous choisissez la question suivante, ou la fin du formulaire. Les embranchements ne peuvent mener qu’à une question ultérieure.',
  },
  {
    id: 11,
    header: 'Cela fonctionne-t-il sur les formulaires de paiement ?',
    body: 'Oui. Masquez les champs de paiement qui ne s’appliquent pas et le premier champ visible encaisse. Un champ de calcul ou une variable peut définir le total.',
  },
  {
    id: 12,
    header: 'Dois-je coder quoi que ce soit ?',
    body: `Non. Vous choisissez les conditions et les actions dans des listes déroulantes. À partir de l’offre ${PLAN_NAME}, vous pouvez aussi décrire la règle avec des mots simples et laisser l’IA la construire.`,
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true },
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
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
      { '@type': 'ListItem', position: 2, name: 'Fonctionnalités', item: 'https://formester.com/fr/fonctionnalites/' },
      { '@type': 'ListItem', position: 3, name: 'Logique conditionnelle', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: [
      { '@type': 'Offer', name: 'Offre Free', price: '0', priceCurrency: 'USD', description: FREE_LOGIC },
      {
        '@type': 'Offer',
        name: `Offre ${PLAN_NAME}`,
        price: PLAN_PRICE,
        priceCurrency: 'USD',
        description: ADVANCED_LOGIC,
      },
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

<style src="../../assets/css/pages/conditional-logic.global.css"></style>

<style scoped src="../../assets/css/pages/conditional-logic.css"></style>
