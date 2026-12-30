<template>
  <div>
    <HeroV2
      :description="c0_description"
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

    <StickyStepsSection
      badge="Comment ça marche"
      heading="Créez un formulaire avec pièce jointe en trois étapes"
      description="Ajoutez le champ, définissez ce que les gens peuvent importer et retrouvez chaque fichier dans votre tableau de bord."
      background="#f9fafb"
      :steps="c2_steps"
      :buttons="c2_buttons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Ce que vous obtenez"
      description="Créez le formulaire, fixez les règles et laissez les gens joindre leurs fichiers : chaque fichier arrive avec son envoi, prêt quand vous l’êtes."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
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
      badge="Gratuit pour commencer"
      heading="Commencez à recevoir des fichiers sur vos formulaires"
      description="Ajoutez le champ Import de fichiers, choisissez les types et la taille maximale, puis publiez. Les fichiers arrivent en toute sécurité dans votre tableau de bord, prêts à télécharger."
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

const c0_description =
  'Créez un formulaire avec pièce jointe : ajoutez un champ d’import de fichiers à n’importe quel formulaire pour que vos répondants joignent documents, images et plus encore à leur envoi. Choisissez les types autorisés et la taille maximale, puis retrouvez chaque fichier dans votre tableau de bord.'
const lp = useLocalePath()

const c0_mockupHtml =
  "<div style='max-width:520px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Pièce jointe</span></div><div style='padding:18px;text-align:left;display:flex;flex-direction:column;gap:12px;'><div style='border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;'><div style='font-size:12px;color:#475467;margin-bottom:5px;'>Nom complet</div><div style='font-size:13px;color:#101828;'>Jordan Lee</div></div><div style='border:1px dashed #b9a6ec;background:#fbfaff;border-radius:12px;padding:20px 14px;display:flex;flex-direction:column;align-items:center;gap:8px;text-align:center;'><span style='width:38px;height:38px;border-radius:50%;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;'><svg width='18' height='18' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 16V4'/><path d='M6 10l6-6 6 6'/><path d='M4 20h16'/></svg></span><div style='font-size:13px;font-weight:600;color:#101828;'>Glissez vos fichiers ici ou <span style='color:#6434d0;'>parcourez</span></div><div style='font-size:11px;color:#98a2b3;'>PDF, PNG, JPG · jusqu’à 25 Mo</div></div><div style='display:flex;align-items:center;gap:10px;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>PDF</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>portfolio.pdf</div><div style='font-size:10px;color:#98a2b3;'>2,4 Mo</div></div><span style='width:20px;height:20px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span></div><div style='display:flex;align-items:center;gap:10px;border:1px solid #eaecf0;border-radius:10px;padding:9px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>JPG</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>headshot.jpg</div><div style='height:5px;border-radius:999px;background:#eaecf0;margin-top:5px;overflow:hidden;'><span style='display:block;height:100%;width:68%;background:#6434d0;border-radius:999px;'></span></div></div><span style='font-size:10px;color:#697586;'>68%</span></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>Envoyer</div></div></div>"
const c0_title = [
  {
    id: 4747,
    text: 'Un formulaire avec pièce jointe ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4746,
    text: 'pour recevoir vos fichiers',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1554,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1555,
    link: 'https://youtu.be/LwGDJm9m5rU',
    text: 'Voir la démo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 85,
  text: 'Formulaire avec pièce jointe',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_steps = [
  {
    id: 147,
    title: 'Ajoutez un champ Import de fichiers',
    description:
      'Dans l’éditeur, ouvrez « Ajouter des éléments » et déposez le champ Import de fichiers dans un formulaire nouveau ou existant.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4' stroke-linecap='round' stroke-linejoin='round'><path d='M12 16V4'/><path d='M6 10l6-6 6 6'/></svg></span>Import de fichiers<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Ajouter</span></div>",
    image: null,
  },
  {
    id: 145,
    title: 'Définissez les types et la taille maximale',
    description:
      'Choisissez les types de fichiers que les répondants peuvent joindre, fixez une taille maximale et autorisez plusieurs fichiers si besoin.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;gap:7px;align-items:center;flex-wrap:wrap;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PDF</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PNG</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>JPG</span><span style='font-size:11px;font-weight:600;color:#697586;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>+ tout type</span></div><span style='display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:600;color:#6434d0;background:#f0ebfa;border-radius:999px;padding:4px 10px;align-self:flex-start;'>25 Mo max. · plusieurs fichiers</span></div>",
    image: null,
  },
  {
    id: 146,
    title: 'Recevez et retrouvez les fichiers',
    description:
      'Publiez le formulaire. Chaque fichier importé est stocké en toute sécurité avec l’envoi et prêt à télécharger depuis votre tableau de bord.',
    rawHtml:
      "<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:26px;height:26px;border-radius:6px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:9px;font-weight:700;'>PDF</span><div style='flex:1;'><div style='font-size:12px;font-weight:600;color:#101828;'>portfolio.pdf</div><div style='font-size:10px;color:#98a2b3;'>Jordan Lee · 2,4 Mo</div></div><span style='display:inline-flex;align-items:center;gap:5px;font-size:11px;font-weight:600;color:#6434d0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 4v12'/><path d='M6 10l6 6 6-6'/><path d='M4 20h16'/></svg>Télécharger</span></div>",
    image: null,
  },
]
const c2_buttons = []
const c3_title = [
  {
    id: 4743,
    text: 'Tout ce qu’il faut pour',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4740,
    text: 'recevoir des fichiers en ligne',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 577,
    tag: 'Tout fichier',
    tagColor: 'violet',
    title: 'Acceptez tous les types de fichiers',
    body: 'Recevez des PDF, des images, des documents, des tableurs ou tout autre fichier, et limitez-vous à certains types si nécessaire.',
    mockHtml:
      "<div style='display:flex;gap:7px;align-items:center;flex-wrap:wrap;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PDF</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>DOCX</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>PNG</span><span style='font-size:11px;font-weight:600;color:#697586;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>+ autres</span></div>",
    icon: null,
  },
  {
    id: 578,
    tag: 'Limites',
    tagColor: 'amber',
    title: 'Fixez une taille maximale',
    body: 'Définissez une taille maximale de fichier pour garder des envois faciles à gérer et ne recevoir que ce que vous pouvez utiliser.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#475467;'><span style='width:20px;height:20px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;font-size:12px;font-weight:700;'>↥</span>Jusqu’à 25 Mo par fichier</div>",
    icon: null,
  },
  {
    id: 579,
    tag: 'Multiple',
    tagColor: 'blue',
    title: 'Autorisez plusieurs fichiers',
    body: 'Laissez les gens joindre plusieurs fichiers dans un seul champ : idéal pour les portfolios, les séries de photos et les lots de documents.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#101828;'><span style='width:20px;height:20px;border-radius:5px;background:#eff8ff;color:#175cd3;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>JPG</span>cover.jpg</div><div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#697586;'><span style='width:20px;height:20px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>PDF</span>brief.pdf</div></div>",
    icon: null,
  },
  {
    id: 581,
    tag: 'Sécurité',
    tagColor: 'green',
    title: 'Stockés en toute sécurité',
    body: 'Les fichiers importés sont transmis et stockés en toute sécurité, rattachés au bon envoi et visibles uniquement par vous.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;font-size:12px;color:#475467;'><span style='width:20px;height:20px;border-radius:6px;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span>Chiffré et privé</div>",
    icon: null,
  },
  {
    id: 580,
    tag: 'Tableau de bord',
    tagColor: 'violet',
    title: 'Téléchargez depuis votre tableau de bord',
    body: 'Retrouvez chaque fichier à côté de son envoi et téléchargez-le à tout moment, sans fouiller dans votre boîte mail ni relancer pour une pièce jointe.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;border:1px solid #eaecf0;border-radius:8px;padding:7px 10px;font-size:12px;color:#101828;'><span style='width:20px;height:20px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;font-size:8px;font-weight:700;'>PDF</span>resume.pdf<span style='margin-left:auto;display:inline-flex;align-items:center;color:#6434d0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2' stroke-linecap='round' stroke-linejoin='round'><path d='M12 4v12'/><path d='M6 10l6 6 6-6'/><path d='M4 20h16'/></svg></span></div>",
    icon: null,
  },
  {
    id: 582,
    tag: 'Partout',
    tagColor: 'rose',
    title: 'Fonctionne sur tous les appareils',
    body: 'On importe directement depuis un téléphone, une tablette ou un ordinateur : glisser-déposer sur ordinateur, simple appui pour joindre sur mobile.',
    mockHtml:
      "<div style='display:flex;gap:7px;align-items:center;'><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Ordinateur</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Mobile</span><span style='font-size:11px;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:4px 9px;'>Tablette</span></div>",
    icon: null,
  },
]
const c4_title = [
  {
    id: 4742,
    text: 'Conçu pour les formulaires qui',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4741,
    text: 'demandent une pièce jointe',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 585,
    tag: 'Recrutement',
    tagColor: 'violet',
    title: 'Candidatures',
    body: 'Recevez CV, lettres de motivation et portfolios avec chaque candidature, le tout rattaché au candidat.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 583,
    tag: 'Créatif',
    tagColor: 'blue',
    title: 'Portfolios et photos',
    body: 'Laissez candidats et participants importer images, fichiers de création et vidéos directement depuis le formulaire.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 584,
    tag: 'Assistance',
    tagColor: 'amber',
    title: 'Documents et démarches',
    body: 'Rassemblez formulaires signés, pièces d’identité, reçus et justificatifs sans échanges d’e-mails interminables.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 586,
    tag: 'Service',
    tagColor: 'green',
    title: 'Devis et cahiers des charges',
    body: 'Faites joindre aux clients leurs spécifications, références et ressources quand ils demandent un devis ou lancent un projet.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4744,
    text: 'Des équipes reçoivent leurs fichiers avec Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c5_testimonials = [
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
      'J’utilise Formester pour créer mes formulaires et je suis vraiment impressionné. La plateforme regorge de fonctionnalités… Ce qui les distingue vraiment, c’est leur service client exceptionnel (réponses généralement en moins de 10 minutes). Les tarifs sont aussi très raisonnables… Je recommande vivement !\n',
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
    id: 4745,
    text: 'Questions fréquentes sur les formulaires avec pièce jointe',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 'no-google-account',
    header: 'Les clients peuvent-ils importer des fichiers sans compte Google ?',
    body: 'Oui. Les clients peuvent importer des fichiers dans un formulaire Formester public sans compte Google ni compte Formester. Google Forms exige une connexion à Google pour importer des fichiers. Avec Formester, les clients joignent leurs fichiers directement à leur envoi, sans se connecter.',
    body_markdown: null,
    list: [],
    linkText: 'Comparer Formester et Google Forms',
    linkUrl: lp('/google-forms-alternative/'),
  },
  {
    id: 'free-plan-storage',
    header: 'L’import de fichiers est-il inclus dans l’offre Free de Formester ?',
    body: 'Oui. L’offre Free de Formester inclut l’import de fichiers avec 100 Mo de stockage. L’offre Personal inclut 1 Go et l’offre Business 50 Go.',
    body_markdown: null,
    list: [],
    linkText: 'Voir les tarifs',
    linkUrl: lp('/pricing/'),
  },
  {
    id: 2353,
    header: 'Comment ajouter un champ d’import de fichiers à un formulaire ?',
    body: 'Dans l’éditeur Formester, ouvrez « Ajouter des éléments » et déposez le champ Import de fichiers. Choisissez les types de fichiers autorisés et la taille maximale, puis publiez : les répondants peuvent joindre des fichiers au moment d’envoyer le formulaire.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2354,
    header: 'Quels types de fichiers peut-on importer ?',
    body: 'Tous les types de fichiers : PDF, images, documents, tableurs et plus encore. Vous pouvez aussi limiter le champ à certains types pour que les répondants ne joignent que ce dont vous avez besoin.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2355,
    header: 'Puis-je limiter la taille des fichiers ?',
    body: 'Oui. Définissez une taille maximale de fichier sur le champ pour garder des envois faciles à gérer et ne recevoir que des fichiers exploitables.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2352,
    header: 'Les répondants peuvent-ils importer plusieurs fichiers ?',
    body: 'Oui. Autorisez plusieurs fichiers sur le champ pour que chacun puisse en joindre plusieurs à la fois : pratique pour les portfolios, les séries de photos et les lots de documents.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2356,
    header: 'Où vont les fichiers importés ?',
    body: 'Chaque fichier est stocké en toute sécurité avec son envoi dans votre tableau de bord, où vous pouvez le consulter et le télécharger à tout moment, sans fouiller dans votre boîte mail.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2357,
    header: 'Les fichiers importés sont-ils sécurisés ?',
    body: 'Oui. Les fichiers sont transmis et stockés en toute sécurité, rattachés au bon envoi, et visibles uniquement par vous.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1552,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1553,
    link: lp('/pricing/'),
    text: 'Voir les tarifs',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Formulaire avec pièce jointe : créer en ligne | Formester',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/fr/formulaire-avec-piece-jointe/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:48.195Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Créez un formulaire avec pièce jointe et recevez documents et images à chaque envoi. Tous types de fichiers, taille limitée, stockage sécurisé.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formulaire avec pièce jointe : créer en ligne | Formester',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/fr/formulaire-avec-piece-jointe/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formulaire avec pièce jointe : créer en ligne | Formester',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Créez un formulaire avec pièce jointe et recevez documents et images à chaque envoi. Tous types de fichiers, taille limitée, stockage sécurisé.',
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_file_upload_forms_feature_page_hero_image_5d51be5e50.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: 'Formulaire avec pièce jointe : créer en ligne | Formester',
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: 'https://formester.com/fr/formulaire-avec-piece-jointe/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formulaire avec pièce jointe : créer en ligne | Formester',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Créez un formulaire avec pièce jointe et recevez documents et images à chaque envoi. Tous types de fichiers, taille limitée, stockage sécurisé.',
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_file_upload_forms_feature_page_hero_image_5d51be5e50.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: 'Formulaire avec pièce jointe : créer en ligne | Formester',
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
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_file_upload_forms_feature_page_hero_image_5d51be5e50.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: ['Formulaire avec pièce jointe', 'formulaire pièce jointe', 'formulaire upload fichier'],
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
        name: 'Les clients peuvent-ils importer des fichiers sans compte Google ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Les clients peuvent importer des fichiers dans un formulaire Formester public sans compte Google ni compte Formester. Google Forms exige une connexion à Google pour importer des fichiers. Avec Formester, les clients joignent leurs fichiers directement à leur envoi, sans se connecter.',
          '@type': 'Answer',
        },
      },
      {
        name: 'L’import de fichiers est-il inclus dans l’offre Free de Formester ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. L’offre Free de Formester inclut l’import de fichiers avec 100 Mo de stockage. L’offre Personal inclut 1 Go et l’offre Business 50 Go.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Comment ajouter un champ d’import de fichiers à un formulaire ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Dans l’éditeur Formester, ouvrez « Ajouter des éléments » et déposez le champ Import de fichiers. Choisissez les types de fichiers autorisés et la taille maximale, puis publiez : les répondants peuvent joindre des fichiers au moment d’envoyer le formulaire.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Quels types de fichiers peut-on importer ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Tous les types de fichiers : PDF, images, documents, tableurs et plus encore. Vous pouvez aussi limiter le champ à certains types pour que les répondants ne joignent que ce dont vous avez besoin.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Puis-je limiter la taille des fichiers ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Définissez une taille maximale de fichier sur le champ pour garder des envois faciles à gérer et ne recevoir que des fichiers exploitables.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Les répondants peuvent-ils importer plusieurs fichiers ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Autorisez plusieurs fichiers sur le champ pour que chacun puisse en joindre plusieurs à la fois : pratique pour les portfolios, les séries de photos et les lots de documents.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Où vont les fichiers importés ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Chaque fichier est stocké en toute sécurité avec son envoi dans votre tableau de bord, où vous pouvez le consulter et le télécharger à tout moment, sans fouiller dans votre boîte mail.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Les fichiers importés sont-ils sécurisés ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Les fichiers sont transmis et stockés en toute sécurité, rattachés au bon envoi, et visibles uniquement par vous.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
