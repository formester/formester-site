<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="✓ Intégration native · ✓ Disponible avec l’offre Free · ✓ Prêt en 2 minutes"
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
      description="Ne recopiez plus les réponses à la main. Formester tient un registre structuré et à jour dans la feuille que votre équipe utilise déjà."
      columns="2"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Comment ça marche"
      heading="Reliez votre formulaire à Google Sheets en 3 étapes"
      description="Du formulaire à la feuille de calcul en deux minutes environ. Sans code et sans Zapier."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      :heading="c4_heading"
      :testimonials="c4_testimonials"
      note="Les témoignages ont été traduits de l’anglais."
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
      heading="Synchronisez vos formulaires avec Google Sheets dès aujourd’hui"
      description="Tout se connecte en quelques minutes avec l’offre gratuite. Suivez le guide pas à pas et commencez à collecter automatiquement des données structurées."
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
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Créez un formulaire Google Sheets : connectez Formester à Google Sheets et chaque envoi arrive automatiquement dans votre feuille de calcul. Ni saisie manuelle, ni export CSV. Prêt en moins de deux minutes.'
const c0_mockupHtml =
  "<div class='raw-html-embed'>\u003Cstyle> .gsw{font-family:'Inter',ui-sans-serif,system-ui,sans-serif;position:relative;max-width:480px;margin:0 auto;padding-top:10px;} .gsw *{box-sizing:border-box;} .gsw__pair{display:flex;align-items:center;justify-content:center;gap:16px;margin-bottom:18px;} .gsw__logo{width:52px;height:52px;border-radius:13px;display:flex;align-items:center;justify-content:center;background:#fff;border:1px solid #eaecf0;box-shadow:0 2px 8px rgba(15,14,26,.06);flex-shrink:0;} .gsw__logo img{width:30px;height:30px;object-fit:contain;} .gsw__flow{display:flex;align-items:center;gap:5px;} .gsw__dot{width:6px;height:6px;border-radius:50%;background:#9777e0;opacity:.35;animation:gswd 1.6s linear infinite;} .gsw__dot:nth-child(2){animation-delay:.2s}.gsw__dot:nth-child(3){animation-delay:.4s} @keyframes gswd{0%,100%{opacity:.25;transform:scale(.8)}50%{opacity:1;transform:scale(1.15)}} .gsw__win{background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 18px 50px rgba(15,14,26,.12);overflow:hidden;} .gsw__bar{display:flex;align-items:center;gap:6px;padding:10px 14px;background:#f9fafb;border-bottom:1px solid #eaecf0;} .gsw__cdot{width:10px;height:10px;border-radius:50%;flex-shrink:0;} .gsw__title{font-size:11px;color:#697586;margin-left:8px;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .gsw__r{display:grid;grid-template-columns:34px 1.2fr 1.5fr .9fr;font-size:11.5px;color:#475467;border-bottom:1px solid #f2f4f7;} .gsw__r>span{padding:8px 11px;border-right:1px solid #f2f4f7;line-height:1.3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;} .gsw__r>span:first-child{background:#f9fafb;color:#98a2b3;text-align:center;font-weight:600;} .gsw__r>span:last-child{border-right:none;} .gsw__r--head>span{background:#e7f4ec;color:#0f6b3c;font-weight:700;font-size:11px;} .gsw__r--head>span:first-child{background:#e7f4ec;color:#0f6b3c;} .gsw__r--new>span{background:#f2fbf6;color:#101828;} .gsw__r--new>span:first-child{color:#0f6b3c;} .gsw__r--new{animation:gswnew 5s ease-in-out infinite;} @keyframes gswnew{0%,10%{opacity:0;transform:translateY(-6px)}18%,88%{opacity:1;transform:translateY(0)}97%,100%{opacity:0}} .gsw__tabs{display:flex;align-items:stretch;gap:1px;padding:0 10px;background:#fff;border-top:1px solid #e7eaee;} .gsw__plus{display:inline-flex;align-items:center;justify-content:center;width:16px;color:#5f6368;font-size:13px;line-height:1;margin-right:5px;} .gsw__tabs span.tab{display:inline-flex;align-items:center;font-size:10px;padding:7px 11px;color:#5f6368;line-height:1;} .gsw__tabs .on{background:#e4e9f7;color:#1f2a50;font-weight:700;} .gsw__caret{font-size:7px;margin-left:5px;color:#44507e;} @media(max-width:600px){.gsw__toast{right:-4px !important;bottom:-30px !important;}} .gsw__toast{position:absolute;bottom:-28px;right:-36px;display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 8px 24px rgba(15,14,26,.14);padding:9px 13px;font-size:12px;font-weight:600;color:#101828;animation:gswnew 5s ease-in-out infinite;} .gsw__toast small{display:block;font-size:10px;font-weight:500;color:#697586;} .gsw__tick{width:22px;height:22px;border-radius:7px;background:#11c15b;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;} \u003C/style> <div class='gsw'> <div class='gsw__pair'> <span class='gsw__logo'><img src='/formester-icon.svg' alt='Formester'/></span> <span class='gsw__flow'><span class='gsw__dot'></span><span class='gsw__dot'></span><span class='gsw__dot'></span></span> <span class='gsw__logo'><img src='/integrations/google-sheets.png' alt='Google Sheets'/></span> </div> <div class='gsw__win'> <div class='gsw__bar'><span class='gsw__cdot' style='background:#ff6058'></span><span class='gsw__cdot' style='background:#ffbd2e'></span><span class='gsw__cdot' style='background:#27c93f'></span><span class='gsw__title'>Inscriptions à l’événement · Google Sheets</span></div> <div class='gsw__r gsw__r--head'><span></span><span>Nom</span><span>E-mail</span><span>Billet</span></div> <div class='gsw__r'><span>1</span><span>Priya Sharma</span><span>priya@lumen.co</span><span>Standard</span></div> <div class='gsw__r'><span>2</span><span>Daniel Reyes</span><span>daniel@corewave.io</span><span>VIP</span></div> <div class='gsw__r'><span>3</span><span>Mia Okafor</span><span>mia@habitat.org</span><span>Standard</span></div> <div class='gsw__r gsw__r--new'><span>4</span><span>Jonas Keller</span><span>jonas@verge.dev</span><span>VIP</span></div> <div class='gsw__tabs'><span class='gsw__plus'>+</span><span class='tab on'>Réponses<span class='gsw__caret'>&#9662;</span></span><span class='tab'>Résumé</span></div> </div> <div class='gsw__toast'><span class='gsw__tick'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='2.6' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span><span>Nouvelle réponse synchronisée<small>à l’instant · ligne 4</small></span></div> </div></div>"
const c0_title = [
  {
    id: 5164,
    text: 'Envoyez les réponses de vos formulaires vers ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5165,
    text: 'Google Sheets',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1786,
    link: 'https://help.formester.com/en/article/google-sheets-integration-qd98d2/',
    text: 'Lire le guide (en anglais)',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1787,
    link: 'https://youtu.be/Hdezp07UgDo',
    text: 'Voir la démo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 166,
  text: 'Google Sheets',
  tag: 'Intégrations',
  link: lp('/integrations/'),
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 5161,
    text: 'Vos données de formulaire, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 5160,
    text: 'classées automatiquement',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 859,
    tag: 'Temps réel',
    tagColor: 'violet',
    title: 'Synchronisation instantanée des données',
    body: 'Chaque réponse part vers Google Sheets dès son envoi : vos données restent à jour, sans saisie manuelle.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 860,
    tag: 'Suivi des leads',
    tagColor: 'blue',
    title: 'Suivi des leads en direct',
    body: 'Classez demandes de renseignements, demandes de démo et inscriptions dans une feuille de calcul à jour, pour relancer plus vite et suivre clairement votre pipeline.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 861,
    tag: 'Fiabilité',
    tagColor: 'green',
    title: 'Des données sans erreur',
    body: 'Évitez les fautes de frappe et les données perdues : chaque envoi synchronisé crée une ligne exacte et structurée, sans erreur humaine.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 862,
    tag: 'Rapports',
    tagColor: 'amber',
    title: 'Rapports automatisés',
    body: 'Analysez les réponses instantanément avec des formules, des tableaux croisés dynamiques et des tableaux de bord, sans exporter les données à la main.',
    mockHtml: null,
    icon: null,
  },
]
const c3_steps = [
  {
    id: 297,
    title: 'Ajoutez Google Sheets depuis l’onglet Automatiser',
    description:
      'Ouvrez votre formulaire, allez dans Automatiser → Intégrations, trouvez Google Sheets et cliquez sur « Ajouter une intégration ».',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;'><div style='display:flex;gap:14px;font-size:10px;color:#697586;padding:0 4px 7px;'><span>Réponse automatique</span><span style='color:#6434d0;font-weight:700;border-bottom:2px solid #6434d0;padding-bottom:5px;'>Intégrations</span><span>Webhooks</span></div><div style='border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:8px;padding:11px 13px 4px;'><img src='/integrations/google-sheets.png' alt='' style='width:20px;height:20px;object-fit:contain;'/><span style='font-size:12.5px;font-weight:700;color:#101828;'>Google Sheets</span></div><div style='padding:0 13px 10px;font-size:10.5px;color:#697586;line-height:1.45;'>Synchronise automatiquement les données de votre formulaire avec une feuille de calcul.</div><div style='display:flex;justify-content:space-between;align-items:center;border-top:1px solid #f2f4f7;padding:9px 13px;font-size:10.5px;'><span style='color:#697586;text-decoration:underline;'>Voir le tutoriel</span><span style='color:#6434d0;font-weight:700;'>+ Ajouter une intégration</span></div></div></div></div>",
    image: null,
  },
  {
    id: 298,
    title: 'Connectez votre compte Google',
    description:
      'Choisissez un compte ou ajoutez-en un : connectez-vous avec Google et autorisez l’accès une seule fois. Ni clé API, ni code.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:6px;'>Compte Google</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10.5px;color:#697586;display:flex;justify-content:space-between;align-items:center;'>Sélectionner un compte Google<span style='font-size:8px;color:#697586;'>&#9650;</span></div><div style='border:1px solid #eaecf0;border-radius:8px;margin-top:6px;overflow:hidden;box-shadow:0 4px 10px rgba(15,14,26,.05);'><div style='padding:8px 11px;font-size:10.5px;color:#101828;border-bottom:1px solid #f2f4f7;'>vous@entreprise.com</div><div style='padding:8px 11px;font-size:10.5px;color:#6434d0;font-weight:700;'>+ Ajouter un compte</div></div></div></div>",
    image: null,
  },
  {
    id: 296,
    title: 'Choisissez une feuille de calcul et lancez l’intégration',
    description:
      'Créez une feuille de calcul ou collez l’URL d’une feuille existante : vous pouvez aussi synchroniser les envois passés. Cliquez sur « Intégrer » et chaque réponse arrive sur une ligne bien nette.',
    rawHtml:
      "<div class='raw-html-embed'><div style='font-family:Inter,ui-sans-serif,system-ui,sans-serif;max-width:320px;border:1px solid #eaecf0;border-radius:10px;background:#fff;box-shadow:0 4px 14px rgba(15,14,26,.06);padding:13px;'><div style='font-size:11px;font-weight:700;color:#101828;margin-bottom:7px;'>Choisissez une option</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#475467;margin-bottom:5px;'><span style='width:12px;height:12px;border-radius:50%;border:1.5px solid #cdd5df;flex-shrink:0;'></span>Créer une feuille de calcul</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#101828;margin-bottom:9px;'><span style='width:12px;height:12px;border-radius:50%;border:4px solid #6434d0;flex-shrink:0;box-sizing:border-box;'></span>Utiliser une feuille de calcul existante</div><div style='font-size:10.5px;font-weight:700;color:#101828;margin-bottom:4px;'>URL de la feuille de calcul<span style='color:#e02b2b;'>*</span></div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:10px;color:#98a2b3;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>https://docs.google.com/spreadsheets/d/1AtrHw</div><div style='display:flex;align-items:center;gap:7px;font-size:10.5px;color:#475467;margin:9px 0 11px;'><span style='width:13px;height:13px;border-radius:4px;background:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3' stroke-linecap='round' stroke-linejoin='round'><path d='M5 12l4 4L19 6'/></svg></span>Ajouter les envois existants à la feuille</div><div style='display:flex;gap:8px;'><span style='font-size:10.5px;font-weight:700;color:#fff;background:#6434d0;border-radius:7px;padding:7px 16px;line-height:1;'>Intégrer</span><span style='font-size:10.5px;font-weight:600;color:#475467;border:1px solid #eaecf0;border-radius:7px;padding:7px 14px;line-height:1;'>Annuler</span></div></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_heading = []
const c4_testimonials = [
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
]
const c5_integrations = [
  {
    id: 219,
    name: 'Slack',
    description: 'Recevez un message Slack dans n’importe quel canal dès qu’un formulaire est envoyé.',
    link: lp('/integrations/slack/'),
  },
  {
    id: 218,
    name: 'Zapier',
    description: 'Envoyez vos réponses vers plus de 8 000 applis avec des workflows Zapier automatisés.',
    link: lp('/integrations/zapier/'),
  },
  {
    id: 217,
    name: 'HubSpot CRM',
    description: 'Transformez automatiquement vos envois en contacts et transactions HubSpot.',
    link: lp('/integrations/hubspot/'),
  },
  {
    id: 222,
    name: 'Google Analytics',
    description: 'Suivez les vues, les débuts et les envois de vos formulaires dans Google Analytics 4.',
    link: lp('/integrations/google-analytics/'),
  },
  {
    id: 220,
    name: 'Webhook',
    description: 'Envoyez chaque réponse vers n’importe quel endpoint pour vos workflows sur mesure.',
    link: lp('/integrations/webhook/'),
  },
  {
    id: 221,
    name: 'Stripe',
    description: 'Encaissez paiements, dons et abonnements directement dans vos formulaires.',
    link: lp('/integrations/stripe/'),
  },
]
const c6_title = [
  {
    id: 5162,
    text: 'Questions fréquentes sur l’intégration Google Sheets',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2739,
    header: 'Qu’est-ce qu’un créateur de formulaire Google Sheets ?',
    body: 'C’est un créateur de formulaires qui synchronise automatiquement les réponses avec Google Sheets, pour vous éviter de recopier les données à la main. Formester envoie chaque réponse directement dans la feuille de calcul de votre choix.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2740,
    header: 'Comment envoyer les données d’un formulaire vers Google Sheets ?',
    body: 'Utilisez l’intégration Google Sheets de Formester pour relier votre formulaire à une feuille de calcul : ouvrez l’onglet Automatiser du formulaire, choisissez Google Sheets, connectez votre compte Google et sélectionnez une feuille.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2741,
    header: 'Puis-je relier gratuitement un formulaire de contact à Google Sheets ?',
    body: 'Oui. Avec l’offre gratuite, Formester vous permet d’envoyer les données d’un formulaire de contact vers Google Sheets.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2742,
    header: 'Puis-je synchroniser plusieurs formulaires avec la même feuille Google Sheets ?',
    body: 'Oui. Vous pouvez connecter plusieurs formulaires et répartir leurs réponses dans différents onglets de la même feuille de calcul.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2744,
    header: 'Que se passe-t-il si je supprime une ligne dans Google Sheets ?',
    body: 'L’envoi reste en sécurité dans Formester, mais il ne sera pas rétabli dans Google Sheets. Votre tableau de bord Formester reste la source de référence.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2743,
    header: 'Que faire si mon formulaire n’envoie plus de données vers Google Sheets ?',
    body: 'Reconnectez l’intégration depuis l’onglet Automatiser du formulaire. Si le problème persiste, contactez notre équipe de support : nous vous aiderons à le résoudre.',
    body_markdown: '',
    list: [],
  },
  {
    id: 2745,
    header: 'Qu’est-ce que Formester ?',
    body: 'Formester est un créateur de formulaires en ligne pour concevoir des formulaires, des sondages et des quiz, en glisser-déposer ou avec l’IA. Il se connecte aux outils que votre équipe utilise déjà (Google Sheets, Slack, HubSpot, Zapier et d’autres) : les données de vos formulaires arrivent là où vous en avez besoin.',
    body_markdown: '',
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1784,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1785,
    link: lp('/pricing/'),
    text: 'Voir les tarifs',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()
useHead({
  title: 'Formulaire Google Sheets : synchro automatique | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/fr/formulaire-google-sheets/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-14T15:16:45.288Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Reliez votre formulaire à Google Sheets et synchronisez chaque envoi en temps réel. Ni saisie manuelle, ni export. Gratuit, prêt en moins de deux minutes.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formulaire Google Sheets : synchro automatique | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/fr/formulaire-google-sheets/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formulaire Google Sheets : synchro automatique | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Reliez votre formulaire à Google Sheets et synchronisez chaque envoi en temps réel. Ni saisie manuelle, ni export. Gratuit, prêt en moins de deux minutes.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Intégration Google Sheets de Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/fr/formulaire-google-sheets/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formulaire Google Sheets : synchro automatique | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Reliez votre formulaire à Google Sheets et synchronisez chaque envoi en temps réel. Ni saisie manuelle, ni export. Gratuit, prêt en moins de deux minutes.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Intégration Google Sheets de Formester',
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
        'formulaire Google Sheets',
        'envoyer les réponses vers Google Sheets',
        'formulaire vers tableur',
        'Formester Google Sheets',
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
        name: 'Google Sheets',
        item: 'https://formester.com/fr/formulaire-google-sheets/',
      },
    ],
  },
])
</script>
