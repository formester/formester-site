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
      label="Utilisé par des organisations de premier plan"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Ce que vous obtenez"
      description="Créez le formulaire, encaissez le paiement et gérez la commande, le tout au même endroit, sans assembler plusieurs outils."
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StatsBanner
      variant="band"
      heading="Des paiements sécurisés, en toute confiance pour vos clients"
      :stats="c3_stats"
      class="page-component-item"
    />

    <AlternatingRows eyebrow="Comment ça marche" :title="c4_title" :rows="c4_rows" class="page-component-item" />

    <CardGrid
      eyebrow="Cas d’usage concrets"
      columns="3"
      :title="c5_title"
      :cards="c5_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      :heading="c6_heading"
      note="Les témoignages ont été traduits de l’anglais."
      :testimonials="c6_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Gratuit pour commencer"
      heading="Commencez à encaisser des paiements sur vos formulaires"
      description="Ajoutez un champ de paiement, connectez Stripe, PayPal ou Authorize.net, et publiez."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { USER_COUNT } from '@/constants/userCount.fr'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()
const PAGE_URL = 'https://formester.com/fr/creer-un-formulaire-de-paiement/'
const TITLE = 'Créer un formulaire de paiement en ligne gratuit'
const DESCRIPTION =
  'Créez un formulaire de paiement en ligne avec Stripe, PayPal ou Authorize.net. Paiement sécurisé conforme PCI, sans frais ajoutés par Formester.'

const c0_description =
  'Pour créer un formulaire de paiement, ajoutez un champ de paiement à n’importe quel formulaire et encaissez avec Stripe, PayPal ou Authorize.net. Paiement sécurisé et conforme PCI, sans frais ajoutés par Formester.'
const c0_mockupHtml =
  "<div style='max-width:560px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;'>forms.formester.com · Paiement</span></div><div style='padding:18px;text-align:left;'><div style='display:flex;justify-content:space-between;font-size:13px;color:#475467;padding:7px 0;'><span>Billet d’atelier × 1</span><span style='color:#101828;'>50,00 $</span></div><div style='display:flex;justify-content:space-between;font-size:13px;color:#475467;padding:7px 0;border-bottom:1px solid #eaecf0;'><span>Option matériel</span><span style='color:#101828;'>20,00 $</span></div><div style='display:flex;justify-content:space-between;align-items:center;padding:11px 0;'><span style='font-size:13px;font-weight:600;color:#101828;'>Total</span><span style='font-size:18px;font-weight:700;color:#6434d0;letter-spacing:-.02em;'>70,00 $</span></div><div style='display:flex;align-items:center;gap:8px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;margin-bottom:10px;'><span style='width:26px;height:18px;border-radius:4px;background:linear-gradient(135deg,#6434d0,#7c4ce0);'></span><span style='font-size:13px;color:#101828;letter-spacing:1px;'>•••• •••• •••• 4242</span><span style='margin-left:auto;font-size:12px;color:#98a2b3;'>12/26</span></div><div style='background:#6434d0;color:#fff;font-size:14px;font-weight:600;text-align:center;border-radius:10px;padding:12px;'>Payer 70,00 $</div><div style='display:flex;align-items:center;justify-content:center;gap:8px;margin-top:12px;font-size:11px;color:#697586;'><span style='font-weight:600;color:#475467;'>Stripe</span><span>·</span><span style='font-weight:600;color:#475467;'>PayPal</span><span>·</span><span style='font-weight:600;color:#475467;'>Authorize.net</span><span style='margin-left:4px;color:#027a48;'>· conforme PCI</span></div></div></div>"
const c0_title = [
  {
    id: 4824,
    text: 'Créer un formulaire de paiement : ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4825,
    text: 'encaissez directement dans le formulaire',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1586,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1587,
    link: 'https://youtu.be/y1yigKeFmF4',
    text: 'Voir la démo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 93,
  text: 'Paiements en ligne',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_title = [
  {
    id: 4818,
    text: 'Automatisez l’encaissement et ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4819,
    text: 'le traitement des commandes',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 633,
    tag: 'Passerelles',
    tagColor: 'violet',
    title: 'Stripe, PayPal et Authorize.net',
    body: 'Connectez en quelques minutes la passerelle que vous utilisez déjà et acceptez des paiements sécurisés partout dans le monde.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/stripe.svg' width='22' height='22' alt='Stripe' style='border-radius:5px;'/>Stripe<span style='margin-left:auto;font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Connecté</span></div><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/paypal.svg' width='22' height='22' alt='PayPal' style='border-radius:5px;'/>PayPal</div><div style='display:flex;align-items:center;gap:9px;font-size:12.5px;color:#101828;'><img src='/integrations/authorize-net.webp' width='22' height='22' alt='Authorize.net' style='border-radius:5px;'/>Authorize.net</div></div>",
    icon: null,
  },
  {
    id: 634,
    tag: 'Tout-en-un',
    tagColor: 'blue',
    title: 'Formulaires, paiements et commandes au même endroit',
    body: 'Créez le formulaire, encaissez le paiement et gérez la commande sans passer d’un outil à l’autre.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;'><span style='width:30px;height:30px;border-radius:8px;background:#f0ebfa;color:#6434d0;display:flex;align-items:center;justify-content:center;font-weight:700;'>F</span><span style='font-size:18px;color:#d0d5dd;'>→</span><span style='width:30px;height:30px;border-radius:8px;background:#eff8ff;color:#175cd3;display:flex;align-items:center;justify-content:center;font-weight:700;'>$</span><span style='font-size:12px;color:#697586;margin-left:4px;'>Formulaire → Paiement → Commande</span></div>",
    icon: null,
  },
  {
    id: 635,
    tag: 'Suivi',
    tagColor: 'green',
    title: 'Suivez les paiements en temps réel',
    body: 'Surveillez chaque transaction, repérez les paiements échoués et gardez la main sur votre trésorerie depuis un seul tableau de bord.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#101828;'><span>Acme Co</span><span>70,00 $</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Payé</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12px;color:#697586;'><span>J. Lee</span><span>50,00 $</span><span style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:2px 8px;'>Échoué</span></div></div>",
    icon: null,
  },
]
const c3_stats = [
  {
    id: 100,
    value: '3',
    label: 'passerelles : Stripe, PayPal, Authorize.net',
  },
  {
    id: 98,
    value: 'PCI',
    label: 'paiement conforme',
  },
  {
    id: 99,
    value: '$0',
    label: 'de frais supplémentaires ajoutés par Formester',
  },
  {
    id: 101,
    value: `${USER_COUNT}+`,
    label: 'utilisateurs dans le monde',
  },
]
const c4_title = [
  {
    id: 4816,
    text: 'Du champ de formulaire au ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4817,
    text: 'paiement complet',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_rows = [
  {
    id: 98,
    kicker: 'Créer',
    title: 'Ajoutez un champ de paiement à n’importe quel formulaire',
    body: 'Glissez un élément de paiement dans un formulaire neuf ou existant, fixez le montant ou laissez les répondants le choisir, puis sélectionnez votre passerelle.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:16px;'><div style='display:flex;align-items:center;gap:9px;margin-bottom:11px;'><span style='font-size:12px;font-weight:600;color:#101828;border:1px solid #eaecf0;border-radius:8px;padding:5px 10px;'>+ Ajouter des éléments</span><span style='font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#98a2b3;'>Paiement</span></div><div style='display:flex;flex-direction:column;gap:6px;'><div style='display:flex;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;box-shadow:0 4px 12px rgba(100,52,208,.18);'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Stripe<span style='margin-left:auto;font-size:10px;color:#6434d0;font-weight:600;'>Déplacement</span></div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Paypal</div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:9px;padding:7px 10px;font-size:12.5px;color:#101828;'><svg width='11' height='15' viewBox='0 0 11 15' fill='#98a2b3'><circle cx='3' cy='3' r='1.3'/><circle cx='8' cy='3' r='1.3'/><circle cx='3' cy='7.5' r='1.3'/><circle cx='8' cy='7.5' r='1.3'/><circle cx='3' cy='12' r='1.3'/><circle cx='8' cy='12' r='1.3'/></svg><span style='width:18px;height:18px;border-radius:5px;background:#e6f7f4;'></span>Authorize.net</div></div><div style='text-align:center;color:#b9a6ec;font-size:18px;line-height:1;margin:9px 0;'>↓</div><div style='border:1px solid #6434d0;border-radius:10px;padding:11px 12px;box-shadow:0 0 0 4px #f0ebfa;'><div style='font-size:11px;color:#697586;margin-bottom:7px;'>Montant à payer</div><div style='display:flex;align-items:center;gap:7px;'><span style='font-size:12.5px;font-weight:600;color:#101828;border:1px solid #eaecf0;border-radius:7px;padding:6px 9px;'>USD ▾</span><span style='flex:1;font-size:13px;color:#101828;border:1px solid #eaecf0;border-radius:7px;padding:6px 10px;'>90,00</span><span style='background:#6434d0;color:#fff;font-size:12px;font-weight:600;border-radius:8px;padding:7px 16px;'>Payer</span></div></div></div>",
  },
  {
    id: 99,
    kicker: 'Gérer',
    title: 'Suivez et rapprochez chaque transaction',
    body: 'Chaque envoi indique son statut de paiement, son montant et sa passerelle : pour rapprocher vos paiements, il suffit de lire votre tableau de bord.',
    mediaHtml:
      "<div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:16px;'><div style='font-size:11px;font-weight:700;letter-spacing:.05em;text-transform:uppercase;color:#697586;margin-bottom:10px;'>Paiements</div><div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#101828;'><span>Atelier · Acme</span><span style='font-weight:600;'>70,00 $</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Payé</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#101828;'><span>Don · M. Roe</span><span style='font-weight:600;'>25,00 $</span><span style='font-size:10px;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;'>Payé</span></div><div style='display:flex;align-items:center;justify-content:space-between;font-size:12.5px;color:#697586;'><span>Commande · J. Lee</span><span style='font-weight:600;'>50,00 $</span><span style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:2px 8px;'>Échoué</span></div></div></div>",
  },
]
const c5_title = [
  {
    id: 4822,
    text: 'Ce pour quoi les équipes ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4823,
    text: 'se font payer',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_cards = [
  {
    id: 636,
    tag: 'Événements',
    tagColor: 'blue',
    title: 'Inscription à un événement',
    body: 'Encaissez billets et frais d’inscription dès que quelqu’un s’inscrit : pas d’étape de paiement séparée.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 639,
    tag: 'Commandes',
    tagColor: 'green',
    title: 'Commandes de produits',
    body: 'Transformez un bon de commande en paiement en ligne avec Stripe, PayPal ou Authorize.net et traitez davantage de commandes en ligne.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 637,
    tag: 'Adhésions',
    tagColor: 'violet',
    title: 'Renouvellements d’adhésion',
    body: 'Laissez vos membres renouveler et payer via un seul formulaire : les cotisations restent à jour sans allers-retours.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 638,
    tag: 'Associations',
    tagColor: 'amber',
    title: 'Collecte de dons',
    body: 'Acceptez des dons en ligne sécurisés et offrez à vos soutiens un moyen rapide et fiable de donner.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 640,
    tag: 'Services',
    tagColor: 'rose',
    title: 'Demandes de service',
    body: 'Encaissez le paiement avec la demande : vos clients réservent et paient en une seule étape.',
    mockHtml: null,
    icon: null,
  },
]
const c6_heading = [
  {
    id: 4820,
    text: 'Les entreprises se font payer avec Formester',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_testimonials = [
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
    id: 5,
    name: 'Deanna Bugalski',
    position: 'Founder/CEO',
    organization: 'Suggesterfy',
    comment:
      'Je cherchais depuis longtemps un produit pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé de nombreux logiciels et beaucoup étaient difficiles à utiliser et longs à prendre en main. Formester, lui, a été très simple à configurer, et l’utilisation est fluide ! Je le recommande vivement !',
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
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore le logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les pop-ups Paperform sur mes sites et ceux de mon mari par des formulaires Formester.',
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
    id: 35,
    name: 'Roger',
    position: 'Marketing Specialist',
    organization: 'BrightPath Technologies',
    comment:
      'J’utilise Formester pour créer mes formulaires et je suis vraiment impressionné. La plateforme est riche en fonctionnalités… Ce qui les distingue vraiment, c’est leur service client exceptionnel (réponse généralement en moins de 10 minutes). Les tarifs sont aussi très raisonnables… Je recommande vivement !\n',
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
const c7_title = [
  {
    id: 4821,
    text: 'Questions fréquentes sur le paiement en ligne',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2405,
    header: 'Comment créer un formulaire de paiement ?',
    body: 'Ajoutez un élément de paiement à n’importe quel formulaire, connectez votre passerelle (Stripe, PayPal ou Authorize.net), fixez le montant, puis publiez. Les répondants paient au moment de l’envoi.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2401,
    header: 'Quelles passerelles de paiement sont prises en charge ?',
    body: 'Formester prend en charge Stripe, PayPal et Authorize.net : vous pouvez donc utiliser le prestataire que vous avez déjà.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2402,
    header: 'Formester facture-t-il des frais de transaction en plus ?',
    body: 'Non. Formester n’ajoute aucun frais de transaction : vous ne payez que les frais de traitement habituels de votre prestataire de paiement.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2400,
    header: 'Les paiements sont-ils sécurisés et conformes PCI ?',
    body: 'Oui. Les paiements passent par votre passerelle via un paiement sécurisé et conforme PCI : les données de carte sont gérées par le prestataire et non stockées dans votre formulaire.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2403,
    header: 'Pour quoi puis-je encaisser des paiements ?',
    body: 'Tout ce que vous pouvez mettre dans un formulaire : frais d’événement et d’inscription, commandes de produits, dons, renouvellements d’adhésion et demandes de services payantes.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2404,
    header: 'Le paiement en ligne est-il disponible dans l’offre gratuite ?',
    body: 'Oui, vous pouvez commencer à encaisser des paiements gratuitement. Vous ne payez que les frais de traitement habituels de votre passerelle de paiement.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1584,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1585,
    link: lp('/pricing/'),
    text: 'Voir les tarifs',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: TITLE,
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: PAGE_URL,
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:47.584Z',
    },
    { hid: 'description', name: 'description', content: DESCRIPTION },
    { hid: 'og:site_name', name: 'og:site_name', content: TITLE },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: TITLE },
    { hid: 'og:description', property: 'og:description', content: DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'og:image:alt', name: 'og:image:alt', content: 'Logo Formester' },
    { hid: 'twitter:url', name: 'twitter:url', content: PAGE_URL },
    { name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Logo Formester' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    {
      hid: 'image',
      name: 'image',
      property: 'og:image',
      content: 'https://formester.com/formester-logo-meta-image.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: ['créer un formulaire de paiement', 'formulaire de paiement en ligne', 'formulaire avec paiement'],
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
        name: 'Comment créer un formulaire de paiement ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ajoutez un élément de paiement à n’importe quel formulaire, connectez votre passerelle (Stripe, PayPal ou Authorize.net), fixez le montant, puis publiez. Les répondants paient au moment de l’envoi.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Quelles passerelles de paiement sont prises en charge ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Formester prend en charge Stripe, PayPal et Authorize.net : vous pouvez donc utiliser le prestataire que vous avez déjà.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Formester facture-t-il des frais de transaction en plus ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Non. Formester n’ajoute aucun frais de transaction : vous ne payez que les frais de traitement habituels de votre prestataire de paiement.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Les paiements sont-ils sécurisés et conformes PCI ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Les paiements passent par votre passerelle via un paiement sécurisé et conforme PCI : les données de carte sont gérées par le prestataire et non stockées dans votre formulaire.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Pour quoi puis-je encaisser des paiements ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Tout ce que vous pouvez mettre dans un formulaire : frais d’événement et d’inscription, commandes de produits, dons, renouvellements d’adhésion et demandes de services payantes.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Le paiement en ligne est-il disponible dans l’offre gratuite ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui, vous pouvez commencer à encaisser des paiements gratuitement. Vous ne payez que les frais de traitement habituels de votre passerelle de paiement.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
