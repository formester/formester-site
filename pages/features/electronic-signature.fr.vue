<template>
  <div>
    <HeroV2
      description="Ajoutez un champ de signature à n’importe quel formulaire et recueillez une signature électronique gratuite juridiquement valable avec chaque envoi. Idéal pour les contrats, les accords, les consentements et les validations."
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
      label="Utilisé par de grandes organisations"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CalloutDiagram
      eyebrow="Anatomie"
      description="Une signature sur un formulaire Formester est plus qu’une image : chacune est enregistrée avec les informations qui la rendent valable et traçable."
      :mockHtml="c2_mockHtml"
      :title="c2_title"
      :pins="c2_pins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Pourquoi les équipes l’utilisent"
      description="Recueillez les signatures avec l’envoi du formulaire : plus besoin d’imprimer, de scanner ni de relancer pour une signature manuscrite."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Comment ça marche"
      heading="Recueillez des signatures électroniques en trois étapes"
      description="Ajoutez le champ, publiez le formulaire et laissez les notifications venir à vous."
      background="#f9fafb"
      :steps="c4_steps"
      :buttons="c4_buttons"
      class="page-component-item"
    />

    <CardGrid eyebrow="Cas d’usage" columns="4" :title="c5_title" :cards="c5_cards" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      :heading="c6_heading"
      :testimonials="c6_testimonials"
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Gratuit pour commencer"
      heading="Commencez à recueillir des signatures sur vos formulaires"
      description="Ajoutez le champ Signature, publiez, et recueillez des signatures électroniques juridiquement valables avec chaque envoi."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CalloutDiagram from '@/components/v2/CalloutDiagram.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_mockupHtml =
  "<div style='max-width:540px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Contrat de prestation</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Nom complet</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 13px;box-shadow:0 0 0 4px #f0ebfa;'><div style='font-size:12px;color:#475467;margin-bottom:6px;display:flex;justify-content:space-between;align-items:center;'><span>Signature</span><span style='font-size:10px;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;'>Signez ici</span></div><div style='background:#fbfaff;border:1px dashed #d6c9f5;border-radius:8px;height:54px;display:flex;align-items:center;justify-content:center;'>\u003Cstyle>@import url('https://fonts.googleapis.com/css2?family=Sacramento&display=swap');\u003C/style><span style='font-family:Sacramento,\"Segoe Script\",\"Brush Script MT\",cursive;font-size:42px;color:#15132b;line-height:1;display:inline-block;transform:rotate(-3deg);'>Jordan Lee</span></div></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>Envoyer et signer</div></div></div>"
const c0_title = [
  {
    id: 4702,
    text: 'Signature électronique gratuite ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4703,
    text: 'directement sur votre formulaire',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1535,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1534,
    link: 'https://youtu.be/HilFL6niZzk',
    text: 'Voir la démo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 80,
  text: 'Signature électronique',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_mockHtml =
  "<div style='max-width:380px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.1);overflow:hidden;'><div style='display:flex;align-items:center;justify-content:space-between;padding:11px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='font-size:12px;font-weight:600;color:#101828;'>Contrat de prestation</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;'>Signé</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:13px;'><div><div style='font-size:11px;color:#697586;margin-bottom:6px;'>Signature</div><div style='background:#fbfaff;border:1px solid #eee9fb;border-radius:8px;height:50px;display:flex;align-items:center;justify-content:center;'>\u003Cstyle>@import url('https://fonts.googleapis.com/css2?family=Sacramento&display=swap');\u003C/style><span style='font-family:Sacramento,\"Segoe Script\",\"Brush Script MT\",cursive;font-size:36px;color:#15132b;line-height:1;display:inline-block;transform:rotate(-3deg);'>Jordan Lee</span></div></div><div style='display:flex;align-items:center;gap:9px;'><span style='width:28px;height:28px;border-radius:50%;background:#6434d0;color:#fff;font-size:11px;font-weight:700;display:inline-flex;align-items:center;justify-content:center;'>JL</span><div><div style='font-size:12.5px;font-weight:600;color:#101828;'>Jordan Lee</div><div style='font-size:11px;color:#697586;'>jordan@acme.co</div></div></div><div style='display:flex;align-items:center;justify-content:space-between;border-top:1px solid #f2f4f7;padding-top:11px;'><span style='font-size:11.5px;color:#697586;'>Signé le 12 juin 2026 · 14:14</span><span style='display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#027a48;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg>Juridiquement valable</span></div></div></div>"
const c2_title = [
  {
    id: 4698,
    text: 'Ce que chaque envoi signé',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4697,
    text: 'enregistre',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_pins = [
  {
    id: 70,
    label: 'La signature',
    body: 'Dessinée à la souris, au pavé tactile ou au doigt, ou saisie au clavier, et enregistrée avec l’envoi.',
  },
  {
    id: 69,
    label: 'Identité du signataire',
    body: 'Le nom et l’adresse e-mail du signataire sont enregistrés avec chaque signature.',
  },
  {
    id: 72,
    label: 'Horodatage',
    body: 'La date et l’heure exactes de la signature du document sont enregistrées automatiquement.',
  },
  {
    id: 71,
    label: 'Sécurisé et valable',
    body: 'Chiffrée et juridiquement contraignante, pour que contrats et consentements restent solides par la suite.',
  },
]
const c3_title = [
  {
    id: 4696,
    text: 'Plus rapide et plus sûr que',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4695,
    text: 'la signature papier',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 527,
    tag: 'Rapidité',
    tagColor: 'violet',
    title: 'Signez et envoyez en une seule étape',
    body: 'Ajoutez un champ de signature électronique à n’importe quel formulaire et recueillez la signature avec chaque envoi, sans aller-retour supplémentaire.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 529,
    tag: 'Sécurité',
    tagColor: 'green',
    title: 'Chiffrée et juridiquement contraignante',
    body: 'Les signatures sont chiffrées et juridiquement valables, et bien plus difficiles à falsifier ou à perdre qu’un formulaire papier.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 528,
    tag: 'Mobile',
    tagColor: 'blue',
    title: 'Signez sur n’importe quel appareil',
    body: 'Vos signataires signent à la souris, au pavé tactile ou au doigt, sur téléphone, tablette ou ordinateur.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 530,
    tag: 'Design',
    tagColor: 'violet',
    title: 'S’adapte au style de votre formulaire',
    body: 'Ajustez la taille, la couleur et l’emplacement du champ pour que la signature s’intègre à votre marque.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 532,
    tag: 'Partage',
    tagColor: 'amber',
    title: 'Envoyez à une personne ou à des centaines',
    body: 'Partagez un lien en un clic : les destinataires reçoivent le document dans leur boîte de réception pour le signer et le compléter.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 531,
    tag: 'Alertes',
    tagColor: 'rose',
    title: 'Sachez dès qu’il est signé',
    body: 'Vous êtes averti à la finalisation, et le signataire reçoit une confirmation avec une copie.',
    mockHtml: null,
    icon: null,
  },
]
const c4_steps = [
  {
    id: 134,
    title: 'Ajoutez un champ Signature',
    description: 'Dans le créateur, ouvrez Ajouter des éléments et placez le champ Signature où vous en avez besoin.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;font-weight:700;'>✒</span>Signature<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Ajouter</span></div>",
    image: null,
  },
  {
    id: 136,
    title: 'Enregistrez et publiez',
    description:
      'Quand le formulaire est prêt, cliquez sur Enregistrer et publier, puis partagez le lien ou intégrez-le à votre site.',
    rawHtml:
      "<div style='display:flex;gap:8px;align-items:center;'><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:8px;padding:8px 16px;'>Publier</span><span style='flex:1;min-width:0;overflow-wrap:anywhere;border:1px solid #d0d5dd;border-radius:8px;padding:8px 12px;font-size:12px;color:#697586;'>formester.com/f/contrat</span></div>",
    image: null,
  },
  {
    id: 135,
    title: 'Recevez des notifications et analysez',
    description:
      'Recevez un e-mail à chaque nouvelle réponse signée, exportez vers Excel ou Google Sheets, ou consultez les statistiques dans Formester.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><div style='font-size:12px;font-weight:600;color:#101828;'>Contrat signé · Jordan Lee</div></div>",
    image: null,
  },
]
const c4_buttons = []
const c5_title = [
  {
    id: 4694,
    text: 'Conçu pour les documents qui',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4699,
    text: 'nécessitent une signature',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_cards = [
  {
    id: 533,
    tag: 'Entreprise',
    tagColor: 'violet',
    title: 'Contrats et accords',
    body: 'Concluez plus vite : vos clients signent leurs contrats de prestation de n’importe où, avec une trace juridiquement contraignante.',
    mockHtml: null,
    icon: null,
    link: lp('/contract-generator/'),
    linkText: 'Générateur de contrat',
  },
  {
    id: 534,
    tag: 'Consentement',
    tagColor: 'green',
    title: 'Formulaires de consentement',
    body: 'Recueillez le consentement des parents ou des clients pour des événements et des procédures, de façon conforme et documentée.',
    link: lp('/consent-form-generator/'),
    linkText: 'Créer un formulaire de consentement',
    mockHtml: null,
    icon: null,
  },
  {
    id: 536,
    tag: 'Juridique',
    tagColor: 'blue',
    title: 'Documents juridiques',
    body: 'Attestations sur l’honneur, décharges et autres documents juridiques sont signés rapidement et stockés en toute sécurité.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 535,
    tag: 'Intégration',
    tagColor: 'amber',
    title: 'Intégration des clients',
    body: 'Envoyez contrats et accords à signer pour démarrer chaque collaboration de façon professionnelle.',
    mockHtml: null,
    icon: null,
  },
]
const c6_heading = [
  {
    id: 4700,
    text: 'Des équipes signent avec Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_testimonials = [
  {
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Je cherchais depuis longtemps un produit pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé de nombreux logiciels, et beaucoup étaient difficiles à utiliser et longs à prendre en main. Formester, en revanche, était très facile à configurer, et son utilisation est fluide. Je le recommande vivement !',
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
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester est vraiment facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour les appels à communications, les inscriptions de prospects, les retours d’expérience et les sondages, et on ne peut pas faire plus simple.',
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
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore ce logiciel jusqu’ici ! J’ai déjà remplacé les formulaires Paperform intégrés et les popups sur mes sites et sur ceux de mon mari par des formulaires Formester.',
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
      'Formester est assez simple pour les non-développeurs et assez sophistiqué pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des atouts de ce produit. De plus, le fondateur est disponible pour répondre aux questions et aux doutes, ce qui n’arrive pas tous les jours.',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'J’utilise Formester pour créer mes formulaires et je suis vraiment impressionné. La plateforme est riche en fonctionnalités… Ce qui les distingue vraiment, c’est leur service client exceptionnel (réponses généralement en moins de 10 minutes). Les tarifs sont aussi très raisonnables… Je recommande vivement !\n',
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
  {
    id: 36,
    name: 'Ye Qi Lai',
    position: 'UX Designer',
    organization: 'Eastview Consulting',
    comment:
      'Formester est l’un des meilleurs outils de sondage sous-estimés… Il est extrêmement personnalisable… Leur support est génial… Je le recommande absolument à toute personne qui cherche une alternative aux créateurs de formulaires habituels.',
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
]
const c7_title = [
  {
    id: 4701,
    text: 'Questions fréquentes sur la signature électronique',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2320,
    header: 'Qu’est-ce qu’un champ de signature électronique ?',
    body: 'C’est un élément de formulaire qui permet aux répondants de signer, en dessinant ou en saisissant leur signature, au moment de l’envoi. Vous recueillez ainsi la signature et les données du formulaire ensemble.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2321,
    header: 'Les signatures recueillies avec Formester sont-elles juridiquement contraignantes ?',
    body: 'Oui. Chaque signature est juridiquement valable et enregistrée avec l’identité du signataire et un horodatage, ce qui convient pour les contrats, les consentements et les accords.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2322,
    header: 'Est-ce sécurisé ?',
    body: 'Les signatures sont chiffrées et stockées en toute sécurité, bien plus difficiles à falsifier ou à perdre qu’un formulaire papier.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2323,
    header: 'Peut-on signer sur mobile ?',
    body: 'Oui. Le champ de signature fonctionne sur tous les appareils : on peut signer à la souris, au pavé tactile ou au doigt, sur téléphone, tablette ou ordinateur.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2324,
    header: 'À quoi servent les formulaires de signature électronique ?',
    body: 'Contrats et accords, formulaires de consentement, documents juridiques comme les décharges et les attestations sur l’honneur, intégration des clients : tout ce qui nécessite une signature.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2325,
    header: 'Le champ de signature électronique est-il disponible dans l’offre gratuite ?',
    body: 'Oui, vous pouvez ajouter un champ de signature et commencer à recueillir des signatures gratuitement.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1532,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1533,
    link: lp('/pricing/'),
    text: 'Voir les tarifs',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Signature électronique gratuite sur formulaire | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/fr/signature-electronique-gratuite/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:55.705Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Ajoutez une signature électronique gratuite à vos formulaires et recueillez des signatures juridiquement valables. Chiffré, mobile, idéal pour les contrats.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Signature électronique gratuite sur formulaire | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/fr/signature-electronique-gratuite/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Signature électronique gratuite sur formulaire | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Ajoutez une signature électronique gratuite à vos formulaires et recueillez des signatures juridiquement valables. Chiffré, mobile, idéal pour les contrats.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formester Logo',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/fr/signature-electronique-gratuite/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Signature électronique gratuite sur formulaire | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Ajoutez une signature électronique gratuite à vos formulaires et recueillez des signatures juridiquement valables. Chiffré, mobile, idéal pour les contrats.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formester Logo',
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
      content: [],
    },
  ],
})
useJsonld([
  {
    '@context': 'https://schema.org',
    url: 'https://formester.com',
    logo: 'https://formester.com/logo.svg',
    name: 'Formester',
    '@type': 'Organization',
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: [
      {
        name: 'Qu’est-ce qu’un champ de signature électronique ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'C’est un élément de formulaire qui permet aux répondants de signer, en dessinant ou en saisissant leur signature, au moment de l’envoi. Vous recueillez ainsi la signature et les données du formulaire ensemble.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Les signatures recueillies avec Formester sont-elles juridiquement contraignantes ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Chaque signature est juridiquement valable et enregistrée avec l’identité du signataire et un horodatage, ce qui convient pour les contrats, les consentements et les accords.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Est-ce sécurisé ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Les signatures sont chiffrées et stockées en toute sécurité, bien plus difficiles à falsifier ou à perdre qu’un formulaire papier.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Peut-on signer sur mobile ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Le champ de signature fonctionne sur tous les appareils : on peut signer à la souris, au pavé tactile ou au doigt, sur téléphone, tablette ou ordinateur.',
          '@type': 'Answer',
        },
      },
      {
        name: 'À quoi servent les formulaires de signature électronique ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Contrats et accords, formulaires de consentement, documents juridiques comme les décharges et les attestations sur l’honneur, intégration des clients : tout ce qui nécessite une signature.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Le champ de signature électronique est-il disponible dans l’offre gratuite ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui, vous pouvez ajouter un champ de signature et commencer à recueillir des signatures gratuitement.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
