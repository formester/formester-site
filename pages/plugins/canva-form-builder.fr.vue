<template>
  <div>
    <HeroV2
      description="Créez un formulaire Canva : personnalisez et intégrez de puissants formulaires à votre site Canva en quelques minutes. Sans code. Collectez des contacts, des avis et des paiements en toute sécurité avec Formester."
      :trustText="`✓ Offre gratuite · ✓ Limites d’envois plus élevées · ✓ Plus de ${USER_COUNT} utilisateurs nous font confiance`"
      blobColorA="#f5eeff"
      blobColorB="#f1ebff"
      blobColorC="#f4efff"
      :mockupHtml="c0_mockupHtml"
      layout="split"
      :title="c0_title"
      :buttons="c0_buttons"
      :badge="c0_badge"
      :tabCardContent="c0_tabCardContent"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Plus de ${TEAM_COUNT} équipes nous font confiance pour collecter des données sur le web`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Pourquoi Formester pour Canva</span>
                <h2>Pourquoi choisir notre plugin de formulaire Canva ?</h2>
              </div>
              <div class="fpl-grid fpl-grid--3">
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <circle cx="9" cy="6" r="1" />
                      <circle cx="9" cy="12" r="1" />
                      <circle cx="9" cy="18" r="1" />
                      <circle cx="15" cy="6" r="1" />
                      <circle cx="15" cy="12" r="1" />
                      <circle cx="15" cy="18" r="1" /></svg
                  ></span>
                  <h4>Créez des formulaires à remplir</h4>
                  <p>
                    Ajoutez facilement des formulaires interactifs et à remplir à votre site Canva, sans écrire de code.
                    Personnalisez les couleurs, les polices, les mises en page et les champs pour qu’ils reflètent
                    parfaitement votre marque.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <rect x="3" y="3" width="7" height="7" rx="1" />
                      <rect x="14" y="3" width="7" height="7" rx="1" />
                      <rect x="3" y="14" width="7" height="7" rx="1" />
                      <rect x="14" y="14" width="7" height="7" rx="1" /></svg
                  ></span>
                  <h4>Modèles prêts à l’emploi</h4>
                  <p>
                    Gagnez du temps avec des modèles de formulaire prêts pour Canva ! Choisissez parmi des formulaires
                    de contact, des formulaires d’avis, des formulaires d’inscription, des inscriptions à des
                    événements, et plus encore.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" /></svg
                  ></span>
                  <h4>Intégration simple</h4>
                  <p>
                    Intégrer un formulaire dans Canva est très simple ! Copiez le code d’intégration depuis Formester et
                    collez-le dans votre site Canva.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section fpl-section--grey" id="how">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Comment ça marche</span>
                <h2>Comment ajouter un formulaire à votre site Canva en quelques minutes</h2>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">1</span>
                  <h3>Créez un formulaire dans Formester</h3>
                  <p>
                    Utilisez le créateur de formulaire par glisser-déposer de Formester ou le
                    <a :href="lp('/ai-form-generator/')">générateur de formulaire IA</a> pour concevoir votre formulaire
                    en quelques minutes. Choisissez parmi des
                    <a :href="lp('/templates/')">modèles prêts à l’emploi (en anglais)</a> ou créez un formulaire sur
                    mesure à partir de zéro.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_997_615467a3c6.svg"
                    alt="Créer un formulaire dans Formester"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">2</span>
                  <h3>Adaptez-le à votre site Canva</h3>
                  <p>
                    Ajustez les mises en page, les couleurs et les polices pour que le formulaire s’intègre parfaitement
                    à votre site Canva. Ajoutez des fonctions avancées comme la logique conditionnelle, les formulaires
                    en plusieurs étapes et l’<a :href="lp('/features/file-upload-forms/')"
                      >import de fichiers (en anglais)</a
                    >.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_1002_00ffc80a3e.svg"
                    alt="Adapter le formulaire à votre site Canva"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">3</span>
                  <h3>Intégrez le formulaire dans Canva</h3>
                  <p>
                    Une fois votre formulaire prêt, ouvrez <strong>Applications Canva</strong> et recherchez
                    <strong>Formester</strong>. Copiez l’URL de votre formulaire depuis Formester, collez-la dans le
                    plugin, puis sélectionnez <strong>Ajouter au design</strong>. Votre formulaire est immédiatement
                    intégré à votre site Canva.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/1_7b50914059.svg"
                    alt="Intégrer le formulaire dans Canva"
                  />
                </div>
              </div>
              <div class="fpl-fs-row">
                <div class="fpl-fs-body">
                  <span class="fpl-num">4</span>
                  <h3>Collectez les réponses et analysez les données</h3>
                  <p>
                    Commencez à recevoir des envois en temps réel ! Suivez les réponses avec les
                    <a :href="lp('/features/form-analytics/')">statistiques de formulaire intégrées (en anglais)</a> de
                    Formester. Connectez vos formulaires à Google Sheets pour organiser et exploiter facilement vos
                    données.
                  </p>
                </div>
                <div class="fpl-fs-media">
                  <img
                    src="https://formester-strapi.s3.ap-south-1.amazonaws.com/Component_1004_26e69201de.svg"
                    alt="Collecter les réponses et analyser les données"
                  />
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <section class="page-component-item">
      <div class="raw-html-content">
        <div class="fpl">
          <section class="fpl-section">
            <div class="fpl-container">
              <div class="fpl-head">
                <span class="fpl-eyebrow">Fonctions avancées</span>
                <h2>Les fonctions avancées de notre créateur de formulaire Canva</h2>
              </div>
              <div class="fpl-grid">
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <rect x="2" y="5" width="20" height="14" rx="2" />
                      <path d="M2 10h20" /></svg
                  ></span>
                  <h4>Encaissement sécurisé des paiements</h4>
                  <p>
                    Transformez vos formulaires Canva en bons de commande, pages de dons ou formulaires d’inscription en
                    acceptant des
                    <a :href="lp('/features/online-payments/')">paiements sécurisés par PayPal et Stripe (en anglais)</a
                    >. Aucune configuration supplémentaire : activez les paiements et commencez à encaisser.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M18 8a6 6 0 0 0-12 0c0 7-3 9-3 9h18s-3-2-3-9" />
                      <path d="M13.7 21a2 2 0 0 1-3.4 0" /></svg
                  ></span>
                  <h4>E-mails de réponse automatique</h4>
                  <p>
                    Envoyez automatiquement un e-mail de confirmation aux personnes qui remplissent un formulaire, grâce
                    à la
                    <a :href="lp('/features/autoresponder-email/')">réponse automatique par e-mail (en anglais)</a>.
                    Vous pouvez personnaliser ces e-mails avec des messages sur mesure, des pièces jointes ou des
                    consignes de suivi.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" /></svg
                  ></span>
                  <h4>Protection contre le spam et les robots</h4>
                  <p>
                    Protégez vos formulaires du spam et des faux envois avec reCAPTCHA, Turnstile et une
                    <a :href="lp('/features/spam-protection/')">protection avancée contre le spam (en anglais)</a>. Ne
                    recevez que de vraies réponses, sans effort.
                  </p>
                </div>
                <div class="fpl-card">
                  <span class="fpl-ic"
                    ><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8">
                      <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
                      <path d="M14 2v6h6" /></svg
                  ></span>
                  <h4>Formulaires conformes au RGPD</h4>
                  <p>
                    Gardez les données de vos utilisateurs en sécurité et respectez les règles de confidentialité.
                    Formester s’assure que vos formulaires répondent aux exigences du RGPD, pour que vous puissiez
                    collecter des informations en toute confiance.
                  </p>
                </div>
              </div>
            </div>
          </section>
        </div>
      </div>
    </section>

    <TestimonialWall
      description="De vrais avis d’équipes qui utilisent Formester pour collecter des données sur leurs sites et leurs applications."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c5_title"
      :pickedReviews="c5_pickedReviews"
      :excludedReviews="c5_excludedReviews"
      class="page-component-item"
    />

    <IntegrationsGrid title="Découvrez d’autres plugins" :integrations="c6_integrations" class="page-component-item" />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Gratuit pour commencer"
      heading="Ajoutez des formulaires à votre site Canva dès aujourd’hui"
      description="Créez votre premier formulaire, intégrez-le à votre site Canva et commencez à collecter des contacts et des paiements avec l’offre gratuite."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT, TEAM_COUNT } from '@/constants/userCount.fr'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const PAGE_URL = 'https://formester.com/fr/formulaire-canva/'
const TITLE = 'Formulaire Canva en ligne pour votre site | Formester'
const DESCRIPTION =
  'Créez un formulaire Canva et intégrez-le à votre site Canva. Sans code, sécurisé, conforme au RGPD. Commencez gratuitement dès aujourd’hui.'
const META_IMAGE = 'https://formester.com/formester-logo-meta-image.png'
const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'

const c0_mockupHtml =
  '<img src="https://formester-strapi.s3.ap-south-1.amazonaws.com/an_illustration_of_formester_s_form_plugin_for_canva_website_201e30c38c.svg" alt="Plugin de formulaire Formester pour un site Canva" style="width:100%;max-width:480px;height:auto;display:block;margin:0 auto"/>'
const c0_title = [
  {
    id: 5278,
    text: 'Formulaire Canva en ligne pour des sites ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5279,
    text: 'qui convertissent',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1864,
    link: SIGN_UP_URL,
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1865,
    link: '#how',
    text: 'Voir comment ça marche',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 184,
  text: 'Canva',
  tag: 'Plugins',
  link: lp('/plugins/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c5_title = [
  {
    id: 5274,
    text: 'Apprécié par les créateurs de ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5275,
    text: 'sites Canva',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_pickedReviews = []
const c5_excludedReviews = []
const c6_integrations = [
  {
    id: 324,
    name: 'WordPress',
    description: 'Intégrez des formulaires à votre site WordPress',
    link: lp('/plugins/wordpress/'),
  },
  {
    id: 325,
    name: 'Shopify',
    description: 'Ajoutez des formulaires à votre boutique Shopify',
    link: lp('/plugins/shopify-form-builder/'),
  },
  {
    id: 326,
    name: 'Wix',
    description: 'Placez des formulaires sur votre site Wix',
    link: lp('/plugins/wix-forms/'),
  },
]
const c7_title = [
  {
    id: 5276,
    text: 'FAQ du créateur de ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5277,
    text: 'formulaire Canva',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const faqs = [
  {
    id: 2838,
    header: 'Puis-je créer des formulaires interactifs dans Canva avec Formester ?',
    body: 'Oui. Avec le créateur de formulaire Canva de Formester, vous pouvez créer des formulaires interactifs et à remplir pour votre site Canva, sans écrire de code. La mise en place ne prend que quelques minutes.',
  },
  {
    id: 2839,
    header: 'Comment connecter mes formulaires Canva à Google Sheets ?',
    body: 'Vous pouvez connecter vos formulaires Canva à Google Sheets grâce aux intégrations de Formester. Une fois l’intégration activée, tous les envois sont enregistrés automatiquement dans votre feuille de calcul.',
  },
  {
    id: 2842,
    header: 'Formester permet-il l’import de fichiers dans les formulaires Canva ?',
    body: 'Oui. Vos visiteurs peuvent importer des fichiers, comme des images, des CV et des PDF, directement depuis vos formulaires Canva avec Formester.',
  },
  {
    id: 2840,
    header: 'Les formulaires Canva de Formester sont-ils adaptés aux mobiles ?',
    body: 'Oui. Tous les formulaires créés avec notre créateur de formulaire Canva en ligne fonctionnent parfaitement sur ordinateur, tablette et mobile.',
  },
  {
    id: 2841,
    header: 'Faut-il savoir coder pour ajouter un formulaire à mon site Canva ?',
    body: 'Non. Vous créez votre formulaire, copiez le code d’intégration et le collez dans votre site Canva. Aucune compétence technique n’est nécessaire.',
  },
  {
    id: 2843,
    header: 'Comment Formester empêche-t-il le spam dans les formulaires Canva ?',
    body: 'Formester protège vos formulaires Canva avec des outils intégrés comme reCAPTCHA et Turnstile, qui bloquent les robots et réduisent les envois indésirables.',
  },
]
const c7_faqList = faqs.map((faq) => ({ ...faq, body_markdown: faq.body, list: [] }))
const c8_buttons = [
  {
    id: 1863,
    link: SIGN_UP_URL,
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1862,
    link: lp('/pricing/'),
    text: 'Voir les tarifs',
    type: 'Secondary',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [{ hid: 'canonical', rel: 'canonical', href: PAGE_URL }],
  meta: [
    { property: 'article:modified_time', content: '2026-06-17T07:13:42.177Z' },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: META_IMAGE },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Créateur de formulaire Canva Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: META_IMAGE },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Créateur de formulaire Canva Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    { hid: 'image', name: 'image', property: 'og:image', content: META_IMAGE },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'formulaire Canva',
        'créer un formulaire Canva',
        'intégrer un formulaire dans Canva',
        'formulaire site Canva',
        'formulaire sans code',
      ],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    type: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'FAQPage',
      mainEntity: faqs.map((faq) => ({
        '@type': 'Question',
        name: faq.header,
        acceptedAnswer: { '@type': 'Answer', text: faq.body },
      })),
    }),
  },
  {
    '@context': 'https://schema.org',
    type: JSON.stringify({
      '@context': 'https://schema.org',
      '@type': 'BreadcrumbList',
      itemListElement: [
        { '@type': 'ListItem', position: 1, name: 'Plugins', item: 'https://formester.com/plugins/' },
        { '@type': 'ListItem', position: 2, name: 'Canva', item: PAGE_URL },
      ],
    }),
  },
])
</script>

<style scoped src="../../assets/css/pages/canva-form-builder.css"></style>
