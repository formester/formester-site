<template>
  <div>
    <HeroV2
      description="Créez un formulaire de paiement Stripe pour vendre des produits, prendre des réservations et collecter des dons. Stripe traite le paiement en toute sécurité ; vous n’avez qu’à publier le formulaire."
      trustText="✓ Paiement Stripe sécurisé · ✓ Totaux dynamiques avec calculs · ✓ Plusieurs devises"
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
      :label="`Plus de ${TEAM_COUNT} équipes dans le monde nous font confiance`"
      :showTrustBadges="false"
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Pourquoi les connecter"
      description="Aucune page de paiement à créer : tout se passe dans le formulaire."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Comment ça marche"
      heading="Configurez vos paiements Stripe en 3 étapes"
      description="Ajoutez l’intégration, connectez-vous, placez le champ de paiement et commencez à encaisser."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <TestimonialWall
      description="De vrais avis publiés sur G2, Trustpilot, Product Hunt et Capterra."
      showG2
      showTrustpilot
      showProductHunt
      showCapterra
      :title="c4_title"
      :pickedReviews="c4_pickedReviews"
      :excludedReviews="c4_excludedReviews"
      class="page-component-item"
    />

    <IntegrationsGrid
      title="Découvrir d’autres intégrations"
      :integrations="c5_integrations"
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Gratuit pour commencer"
      heading="Commencez à encaisser avec vos formulaires"
      description="Connectez Stripe et transformez n’importe quel formulaire en page de paiement : bons de commande, réservations, dons et plus encore."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import IntegrationsGrid from '@/components/integrations/IntegrationsGrid.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialWall from '@/components/v2/TestimonialWall.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle>.iw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .iw *{box-sizing:border-box;} .iw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .iw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .iw__logo img{width:30px;height:30px;object-fit:contain;} .iw__flow{display:flex;align-items:center;gap:5px;} .iw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:iwd 1.6s linear infinite;} .iw__dot:nth-child(2){animation-delay:.2s}.iw__dot:nth-child(3){animation-delay:.4s} @keyframes iwd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .iw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .iw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .iw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .iw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} @keyframes iwnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} @media(max-width:600px){.iw__toast{right:-4px !important;bottom:-30px !important;}} .iw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:iwnew 5s ease-in-out infinite;} .iw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .iw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} .iw__anim{animation:iwnew 5s ease-in-out infinite;}\u003C/style><div class='iw'><div class='iw__pair'><span class='iw__logo'><img src='/formester-icon.svg' alt='Formester'/></span><span class='iw__flow'><span class='iw__dot'></span><span class='iw__dot'></span><span class='iw__dot'></span></span><span class='iw__logo'><img src='/integrations/stripe.svg' alt=''/></span></div><div class='iw__win'><div class='iw__bar'><span class='iw__cdot' style='background:#ff6058'></span><span class='iw__cdot' style='background:#ffbd2e'></span><span class='iw__cdot' style='background:#27c93f'></span><span class='iw__title'>Paiement · Stripe</span></div><div style='padding:14px;text-align:center;'><div class='iw__anim' style='display:inline-flex;align-items:center;justify-content:center;width:38px;height:38px;border-radius:50%;background:#ecfdf3;margin-bottom:8px;'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='#11c15b' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></div><div style='font-size:13px;font-weight:700;color:#101828;'>Paiement réussi</div><div style='font-size:20px;font-weight:700;color:#101828;margin:4px 0 8px;'>49,00 $</div><div style='border-top:1px solid #f2f4f7;'><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Article</span><span style='color:#101828;font-weight:500;text-align:right;'>Billet VIP × 1</span></div><div style='display:flex;justify-content:space-between;gap:10px;padding:8px 14px;border-bottom:1px solid #f2f4f7;font-size:11px;'><span style='color:#697586;'>Moyen de paiement</span><span style='color:#101828;font-weight:500;text-align:right;'>Carte •••• 4242 · Stripe</span></div></div></div></div><div class='iw__toast'><span class='iw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Paiement encaissé<small>à l’instant · 49,00 $</small></span></div></div></div>"
const c0_title = [
  {
    id: 5247,
    text: 'Encaissez des paiements dans vos formulaires avec ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5248,
    text: 'Stripe',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1842,
    link: 'https://help.formester.com/en/article/stripe-1nl4445/',
    text: 'Lire le guide (en anglais)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1843,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 180,
  text: 'Stripe',
  tag: 'Intégrations',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5245,
    text: 'Du formulaire à la ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5243,
    text: 'commande payée',
    highlight: true,
    color: '#475467',
    bold: false,
  },
  {
    id: 5242,
    text: ' en une seule étape',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 916,
    tag: 'Ventes',
    tagColor: 'violet',
    title: 'Vendez directement dans vos formulaires',
    body: 'Bons de commande, inscriptions et formulaires de don encaissent le paiement au moment de l’envoi, sans redirection vers une boutique séparée.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 915,
    tag: 'Flexibilité',
    tagColor: 'blue',
    title: 'Des totaux dynamiques',
    body: 'Associez le champ de paiement à des champs de calcul : le montant s’adapte aux quantités, aux options et aux suppléments.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 918,
    tag: 'Devises',
    tagColor: 'green',
    title: 'USD, EUR, CAD et d’autres',
    body: 'Encaissez dans la devise attendue par vos clients, avec un bouton de paiement personnalisable.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 917,
    tag: 'Sécurité',
    tagColor: 'amber',
    title: 'La sécurité de Stripe',
    body: 'Les données de carte vont directement à la passerelle de Stripe, conforme à la norme PCI : elles ne passent jamais par les données de votre formulaire.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 344,
    title: 'Ajoutez Stripe depuis l’onglet Paiement',
    description:
      'Depuis votre tableau de bord, ouvrez Intégrations → Paiement, trouvez Stripe et cliquez sur « Ajouter une intégration ».',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>E-mail</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Paiement</span><span>CRM</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/stripe.svg' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Stripe</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Acceptez les paiements par carte en toute sécurité avec la plateforme de paiement fiable et évolutive de Stripe.</div><div style='display:flex;justify-content:flex-end;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#6434d0;font-weight:700;'>+ Ajouter une intégration</span></div></div></div></div>",
    image: null,
  },
  {
    id: 343,
    title: 'Connectez votre compte Stripe',
    description:
      'Connectez-vous à votre compte Stripe pour le relier. Assurez-vous qu’il est vérifié pour que les virements fonctionnent.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:12px 14px;'><div style='display:flex;align-items:center;gap:8px;'><img src='/integrations/stripe.svg' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Stripe</span><span style='margin-left:auto;font-size:9.5px;font-weight:700;color:#11c15b;border:1px solid #a6f4c5;border-radius:999px;padding:3px 10px;line-height:1;'>Connexion réussie</span></div><div style='font-size:10px;color:#697586;margin-top:8px;'>E-mail du compte : <b style='color:#101828;'>vous@votreentreprise.com</b></div></div></div></div>",
    image: null,
  },
  {
    id: 342,
    title: 'Ajoutez le champ de paiement, publiez et testez',
    description:
      'Ajoutez un champ de calcul pour le total, placez l’élément de paiement Stripe en y faisant référence avec @, puis effectuez une transaction en mode test avant la mise en ligne.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;'>Champ de paiement Stripe</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Montant</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>@total_commande</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Devise</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#101828;display:flex;justify-content:space-between;align-items:center;'>USD<span style='font-size:8px;color:#697586;'>&#9662;</span></div><div style='font-size:10.5px;font-weight:700;color:#101828;margin:8px 0 4px;'>Texte du bouton</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>Payer maintenant</div><div style='margin-top:11px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Enregistrer</span></div></div></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 5244,
    text: 'Ce que les équipes disent de Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c4_pickedReviews = []
const c4_excludedReviews = []
const c5_integrations = [
  {
    id: 300,
    name: 'PayPal',
    description: 'Acceptez les paiements PayPal directement dans vos formulaires.',
    link: lp('/integrations/paypal/'),
  },
  {
    id: 301,
    name: 'Authorize.net',
    description: 'Acceptez les paiements par carte via la page de paiement hébergée d’Authorize.net.',
    link: lp('/integrations/authorize-net/'),
  },
  {
    id: 302,
    name: 'Google Sheets',
    description: 'Synchronisez chaque envoi de formulaire avec Google Sheets en temps réel.',
    link: lp('/integrations/google-sheets/'),
  },
  {
    id: 304,
    name: 'HubSpot CRM',
    description: 'Envoyez instantanément vos nouveaux leads vers HubSpot CRM.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 303,
    name: 'Zapier',
    description: 'Connectez vos formulaires à plus de 8 000 applis avec Zapier.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 305,
    name: 'Slack',
    description: 'Recevez une notification Slack instantanée à chaque nouvel envoi.',
    link: lp('/integrations/slack/'),
  },
]
const c6_title = [
  {
    id: 5246,
    text: 'Questions fréquentes sur l’intégration Stripe',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2817,
    header: 'À quoi sert l’intégration Stripe ?',
    body: 'Elle ajoute une étape de paiement Stripe sécurisée à votre formulaire : vous encaissez des paiements pour des produits, des services, des dons ou des inscriptions au moment de l’envoi.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2814,
    header: 'Comment ajouter un paiement Stripe à un formulaire ?',
    body: 'Ajoutez Stripe depuis Intégrations → Paiement et connectez-vous à votre compte. Ajoutez ensuite un champ de calcul pour le total, placez l’élément de paiement Stripe relié avec @, choisissez une devise et publiez.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2813,
    header: 'Le montant peut-il changer selon les réponses ?',
    body: 'Oui. Reliez le montant du paiement à un champ de calcul : il s’adapte dynamiquement aux quantités, aux articles choisis ou aux options.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2815,
    header: 'Quelles devises sont prises en charge ?',
    body: 'Vous pouvez encaisser en USD, CAD, EUR et dans d’autres grandes devises, à choisir pour chaque champ de paiement.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2816,
    header: 'Comment tester avant la mise en ligne ?',
    body: 'Utilisez le mode test de Stripe pour effectuer des transactions d’essai et vérifier vos calculs avec différentes combinaisons d’articles avant d’activer les paiements réels.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2818,
    header: 'Qu’est-ce que Formester ?',
    body: 'Formester est un créateur de formulaires en ligne pour concevoir des formulaires, des sondages et des quiz, en glisser-déposer ou avec l’IA. Il se connecte aux outils que votre équipe utilise déjà (Google Sheets, Slack, HubSpot, Zapier et d’autres) : les données de vos formulaires arrivent là où vous en avez besoin.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1840,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1841,
    link: lp('/pricing/'),
    text: 'Voir les tarifs',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Formulaire de paiement Stripe : intégration | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/fr/formulaire-de-paiement-stripe/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-14T15:17:12.576Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Encaissez des paiements Stripe sécurisés dans vos formulaires. Totaux dynamiques, plusieurs devises, checkout personnalisable, prêt en quelques minutes.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formulaire de paiement Stripe : intégration | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/fr/formulaire-de-paiement-stripe/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formulaire de paiement Stripe : intégration | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Encaissez des paiements Stripe sécurisés dans vos formulaires. Totaux dynamiques, plusieurs devises, checkout personnalisable, prêt en quelques minutes.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Intégration Stripe de Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/fr/formulaire-de-paiement-stripe/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formulaire de paiement Stripe : intégration | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Encaissez des paiements Stripe sécurisés dans vos formulaires. Totaux dynamiques, plusieurs devises, checkout personnalisable, prêt en quelques minutes.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Intégration Stripe de Formester',
    },
    {
      hid: 'twitter:card',
      name: 'twitter:card',
      content: 'summary_large_image',
    },
    {
      hid: 'apple-mobile-web-app-title',
      name: 'apple-mobile-web-app-title',
      content: 'Formester',
    },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'formulaire de paiement Stripe',
        'paiement Stripe',
        'encaisser des paiements formulaire en ligne',
        'Formester Stripe',
      ],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: c6_faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
      { '@type': 'ListItem', position: 2, name: 'Intégrations', item: 'https://formester.com/fr/integrations/' },
      {
        '@type': 'ListItem',
        position: 3,
        name: 'Stripe',
        item: 'https://formester.com/fr/formulaire-de-paiement-stripe/',
      },
    ],
  },
])
</script>
