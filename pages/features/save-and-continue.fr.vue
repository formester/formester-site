<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="Disponible avec l’offre Business"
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
      label="Adopté par de grandes organisations"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Pourquoi l’utiliser"
      description="« Enregistrer et continuer » évite d’avoir à tout finir d’un coup : les gens commencent des formulaires plus longs, gardent leurs réponses et reviennent les terminer."
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Comment ça marche"
      heading="Enregistrer et continuer en quatre étapes simples"
      description="Activez la fonction pour votre formulaire : vos répondants font une pause et reprennent quand ils veulent, sans créer de compte."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <CardGrid eyebrow="Cas d’usage" columns="4" :title="c4_title" :cards="c4_cards" class="page-component-item" />

    <TestimonialsV2
      version="feature"
      :heading="c5_heading"
      :testimonials="c5_testimonials"
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Disponible avec l’offre Business"
      heading="Aidez plus de personnes à terminer vos plus longs formulaires"
      description="Activez « Enregistrer et continuer », partagez votre formulaire et laissez vos répondants reprendre quand ils sont prêts."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Un long formulaire ou une candidature ne se remplit pas forcément d’une traite. Avec « Enregistrer et continuer », vos répondants enregistrent leur progression, reçoivent un lien de reprise et repartent exactement là où ils s’étaient arrêtés, avec toutes leurs réponses conservées.'
const c0_mockupHtml =
  "<div style='max-width:520px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Demande d’adhésion</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#697586;'><span>Étape 3 sur 6</span><span style='font-weight:600;color:#472594;'>50 % terminé</span></div><div style='height:6px;border-radius:999px;background:#eaecf0;overflow:hidden;'><span style='display:block;height:100%;width:50%;background:#6434d0;border-radius:999px;'></span></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Nom complet</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Organisation</div><div style='font-size:13px;color:#101828;'>Acme Co.</div></div><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Années d’expérience</div><div style='font-size:13px;color:#98a2b3;'>En cours…</div></div><div style='display:flex;align-items:center;gap:10px;'><span style='flex:1;border:1px solid #6434d0;color:#472594;font-size:13px;font-weight:600;text-align:center;border-radius:10px;padding:11px;background:#f0ebfa;display:inline-flex;align-items:center;justify-content:center;gap:7px;'><svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z'/><path d='M17 21v-8H7v8'/><path d='M7 3v5h8'/></svg>Enregistrer et continuer plus tard</span><span style='flex:1;background:#6434d0;color:#fff;font-size:13px;font-weight:600;text-align:center;border-radius:10px;padding:11px;'>Suivant</span></div><div style='margin-top:4px;display:flex;align-items:flex-start;gap:10px;border:1px solid #d3f0e0;background:#ecfdf3;border-radius:12px;padding:11px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#fff;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><div style='flex:1;min-width:0;'><div style='font-size:12px;font-weight:600;color:#054f31;'>Lien de reprise envoyé à jordan@acme.co</div><div style='display:inline-flex;align-items:center;gap:6px;margin-top:6px;font-size:11px;color:#175cd3;background:#fff;border:1px solid #d3f0e0;border-radius:999px;padding:4px 10px;max-width:100%;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='#175cd3' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1'/><path d='M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'/></svg><span style='overflow:hidden;text-overflow:ellipsis;white-space:nowrap;'>forms.formester.com/r/8t1h…</span></div></div></div></div></div>"
const c0_title = [
  {
    id: 4871,
    text: 'Enregistrer un formulaire et ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4870,
    text: 'continuer plus tard',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1607,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Créer un formulaire',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1606,
    link: 'https://youtu.be/8t1hNh3s8bk',
    text: 'Voir la démo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 98,
  text: 'Enregistrer et continuer',
  tag: 'Business',
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 4867,
    text: 'De longs formulaires,',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4865,
    text: 'terminés à leur rythme',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 675,
    tag: 'Complétion',
    tagColor: 'violet',
    title: 'Moins de formulaires abandonnés',
    body: 'Quand les gens peuvent faire une pause et revenir, ils ont bien plus de chances de terminer que d’abandonner en cours de route.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 677,
    tag: 'Continuité',
    tagColor: 'blue',
    title: 'Des réponses conservées',
    body: 'Tout ce qui a été saisi est enregistré : vos répondants n’ont jamais à retaper ce qu’ils ont déjà rempli.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 676,
    tag: 'Simplicité',
    tagColor: 'green',
    title: 'Reprise depuis n’importe où',
    body: 'Un lien de reprise permet de continuer un autre jour ou sur un autre appareil, exactement là où l’on s’était arrêté.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 680,
    tag: 'Longueur',
    tagColor: 'amber',
    title: 'Conçu pour les longs formulaires',
    body: 'Candidatures, inscriptions et sondages détaillés paraissent plus abordables quand on peut les terminer en plusieurs fois.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 678,
    tag: 'Expérience',
    tagColor: 'rose',
    title: 'Moins de précipitation',
    body: 'Vos répondants peuvent réunir des informations ou vérifier un point avant de continuer : leurs réponses sont plus exactes et plus réfléchies.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 679,
    tag: 'Qualité des données',
    tagColor: 'violet',
    title: 'Des réponses plus complètes',
    body: 'Les personnes qui reviennent terminent en général toutes les sections : vous recevez des envois plus riches et plus exploitables.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 161,
    title: 'Activez « Enregistrer et continuer »',
    description:
      'Dans l’éditeur, activez « Enregistrer et continuer » pour votre formulaire : une option d’enregistrement apparaît pour les répondants pendant qu’ils le remplissent.',
    rawHtml:
      "<div style='display:inline-flex;align-items:center;gap:9px;font-size:13px;color:#101828;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;background:#fff;'><span style='width:32px;height:19px;border-radius:999px;background:#6434d0;position:relative;'><span style='position:absolute;top:2px;right:2px;width:15px;height:15px;border-radius:50%;background:#fff;'></span></span>Enregistrer et continuer · Activé</div>",
    image: null,
  },
  {
    id: 158,
    title: 'Les répondants enregistrent leur progression',
    description:
      'En cours de route, un répondant choisit « Enregistrer et continuer plus tard », et les réponses déjà saisies sont stockées en toute sécurité.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:11px;color:#697586;'><span>Étape 3 sur 6</span><span style='font-weight:600;color:#472594;'>50 %</span></div><div style='height:6px;border-radius:999px;background:#eaecf0;overflow:hidden;'><span style='display:block;height:100%;width:50%;background:#6434d0;border-radius:999px;'></span></div><span style='align-self:flex-start;display:inline-flex;align-items:center;gap:7px;font-size:12px;font-weight:600;color:#472594;background:#f0ebfa;border:1px solid #e9ddfb;border-radius:9px;padding:8px 12px;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z'/><path d='M17 21v-8H7v8'/><path d='M7 3v5h8'/></svg>Enregistrer et continuer plus tard</span></div>",
    image: null,
  },
  {
    id: 160,
    title: 'Ils reçoivent un lien de reprise',
    description:
      'Un lien unique est créé, souvent envoyé par e-mail, qui les ramène directement à leur progression enregistrée.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:28px;height:28px;border-radius:7px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='15' height='15' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M10 13a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1'/><path d='M14 11a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1'/></svg></span><div style='flex:1;min-width:0;'><div style='font-size:12px;font-weight:600;color:#101828;'>Lien de reprise</div><div style='font-size:11px;color:#697586;overflow:hidden;text-overflow:ellipsis;white-space:nowrap;'>forms.formester.com/r/8t1h…</div></div><span style='font-size:11px;font-weight:600;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 9px;'>Envoyé par e-mail</span></div>",
    image: null,
  },
  {
    id: 159,
    title: 'Ils terminent plus tard, là où ils s’étaient arrêtés',
    description:
      'Quand ils sont prêts, le lien rouvre le formulaire avec toutes les réponses en place : ils complètent le reste et envoient.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;'><span style='flex:1;display:inline-flex;align-items:center;gap:7px;border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12px;color:#475467;'><span style='width:18px;height:18px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span>Progression restaurée</span><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:9px;padding:9px 16px;'>Envoyer</span></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 4864,
    text: 'Là où « Enregistrer et continuer »',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4866,
    text: 'fait la différence',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 671,
    tag: 'Candidatures',
    tagColor: 'violet',
    title: 'Adhésions et candidatures',
    body: 'Laissez les candidats réunir documents et informations en plusieurs fois au lieu d’abandonner un long formulaire.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 674,
    tag: 'Inscription',
    tagColor: 'green',
    title: 'Inscriptions à un événement ou à un programme',
    body: 'Chacun s’inscrit à son rythme et revient confirmer des détails ou ajouter des participants avant l’envoi.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 673,
    tag: 'Sondages',
    tagColor: 'blue',
    title: 'Longs sondages et études',
    body: 'Obtenez des réponses complètes à vos sondages détaillés : les répondants font une pause et reprennent sans perdre leurs réponses.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 672,
    tag: 'Onboarding',
    tagColor: 'amber',
    title: 'Accueil des clients et des patients',
    body: 'Les formulaires d’accueil à nombreuses sections sont menés à terme quand les clients peuvent enregistrer et continuer quand cela leur convient.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4868,
    text: 'Des équipes obtiennent des réponses plus complètes avec Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_testimonials = [
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore le logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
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
    id: 2,
    name: 'Jilson',
    position: 'Organiser',
    organization: 'Vue Conference',
    comment:
      'Formester est très facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour nos appels à communications, l’inscription de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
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
    id: 4,
    name: 'Costanza Casullo',
    position: 'Volunteer',
    organization: 'Wato Coding Hub',
    comment:
      'Formester est assez simple pour les non-développeurs et assez poussé pour les développeurs. Pouvoir choisir entre simplicité et complexité est l’un des points forts de ce produit. En plus, le fondateur est disponible pour répondre aux questions et lever les doutes, ce qui n’arrive pas tous les jours.',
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
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Je cherchais depuis longtemps un produit pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé de nombreux logiciels et beaucoup étaient difficiles à utiliser et longs à prendre en main. Formester, lui, a été très simple à configurer, et l’utilisation est fluide ! Je le recommande vivement !',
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
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'J’apprécie vraiment Formester. C’est clair et direct, et ça fait très bien ce que c’est censé faire.',
    createdAt: '2024-06-18T03:53:38.957Z',
    updatedAt: '2025-01-22T02:56:48.567Z',
    publishedAt: '2024-06-18T03:53:40.693Z',
    companyLogo: {
      id: 229,
      imageAlt: 'tedx-logo',
      imageUrl: null,
      width: null,
      height: null,
      image: {
        id: 1684,
        name: 'tedx.webp',
        alternativeText: 'tedx-logo',
        caption: 'tedx-logo',
        width: 109,
        height: 38,
        formats: null,
        hash: 'tedx_2fce0eee2e',
        ext: '.webp',
        mime: 'image/webp',
        size: 1.09,
        url: 'https://formester-strapi.s3.ap-south-1.amazonaws.com/tedx_2fce0eee2e.webp',
        previewUrl: null,
        provider: 'aws-s3',
        provider_metadata: null,
        createdAt: '2024-08-01T14:38:23.941Z',
        updatedAt: '2024-12-01T07:50:31.505Z',
      },
    },
  },
  {
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      'Le générateur de formulaires IA de Formester a transformé la rapidité avec laquelle nous créons des formulaires. Le créateur en glisser-déposer associé aux modèles générés par l’IA me permet de lancer un sondage en quelques minutes, pas en quelques heures. La logique conditionnelle, l’import de fichiers et les intégrations fluides le rendent incroyablement polyvalent, et les options de personnalisation permettent à chaque formulaire de respecter parfaitement notre charte. Leur équipe de support est aussi exceptionnelle. C’est le seul outil de formulaires et de sondages que nous recommandons.',
    createdAt: '2025-06-29T23:23:10.541Z',
    updatedAt: '2026-05-03T09:30:00.533Z',
    publishedAt: '2026-05-03T09:30:00.530Z',
    companyLogo: {
      id: 3652,
      imageAlt: null,
      imageUrl: null,
      width: null,
      height: null,
      image: null,
    },
  },
  {
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'J’utilise Formester pour créer mes formulaires et je suis vraiment impressionné. La plateforme est riche en fonctionnalités… Ce qui les distingue vraiment, c’est leur service client exceptionnel (réponse généralement en moins de 10 minutes). Les tarifs sont aussi très raisonnables… Je recommande vivement !\n',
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
      'Formester est l’un des meilleurs outils de sondage sous-estimés… Il est extrêmement personnalisable… Leur support est génial… Je le recommande absolument à tous ceux qui cherchent une alternative aux créateurs de formulaires habituels.',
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
const c6_title = [
  {
    id: 4869,
    text: 'Questions fréquentes sur « Enregistrer et continuer »',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2430,
    header: 'Qu’est-ce que la fonction « Enregistrer et continuer » ?',
    body: 'Elle permet aux répondants d’enregistrer leur progression en cours de formulaire, puis de reprendre plus tard via un lien, avec toutes les réponses déjà saisies toujours en place.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2431,
    header: 'Comment les répondants retrouvent-ils un formulaire enregistré ?',
    body: 'Au moment de l’enregistrement, un lien de reprise unique est créé, souvent envoyé à leur adresse e-mail. Il rouvre le formulaire exactement là où ils s’étaient arrêtés.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2432,
    header: 'Les réponses sont-elles conservées quand ils quittent le formulaire ?',
    body: 'Oui. Tout ce qui a été saisi avant l’enregistrement est conservé : les répondants n’ont jamais à retaper ce qu’ils ont déjà rempli.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2433,
    header: 'Peuvent-ils terminer sur un autre appareil ?',
    body: 'Oui. Le lien de reprise fonctionne sur tous les appareils : on peut commencer sur son téléphone et terminer plus tard sur un ordinateur.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2434,
    header: 'Pour quels types de formulaires est-ce le plus utile ?',
    body: 'C’est idéal pour les longs formulaires (candidatures, inscriptions, formulaires d’accueil et sondages détaillés) qu’il n’est pas toujours pratique de terminer d’une traite.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2435,
    header: '« Enregistrer et continuer » est-il disponible avec toutes les offres ?',
    body: '« Enregistrer et continuer » est disponible avec l’offre Business. Consultez la page des tarifs pour plus de détails.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1604,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Créer un formulaire',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1605,
    link: lp('/pricing'),
    text: 'Voir les tarifs',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Formulaires : enregistrer et continuer plus tard | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/fr/formulaire-enregistrer-et-continuer/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:48.793Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Vos répondants enregistrent leur progression dans les longs formulaires et sondages, puis reprennent via un lien. Réponses conservées, moins d’abandons.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formulaires : enregistrer et continuer plus tard | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/fr/formulaire-enregistrer-et-continuer/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formulaires : enregistrer et continuer plus tard | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Vos répondants enregistrent leur progression dans les longs formulaires et sondages, puis reprennent via un lien. Réponses conservées, moins d’abandons.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_save_and_continue_feature_page_hero_image_f931790ea9.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formulaires : enregistrer et continuer plus tard | Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/fr/formulaire-enregistrer-et-continuer/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formulaires : enregistrer et continuer plus tard | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Vos répondants enregistrent leur progression dans les longs formulaires et sondages, puis reprennent via un lien. Réponses conservées, moins d’abandons.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_save_and_continue_feature_page_hero_image_f931790ea9.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formulaires : enregistrer et continuer plus tard | Formester',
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
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_save_and_continue_feature_page_hero_image_f931790ea9.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: ['enregistrer et continuer'],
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
        name: 'Qu’est-ce que la fonction « Enregistrer et continuer » ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Elle permet aux répondants d’enregistrer leur progression en cours de formulaire, puis de reprendre plus tard via un lien, avec toutes les réponses déjà saisies toujours en place.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Comment les répondants retrouvent-ils un formulaire enregistré ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Au moment de l’enregistrement, un lien de reprise unique est créé, souvent envoyé à leur adresse e-mail. Il rouvre le formulaire exactement là où ils s’étaient arrêtés.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Les réponses sont-elles conservées quand ils quittent le formulaire ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Tout ce qui a été saisi avant l’enregistrement est conservé : les répondants n’ont jamais à retaper ce qu’ils ont déjà rempli.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Peuvent-ils terminer sur un autre appareil ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Le lien de reprise fonctionne sur tous les appareils : on peut commencer sur son téléphone et terminer plus tard sur un ordinateur.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Pour quels types de formulaires est-ce le plus utile ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'C’est idéal pour les longs formulaires (candidatures, inscriptions, formulaires d’accueil et sondages détaillés) qu’il n’est pas toujours pratique de terminer d’une traite.',
          '@type': 'Answer',
        },
      },
      {
        name: '« Enregistrer et continuer » est-il disponible avec toutes les offres ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: '« Enregistrer et continuer » est disponible avec l’offre Business. Consultez la page des tarifs pour plus de détails.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
