<template>
  <div>
    <HeroV2
      :description="heroDescription"
      trustText="✓ OAuth natif · ✓ Association des champs de l’audience · ✓ Double opt-in"
      blobColorA="#fff7d6"
      blobColorB="#f5eeff"
      blobColorC="#fff1dc"
      :mockupHtml="heroMockupHtml"
      layout="split"
      :title="heroTitle"
      :buttons="heroButtons"
      :badge="heroBadge"
      :tabCardContent="[]"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Plus de ${TEAM_COUNT} équipes dans le monde nous font confiance`"
      :showTrustBadges="false"
      :title="[]"
      :logos="[]"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Pourquoi les connecter"
      description="Transformez chaque réponse en contact Mailchimp prêt pour vos campagnes, sans export ni copier-coller."
      columns="2"
      :title="benefitsTitle"
      :cards="benefitCards"
      class="page-component-item"
    />

    <StickyStepsSection
      id="setup"
      badge="Comment ça marche"
      heading="Connectez un formulaire à Mailchimp en 3 étapes"
      description="Choisissez une audience, associez vos champs et commencez à développer votre liste d’e-mails."
      background="#f9fafb"
      :steps="setupSteps"
      :buttons="[]"
      class="page-component-item"
    />

    <CardGrid
      id="use-cases"
      columns="2"
      :title="useCaseTitle"
      description="La même configuration fonctionne pour tout formulaire qui demande une adresse e-mail."
      :cards="useCaseCards"
      class="page-component-item"
    />

    <section id="alternatives" class="mc-section page-component-item">
      <div class="mc-inner">
        <SectionHeader
          title="Vous cherchez une alternative à Typeform, Google Forms ou Formsite avec Mailchimp ?"
          description="Vous avez un outil de formulaires et une audience Mailchimp. Voici comment la connexion à Mailchimp varie d’un outil à l’autre."
        />
        <div class="mc-scroll" style="--swipe-hint: 'Faites glisser pour voir toutes les colonnes →'">
          <table class="mc-table">
            <thead>
              <tr>
                <th></th>
                <th class="mc-us">Formester</th>
                <th>Typeform</th>
                <th>Google Forms</th>
                <th>Formsite</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in comparisonRows" :key="row.feature">
                <th scope="row">{{ row.feature }}</th>
                <td class="mc-us">{{ row.formester }}</td>
                <td>{{ row.typeform }}</td>
                <td>{{ row.googleForms }}</td>
                <td>{{ row.formsite }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="mc-note">
          Les informations sur les concurrents viennent des pages d’aide publiques de chaque outil (en anglais) et
          peuvent changer :
          <a href="https://mailchimp.com/help/connect-disconnect-typeform/" target="_blank" rel="noopener">Typeform</a>,
          <a
            href="https://support.formsite.com/hc/en-us/articles/47127190418579-Mailchimp"
            target="_blank"
            rel="noopener"
            >Formsite</a
          >. Google Forms n’a pas d’option Mailchimp : le résultat dépend donc de l’outil que vous ajoutez. Pour suivre
          la méthode Typeform pas à pas, lisez
          <a :href="lp('/blog/typeform-mailchimp-integration/')">comment connecter Typeform à Mailchimp (en anglais)</a
          >.
        </p>
      </div>
    </section>

    <section id="google-forms" class="mc-section mc-section--alt page-component-item">
      <div class="mc-inner mc-inner--narrow">
        <SectionHeader title="De Google Forms à Mailchimp" />
        <p class="mc-text">
          Google Forms n’a pas de réglage Mailchimp. Pour envoyer les réponses dans une audience, vous reliez le
          formulaire à une feuille Google Sheets, puis cette feuille à Mailchimp avec Zapier, un Apps Script ou un
          module complémentaire. C’est un outil de plus à configurer, et une chose de plus qui peut cesser de
          fonctionner.
        </p>
        <p class="mc-text">
          Si vous créez le formulaire dans Formester, vous connectez Mailchimp depuis l’onglet Automatiser du
          formulaire. Chaque réponse ajoute ou met à jour un contact de votre audience, avec association des champs,
          tags et double opt-in au choix.
        </p>
        <div class="mc-actions">
          <FButton variant="secondary" size="lg" :href="lp('/blog/google-forms-to-mailchimp/')">
            Lire le guide Google Forms vers Mailchimp (en anglais)
          </FButton>
        </div>
      </div>
    </section>

    <TestimonialsV2
      version="feature"
      :heading="testimonialHeading"
      :testimonials="testimonials"
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <IntegrationsGrid
      title="Découvrir d’autres intégrations"
      :integrations="relatedIntegrations"
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqs" class="page-component-item" />

    <CtaDark
      badge="Gratuit pour commencer"
      heading="Développez votre audience Mailchimp avec chaque formulaire"
      description="Connectez une seule fois et laissez les nouveaux envois se classer tout seuls dans Mailchimp."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import FButton from '@/components/UI/FButton.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const pageTitle = 'Formulaire Mailchimp : connectez vos formulaires | Formester'
const pageDescription =
  'Envoyez vos réponses vers Mailchimp automatiquement. OAuth natif, champs associés, tags et double opt-in. Plus simple que Typeform et les modules Google Forms.'
const pageUrl = 'https://formester.com/fr/formulaire-mailchimp/'

const heroDescription =
  'L’intégration native de Formester transforme chaque formulaire en formulaire Mailchimp : chaque envoi ajoute ou met à jour un contact de votre audience. Associez les champs, appliquez des tags et choisissez l’inscription immédiate ou le double opt-in. Sans Zapier ni code.'

const heroMockupHtml = `
  <div class="raw-html-embed">
    <style>
      .mcw{font-family:Inter,ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px}
      .mcw *{box-sizing:border-box}
      .mcw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px}
      .mcw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06)}
      .mcw__logo img{width:31px;height:31px;object-fit:contain}
      .mcw__flow{display:flex;gap:5px}
      .mcw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:mcwdot 1.6s linear infinite}
      .mcw__dot:nth-child(2){animation-delay:.2s}.mcw__dot:nth-child(3){animation-delay:.4s}
      @keyframes mcwdot{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}}
      .mcw__window{overflow:hidden;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12)}
      .mcw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0}
      .mcw__control{width:10px;height:10px;border-radius:50%}.mcw__title{margin-left:8px;font-size:11px;color:#697586}
      .mcw__body{padding:14px}.mcw__person{display:flex;align-items:center;gap:10px;margin-bottom:11px}
      .mcw__avatar{display:inline-flex;width:36px;height:36px;align-items:center;justify-content:center;border-radius:50%;background:#ffe01b;color:#241c15;font-size:12px;font-weight:800}
      .mcw__name,.mcw__email{display:block}.mcw__name{font-size:12px;font-weight:700;color:#101828}.mcw__email{font-size:10px;color:#697586}
      .mcw__status{margin-left:auto;border-radius:999px;padding:4px 9px;background:#ecfdf3;color:#027a48;font-size:9.5px;font-weight:700}
      .mcw__details{overflow:hidden;border:1px solid #eaecf0;border-radius:9px}
      .mcw__row{display:flex;justify-content:space-between;gap:10px;padding:8px 12px;border-bottom:1px solid #f2f4f7;font-size:11px}.mcw__row:last-child{border-bottom:0}
      .mcw__label{color:#697586}.mcw__value{color:#101828;font-weight:600;text-align:right}.mcw__tag{border-radius:999px;padding:3px 8px;background:#fff7d6;color:#6f5700;font-size:9.5px}
      .mcw__toast{position:absolute;right:-30px;bottom:-54px;display:flex;align-items:center;gap:9px;padding:9px 13px;border:1px solid #eaecf0;border-radius:12px;background:#fff;box-shadow:0 8px 24px rgba(15,14,26,.14);color:#101828;font-size:12px;font-weight:600;animation:mcwnew 5s ease-in-out infinite}
      .mcw__tick{display:inline-flex;width:22px;height:22px;align-items:center;justify-content:center;border-radius:7px;background:#11c15b;color:#fff;font-size:14px}.mcw__toast small{display:block;color:#697586;font-size:10px;font-weight:500}
      @keyframes mcwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}}
      @media(max-width:600px){.mcw__toast{right:-4px;bottom:-56px}}
    </style>
    <div class="mcw">
      <div class="mcw__pair">
        <span class="mcw__logo"><img src="/formester-icon.svg" alt="Formester"></span>
        <span class="mcw__flow"><span class="mcw__dot"></span><span class="mcw__dot"></span><span class="mcw__dot"></span></span>
        <span class="mcw__logo"><img src="/integrations/mailchimp.svg" alt="Mailchimp"></span>
      </div>
      <div class="mcw__window">
        <div class="mcw__bar">
          <span class="mcw__control" style="background:#ff6058"></span><span class="mcw__control" style="background:#ffbd2e"></span><span class="mcw__control" style="background:#27c93f"></span>
          <span class="mcw__title">Audience newsletter · Mailchimp</span>
        </div>
        <div class="mcw__body">
          <div class="mcw__person">
            <span class="mcw__avatar">JK</span>
            <span><span class="mcw__name">Jonas Keller</span><span class="mcw__email">jonas@verge.dev</span></span>
            <span class="mcw__status">Abonné</span>
          </div>
          <div class="mcw__details">
            <div class="mcw__row"><span class="mcw__label">Prénom</span><span class="mcw__value">Jonas</span></div>
            <div class="mcw__row"><span class="mcw__label">Entreprise</span><span class="mcw__value">Verge</span></div>
            <div class="mcw__row"><span class="mcw__label">Tags</span><span class="mcw__value mcw__tag">Nouveautés produit</span></div>
          </div>
        </div>
      </div>
      <div class="mcw__toast"><span class="mcw__tick">✓</span><span>Contact synchronisé<small>à l’instant · Audience newsletter</small></span></div>
    </div>
  </div>`

const heroTitle = [
  { id: 6101, text: 'Connectez vos formulaires à ', highlight: false, color: '#475467', bold: false },
  { id: 6102, text: 'Mailchimp', highlight: true, color: '#475467', bold: false },
]

const heroButtons = [
  {
    id: 2101,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Connecter Mailchimp',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 2102,
    link: 'https://help.formester.com/en/article/mailchimp-integration-bpwmss/',
    text: 'Lire le guide (en anglais)',
    type: 'Secondary',
    showArrow: false,
  },
]

const heroBadge = { id: 241, text: 'Mailchimp', tag: 'Intégrations', link: lp('/integrations/') }

const benefitsTitle = [
  { id: 6104, text: 'Créez une liste ', highlight: false, color: '#475467', bold: false },
  { id: 6105, text: 'prête pour vos campagnes', highlight: true, color: '#475467', bold: false },
]

const benefitCards = [
  {
    id: 1101,
    tag: 'Croissance de l’audience',
    tagColor: 'violet',
    title: 'Ajoutez ou mettez à jour des contacts',
    body: 'Chaque envoi crée un contact Mailchimp ou met à jour celui qui a la même adresse e-mail : votre audience reste propre.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1102,
    tag: 'Personnalisation',
    tagColor: 'blue',
    title: 'Associez les champs de l’audience',
    body: 'Envoyez noms, numéros de téléphone, entreprises et autres réponses dans les champs Mailchimp utilisés par vos campagnes.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1103,
    tag: 'Segmentation',
    tagColor: 'green',
    title: 'Appliquez des tags Mailchimp',
    body: 'Choisissez un ou plusieurs tags lors de la configuration : chaque contact synchronisé est prêt pour le bon segment et la bonne campagne.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 1104,
    tag: 'Consentement',
    tagColor: 'amber',
    title: 'Choisissez votre mode d’inscription',
    body: 'Abonnez les contacts immédiatement, ou envoyez l’e-mail de double opt-in de Mailchimp avant qu’ils ne rejoignent votre audience.',
    mockHtml: null,
    icon: null,
  },
]

const setupSteps = [
  {
    id: 501,
    title: 'Ajoutez Mailchimp et connectez votre compte',
    description:
      'Ouvrez votre formulaire, allez dans Automatiser → Intégrations → Mailchimp et connectez-vous en toute sécurité avec Mailchimp OAuth.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Réponse automatique</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Intégrations</span><span>Webhooks</span></div><div style='overflow:hidden;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/mailchimp.svg' alt='' style='width:22px;height:22px;object-fit:contain;'><span style='font-size:12.5px;font-weight:700;color:#101828;'>Mailchimp</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Ajoutez ou mettez à jour les contacts de votre audience Mailchimp à chaque envoi.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Ajouter une intégration</span></div></div></div></div>",
    image: null,
  },
  {
    id: 502,
    title: 'Choisissez une audience et associez les champs',
    description:
      'Sélectionnez votre audience Mailchimp et la question e-mail, puis associez les champs facultatifs de l’audience et choisissez les tags à appliquer.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Audience Mailchimp</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;'>Audience newsletter<span style='color:#697586;'>⌄</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:9px 0 4px;'>Association des champs</div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>FNAME</span><span style='color:#9777e0;'>←</span><span style='color:#475467;'>Prénom</span></div><div style='display:flex;align-items:center;gap:8px;font-size:10.5px;padding:7px 10px;background:#f9fafb;border:1px solid #eaecf0;border-radius:8px;margin:5px 0;'><span style='font-weight:600;color:#101828;'>PHONE</span><span style='color:#9777e0;'>←</span><span style='color:#475467;'>Numéro de téléphone</span></div><div style='margin-top:9px;font-size:10.5px;color:#475467;'>Tag <span style='display:inline-flex;margin-left:5px;border-radius:999px;padding:3px 8px;background:#fff7d6;color:#6f5700;font-weight:700;'>Nouveautés produit</span></div></div></div>",
    image: null,
  },
  {
    id: 503,
    title: 'Choisissez l’opt-in, enregistrez et testez',
    description:
      'Optez pour l’abonnement immédiat ou le double opt-in, synchronisez les envois existants si vous le souhaitez, puis envoyez une réponse de test.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Statut d’abonnement</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#101828;margin-bottom:6px;'><span style='width:12px;height:12px;border-radius:50%;border:4px solid #6434d0;box-sizing:border-box;'></span>Double opt-in</div><div style='display:flex;justify-content:space-between;align-items:center;font-size:10.5px;color:#475467;margin:10px 0;'>Synchroniser les envois existants<span style='width:26px;height:15px;border-radius:999px;background:#6434d0;position:relative;display:inline-block;'><span style='position:absolute;top:2px;right:2px;width:11px;height:11px;border-radius:50%;background:#fff;'></span></span></div><div style='display:flex;align-items:center;gap:6px;margin-top:11px;font-size:10.5px;font-weight:700;color:#027a48;'><span style='display:inline-flex;width:18px;height:18px;align-items:center;justify-content:center;border-radius:6px;background:#ecfdf3;'>✓</span>Contact synchronisé avec Mailchimp</div></div></div>",
    image: null,
  },
]

const useCaseTitle = [
  { id: 6109, text: 'Formulaire Mailchimp :', highlight: false, color: '#475467', bold: false },
  { id: 6110, text: 'les usages les plus courants', highlight: true, color: '#475467', bold: false },
]

const useCaseCards = [
  {
    id: 1105,
    tag: 'Newsletter',
    tagColor: 'violet',
    title: 'Inscription à la newsletter',
    body: 'Partagez un court formulaire d’inscription par lien ou intégrez-le à votre site. Chaque inscription rejoint votre audience, et le double opt-in envoie l’e-mail de confirmation si vous le souhaitez.',
  },
  {
    id: 1106,
    tag: 'Lead magnet',
    tagColor: 'blue',
    title: 'Téléchargement d’un lead magnet',
    body: 'Demandez une adresse e-mail avant le téléchargement d’un guide ou d’une checklist. Ajoutez un tag comme Ebook pour envoyer vos relances à ces lecteurs uniquement.',
  },
  {
    id: 1107,
    tag: 'Événements',
    tagColor: 'green',
    title: 'Inscription à un événement',
    body: 'Demandez nom, e-mail et entreprise dans un formulaire d’inscription. Associez-les aux champs de l’audience et ajoutez à chaque contact un tag au nom de l’événement pour vos rappels et relances.',
  },
  {
    id: 1108,
    tag: 'Formulaire de contact',
    tagColor: 'amber',
    title: 'Du formulaire de contact à l’audience',
    body: 'Ajoutez aussi à Mailchimp les personnes qui vous écrivent. Donnez-leur un tag « contact » pour les distinguer des abonnés à la newsletter, et précisez bien dans le formulaire qu’elles recevront des e-mails.',
  },
]

const comparisonRows = [
  {
    feature: 'Connexion native à Mailchimp',
    formester: 'Oui',
    typeform: 'Oui',
    googleForms: 'Non, il faut Zapier, Apps Script ou un module complémentaire',
    formsite: 'Oui (offre Professional)',
  },
  {
    feature: 'Mode de connexion',
    formester: 'Connexion Mailchimp OAuth',
    typeform: 'Écran d’autorisation Mailchimp',
    googleForms: 'Dépend de l’outil ajouté',
    formsite: 'Clé API Mailchimp',
  },
  {
    feature: 'Association des champs',
    formester: 'Oui',
    typeform: 'Oui',
    googleForms: 'Dans l’outil ajouté',
    formsite: 'Oui',
  },
  {
    feature: 'Tags',
    formester: 'Oui, un ou plusieurs tags par intégration',
    typeform: 'Oui, un tag pour tous ou des tags selon les réponses aux questions à choix',
    googleForms: 'Dans l’outil ajouté',
    formsite: 'Non mentionné dans sa documentation',
  },
  {
    feature: 'Double opt-in',
    formester: 'Oui, au choix pour chaque intégration',
    typeform: 'Non mentionné dans sa documentation',
    googleForms: 'Dans l’outil ajouté',
    formsite: 'Suit le réglage de votre audience',
  },
  {
    feature: 'Zapier nécessaire ?',
    formester: 'Non',
    typeform: 'Non',
    googleForms: 'En général, ou un script',
    formsite: 'Non',
  },
]

const testimonialHeading = [
  { id: 6106, text: 'Des formulaires sur lesquels les équipes ', highlight: false },
  { id: 6107, text: 'comptent pour se développer', highlight: true },
]

const testimonials = [
  {
    id: 'platform-28',
    name: 'Bency M Kurian',
    position: 'Trustpilot',
    comment:
      'Le glisser-déposer et les modèles prêts à l’emploi de Formester rendent la création de formulaires extrêmement rapide et facile. Ses nombreuses options de personnalisation permettent d’adapter les formulaires à vos besoins et à votre image de marque. La logique conditionnelle, l’import de fichiers et les intégrations avec des outils populaires comme Mailchimp et Zapier rendent aussi Formester extrêmement polyvalent.\n\nLeur support exceptionnel m’a aussi fait forte impression. L’équipe a répondu à mes questions avec rapidité, compétence et amabilité. Depuis que j’ai commencé à utiliser Formester en décembre 2023, les développeurs ont ajouté la fonction quiz et la possibilité de placer plusieurs champs sur la même ligne.',
  },
  {
    id: 'suggesterfy',
    name: 'Deanna Bugalski',
    position: 'Founder and CEO, Suggesterfy',
    comment:
      'Je cherchais depuis longtemps un produit pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé de nombreux logiciels et beaucoup étaient difficiles à utiliser et longs à prendre en main. Formester, lui, a été très simple à configurer, et l’utilisation est fluide ! Je le recommande vivement !',
  },
  {
    id: 'platform-1',
    name: 'Karthik B.',
    position: 'G2 · Social Media Manager · B2C, SaaS, EdTech',
    comment:
      'Formester offre une foule de fonctionnalités, et mon développeur adore l’utiliser pour l’intégrer à différentes pages marketing. La création en glisser-déposer est rapide et facile. J’ai pu retirer la marque de l’outil, contrairement à Typeform, qui l’affiche même dans ses offres payantes. Leur support est au top.',
  },
]

const relatedIntegrations = [
  {
    id: 607,
    name: 'Pipedrive',
    description: 'Envoyez les réponses vers Pipedrive sous forme de personnes et d’affaires liées.',
    link: lp('/integrations/pipedrive/'),
  },
  {
    id: 601,
    name: 'HubSpot CRM',
    description: 'Envoyez instantanément vos nouveaux leads vers HubSpot CRM.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 602,
    name: 'Google Sheets',
    description: 'Synchronisez chaque envoi de formulaire avec Google Sheets en temps réel.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 603,
    name: 'Slack',
    description: 'Recevez une notification Slack instantanée à chaque nouvel envoi.',
    link: lp('/integrations/slack/'),
  },
  {
    id: 604,
    name: 'Zapier',
    description: 'Connectez vos formulaires à plus de 8 000 applis avec Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 606,
    name: 'Webhook',
    description: 'Envoyez instantanément les données de vos formulaires vers n’importe quel outil avec les webhooks.',
    link: lp('/integrations/webhook/'),
  },
]

const faqTitle = [
  {
    id: 6108,
    text: 'Questions fréquentes sur l’intégration de formulaires Mailchimp',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]

const faqs = [
  {
    id: 4101,
    header: 'Qu’est-ce qu’une intégration de formulaire Mailchimp ?',
    body: 'Une intégration de formulaire Mailchimp relie un créateur de formulaires à une audience Mailchimp. Avec Formester, chaque envoi peut automatiquement ajouter un contact ou en mettre un à jour, associer les réponses aux champs de l’audience, appliquer des tags et lancer un abonnement immédiat ou un double opt-in.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4102,
    header: 'Comment connecter un formulaire à Mailchimp ?',
    body: 'Ouvrez votre formulaire dans Formester, allez dans Automatiser → Intégrations → Mailchimp et connectez votre compte Mailchimp. Choisissez une audience et le champ e-mail, associez les champs facultatifs, ajoutez des tags, sélectionnez un mode d’opt-in, puis enregistrez.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4103,
    header: 'Mailchimp propose-t-il des formulaires ?',
    body: 'Mailchimp inclut des formulaires d’inscription basiques. Formester vous donne un créateur de formulaires complet pour vos formulaires de contact, formulaires de leads, sondages, quiz et formulaires en plusieurs étapes, puis envoie automatiquement les coordonnées à votre audience Mailchimp.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4104,
    header: 'Puis-je associer des champs personnalisés à Mailchimp ?',
    body: 'Oui. Choisissez la question du formulaire qui contient l’adresse e-mail du contact, puis associez les réponses compatibles (nom, téléphone, entreprise, date d’anniversaire, adresse, etc.) aux champs de votre audience Mailchimp.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4105,
    header: 'Puis-je ajouter des tags aux contacts Mailchimp ?',
    body: 'Oui. Sélectionnez un ou plusieurs tags Mailchimp existants lors de la configuration. Formester les applique à chaque contact synchronisé par cette intégration : vos abonnés arrivent prêts pour la segmentation et les campagnes.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4106,
    header: 'L’intégration prend-elle en charge le double opt-in ?',
    body: 'Oui. Choisissez le double opt-in pour que Mailchimp envoie un e-mail de confirmation avant d’abonner le contact, ou l’abonnement immédiat quand il correspond à votre façon de recueillir le consentement.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4107,
    header: 'Les contacts Mailchimp existants seront-ils dupliqués ?',
    body: 'Non. Formester utilise l’adresse e-mail envoyée pour ajouter ou mettre à jour le membre de l’audience Mailchimp. Un contact existant est mis à jour, sans réabonner à son insu une personne qui s’était désabonnée.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4108,
    header: 'Puis-je synchroniser des envois existants avec Mailchimp ?',
    body: 'Oui. Activez « Synchroniser les envois existants » lors de la configuration de l’intégration, ou lancez « Synchroniser maintenant » plus tard. Un rattrapage manuel peut synchroniser les 10 000 derniers envois éligibles au maximum.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4109,
    header: 'Comment connecter Typeform ou Google Forms à Mailchimp ?',
    body: 'Typeform a une connexion native à Mailchimp : ouvrez l’onglet Connect, choisissez Mailchimp, autorisez votre compte, sélectionnez une audience et associez les questions aux champs de l’audience. Google Forms n’a pas d’option Mailchimp : vous connectez la feuille Google Sheets liée avec Zapier, un Apps Script ou un module complémentaire. Si vous créez plutôt le formulaire dans Formester, allez dans Automatiser → Intégrations → Mailchimp et connectez-vous avec OAuth.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4110,
    header: 'Formester ou Typeform pour Mailchimp ?',
    body: 'Les deux se connectent à Mailchimp sans Zapier, associent les réponses aux champs de l’audience et prennent en charge les tags. Dans Formester, vous sélectionnez un ou plusieurs tags appliqués à chaque contact, vous choisissez l’abonnement immédiat ou le double opt-in, et vous pouvez synchroniser les envois existants. Typeform peut aussi ajouter des tags selon les réponses aux questions à choix, et sa page d’aide sur Mailchimp ne décrit pas de réglage de double opt-in.',
    body_markdown: '',
    list: [],
  },
  {
    id: 4111,
    header: 'Puis-je utiliser Mailchimp avec un formulaire de contact ?',
    body: 'Oui. Créez un formulaire de contact avec une question e-mail, connectez Mailchimp dans les intégrations du formulaire et associez l’e-mail et le nom à votre audience. Ajoutez un tag à ces contacts pour les distinguer des abonnés à la newsletter, et prévenez les gens dans le formulaire qu’ils recevront des e-mails.',
    body_markdown: '',
    list: [],
  },
]

const ctaButtons = [
  {
    id: 2103,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  { id: 2104, link: lp('/pricing/'), text: 'Voir les tarifs', type: 'White', showArrow: false },
]

useLocalizedHead()
useHead({
  title: pageTitle,
  link: [{ hid: 'canonical', rel: 'canonical', href: pageUrl }],
  meta: [
    { property: 'article:modified_time', content: '2026-10-23T00:00:00.000Z' },
    { hid: 'description', name: 'description', content: pageDescription },
    {
      hid: 'keywords',
      name: 'keywords',
      content:
        'formulaire Mailchimp, intégration Mailchimp, formulaire de contact Mailchimp, connecter un formulaire à Mailchimp, Formester Mailchimp',
    },
    { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: pageUrl },
    { hid: 'og:title', property: 'og:title', content: pageTitle },
    { hid: 'og:description', property: 'og:description', content: pageDescription },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'og:image:alt', property: 'og:image:alt', content: 'Intégration de formulaires Mailchimp de Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:url', name: 'twitter:url', content: pageUrl },
    { hid: 'twitter:title', name: 'twitter:title', content: pageTitle },
    { hid: 'twitter:description', name: 'twitter:description', content: pageDescription },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Intégration de formulaires Mailchimp de Formester',
    },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqs.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'HowTo',
    name: 'Comment connecter un formulaire à Mailchimp avec Formester',
    description:
      'Connectez un formulaire Formester à une audience Mailchimp, associez les champs et envoyez les réponses automatiquement.',
    step: setupSteps.map((step, index) => ({
      '@type': 'HowToStep',
      position: index + 1,
      name: step.title,
      text: step.description,
      url: `${pageUrl}#setup`,
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
      { '@type': 'ListItem', position: 2, name: 'Intégrations', item: 'https://formester.com/fr/integrations/' },
      { '@type': 'ListItem', position: 3, name: 'Mailchimp', item: pageUrl },
    ],
  },
])
</script>

<style scoped src="../../assets/css/pages/mailchimp.css"></style>
