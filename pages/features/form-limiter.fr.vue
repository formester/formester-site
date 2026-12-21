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
      :label="`Utilisé par plus de ${TEAM_COUNT} équipes dans le monde`"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Ce que vous pouvez limiter"
      :description="c2_description"
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <ComparisonTable
      eyebrow="Pourquoi c’est utile"
      colUs="Avec le limiteur de Formester"
      colThem="Fermeture manuelle"
      :note="c3_note"
      :title="c3_title"
      :rows="c3_rows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Où les équipes l’utilisent"
      description="Partout où il y a un nombre fixe ou une échéance, un plafond de réponses et une date de fermeture garantissent l’équité et le respect du calendrier."
      columns="4"
      :title="c4_title"
      :cards="c4_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      :heading="c5_heading"
      note="Les témoignages ont été traduits de l’anglais."
      :testimonials="c5_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c6_title" :faqList="c6_faqList" class="page-component-item" />

    <CtaDark
      badge="Gratuit pour commencer"
      heading="Plafonnez, planifiez, et passez à autre chose"
      description="Fixez une limite de réponses et les dates d’ouverture et de fermeture de votre formulaire, puis laissez Formester compter à votre place."
      :buttons="c7_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import CardGrid from '@/components/v2/CardGrid.vue'
import ComparisonTable from '@/components/v2/ComparisonTable.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()
const PAGE_URL = 'https://formester.com/fr/limiter-les-reponses-formulaire/'
const TITLE = 'Limiter les réponses d’un formulaire en ligne'
const DESCRIPTION =
  'Limiter les réponses d’un formulaire : plafond, dates d’ouverture et de fermeture. Formester le ferme tout seul. Gratuit, sans code.'

const c0_description =
  'Pour limiter les réponses d’un formulaire, fixez le nombre de réponses acceptées et les dates pendant lesquelles il reste ouvert. Formester compte chaque envoi et ferme le formulaire automatiquement une fois la limite atteinte : pas de surveillance manuelle, pas de réponses en trop.'
const c0_mockupHtml =
  "\u003Cstyle>.fl-fill{width:42%;animation:flFill 7s ease-in-out infinite;}.fl-count{animation:flCount 7s ease-in-out infinite;}.fl-c1{animation-delay:0s;}.fl-open{animation:flOpen 7s ease-in-out infinite;}.fl-closed{opacity:0;transform:scale(.94);animation:flClosed 7s ease-in-out infinite;}.fl-bar{animation:flBar 7s ease-in-out infinite;}@keyframes flFill{0%{width:42%;}40%{width:100%;}100%{width:100%;}}@keyframes flBar{0%,38%{background:#6434d0;}48%,100%{background:#d92d20;}}@keyframes flCount{0%,38%{opacity:1;}46%,100%{opacity:0;}}@keyframes flOpen{0%,38%{opacity:1;}46%,100%{opacity:0;}}@keyframes flClosed{0%,42%{opacity:0;transform:scale(.94);}54%,100%{opacity:1;transform:scale(1);}}@media (prefers-reduced-motion:reduce){.fl-fill{width:100%!important;animation:none!important;}.fl-bar{background:#d92d20!important;animation:none!important;}.fl-count,.fl-open{opacity:0!important;animation:none!important;}.fl-closed{opacity:1!important;transform:scale(1)!important;animation:none!important;}}\u003C/style><div style='max-width:430px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;line-height:1;'>app.formester.com · Inscription à l’événement</span></div><div style='padding:20px 18px;text-align:left;'><div style='display:flex;align-items:baseline;gap:8px;margin-bottom:5px;'><span style='font-size:10px;font-weight:700;letter-spacing:.06em;text-transform:uppercase;color:#98a2b3;line-height:1;'>Réponses</span><span style='margin-left:auto;display:flex;align-items:baseline;gap:3px;line-height:1;'><span class='fl-count fl-c1' style='font-size:24px;font-weight:800;color:#101828;line-height:1;'>100</span><span style='font-size:13px;font-weight:600;color:#98a2b3;line-height:1;'>/ 100</span></span></div><div style='height:12px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div class='fl-fill fl-bar' style='height:100%;border-radius:999px;'></div></div><div style='position:relative;margin-top:16px;min-height:128px;'><div class='fl-open' style='display:flex;flex-direction:column;gap:11px;'><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:5px;line-height:1.1;'>Votre nom</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>Jordan Lee</div></div><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:5px;line-height:1.1;'>Places</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>2</div></div></div><div class='fl-closed' style='position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:9px;border:1px solid #fecdca;background:#fef3f2;border-radius:12px;padding:16px;'><span style='width:38px;height:38px;border-radius:50%;background:#fee4e2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;'><svg width='19' height='19' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><rect x='4' y='10' width='16' height='10' rx='2'/><path d='M8 10V7a4 4 0 0 1 8 0v3'/></svg></span><span style='font-size:13.5px;font-weight:700;color:#b42318;line-height:1.2;text-align:center;'>Formulaire fermé : limite atteinte</span><span style='font-size:11px;color:#b42318;line-height:1.3;text-align:center;opacity:.85;'>Merci ! Nous avons atteint la capacité maximale de cet événement.</span></div></div></div></div>"
const c0_title = [
  {
    id: 4767,
    text: 'Limiter les réponses d’un formulaire : ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4766,
    text: 'fermez-le dès que le plafond est atteint',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1562,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1563,
    link: 'https://youtu.be/FtqDS0H9hdk',
    text: 'Voir la démo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 87,
  text: 'Limiteur de réponses',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_description =
  'Plafonnez le nombre de réponses, planifiez l’ouverture et la fermeture du formulaire, ou faites les deux. Dès qu’une des limites est atteinte, Formester ferme le formulaire pour vous et affiche un message clair à sa place.'
const c2_title = [
  {
    id: 4765,
    text: 'Deux façons de ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4760,
    text: 'contrôler votre formulaire',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 591,
    tag: 'Plafond de réponses',
    tagColor: 'violet',
    title: 'Fixez un nombre maximal de réponses',
    body: 'Décidez du nombre d’envois que vous acceptez. Formester compte chaque réponse et arrête le formulaire à l’instant où votre plafond est atteint : vous ne collectez jamais plus que prévu.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:9px;'><div style='display:flex;align-items:baseline;gap:6px;line-height:1;'><span style='font-size:11px;font-weight:600;color:#475467;line-height:1;'>Limite</span><span style='margin-left:auto;font-size:13px;font-weight:700;color:#101828;line-height:1;'>96<span style='color:#98a2b3;font-weight:600;'> / 100</span></span></div><div style='height:9px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:96%;height:100%;background:#6434d0;border-radius:999px;'></div></div><div style='font-size:10px;color:#697586;line-height:1.2;'>Fermeture automatique à 100</div></div>",
    icon: null,
  },
  {
    id: 592,
    tag: 'Dates d’ouverture et de fermeture',
    tagColor: 'blue',
    title: 'Planifiez une date de début et de fin',
    body: 'Choisissez une date et une heure de début pour commencer à accepter des réponses, et une date de fin pour arrêter. Laissez un champ vide pour ouvrir à la publication ou rester ouvert jusqu’à ce que vous fermiez le formulaire vous-même.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:18px;height:18px;border-radius:5px;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-weight:600;'>Ouverture</span><span style='margin-left:auto;color:#697586;'>1 juin, 9 h 00</span></div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:18px;height:18px;border-radius:5px;background:#fef3f2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><path d='M18 6 6 18M6 6l12 12'/></svg></span><span style='font-weight:600;'>Fermeture</span><span style='margin-left:auto;color:#697586;'>7 juin, 18 h 00</span></div></div>",
    icon: null,
  },
  {
    id: 593,
    tag: 'Fermeture automatique',
    tagColor: 'green',
    title: 'Un message clair une fois fermé',
    body: 'Une fois le plafond ou la date de fin atteint, les visiteurs voient un message de formulaire fermé au lieu du formulaire : ceux qui arrivent en retard savent qu’ils sont passés à côté, sans réponses à moitié remplies.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;align-items:center;gap:7px;border:1px solid #fecdca;background:#fef3f2;border-radius:10px;padding:12px;'><span style='width:26px;height:26px;border-radius:50%;background:#fee4e2;color:#b42318;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><rect x='4' y='10' width='16' height='10' rx='2'/><path d='M8 10V7a4 4 0 0 1 8 0v3'/></svg></span><span style='font-size:11.5px;font-weight:700;color:#b42318;line-height:1.2;text-align:center;'>Ce formulaire est maintenant fermé</span></div>",
    icon: null,
  },
]
const c3_note =
  'Sans limiteur, seule une personne qui actualise le nombre de réponses vous évite de collecter trop. Formester fait le décompte et ferme le formulaire dès que le plafond ou la date de fin est atteint.'
const c3_title = [
  {
    id: 4763,
    text: 'Un formulaire plafonné ou ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4758,
    text: 'une surveillance à la main',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_rows = [
  {
    id: 83,
    feature: 'Fermeture au plafond',
    us: 'Se ferme automatiquement à la limite',
    them: 'Vous surveillez le compteur et vous fermez',
  },
  {
    id: 81,
    feature: 'Ouverture et fermeture planifiées',
    us: 'Dates de début et de fin fixées à l’avance',
    them: 'Penser à l’ouvrir et à le fermer',
  },
  {
    id: 79,
    feature: 'Réponses au-delà de la limite',
    us: 'Se ferme à la limite',
    them: 'Des réponses en trop passent',
  },
  {
    id: 84,
    feature: 'Arrivées tardives',
    us: 'Un message de fermeture clair',
    them: 'Envoi dans un formulaire qui devrait être fermé',
  },
  {
    id: 80,
    feature: 'Hors des heures de travail',
    us: 'Se ferme à 2 h du matin sans vous',
    them: 'Seulement si quelqu’un surveille',
  },
  {
    id: 82,
    feature: 'Mise en place',
    us: 'Quelques interrupteurs dans Settings, Access and scheduling',
    them: 'Surveillance manuelle sans fin',
  },
]
const c4_title = [
  {
    id: 4759,
    text: 'Conçu pour tout ce qui a ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4762,
    text: 'une capacité fixe',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 594,
    tag: 'Événements',
    tagColor: 'violet',
    title: 'Événements à places limitées',
    body: 'Plafonnez les inscriptions au nombre de places disponibles. Le formulaire se ferme tout seul quand il est plein : la salle n’est jamais en surréservation.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:baseline;gap:6px;line-height:1;'><span style='font-size:11px;font-weight:600;color:#101828;line-height:1;'>Places prises</span><span style='margin-left:auto;font-size:12px;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>50 / 50</span></div><div style='font-size:10px;font-weight:700;color:#b42318;background:#fef3f2;border-radius:999px;padding:3px 8px;line-height:1;align-self:flex-start;'>Complet · fermé</div></div>",
    icon: null,
  },
  {
    id: 595,
    tag: 'Promotions',
    tagColor: 'amber',
    title: 'Jeux concours aux N premiers',
    body: 'Ne récompensez que les N premières personnes qui répondent. Fixez le plafond et une date limite pour que l’offre se ferme dès que le quota ou le temps est épuisé : aucune participation tardive.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>200 premiers seulement</span><span style='margin-left:auto;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:2px 8px;'>183 réservés</span></div><div style='height:8px;border-radius:999px;background:#f2f4f7;overflow:hidden;'><div style='width:91%;height:100%;background:#6434d0;border-radius:999px;'></div></div></div>",
    icon: null,
  },
  {
    id: 597,
    tag: 'Recrutement',
    tagColor: 'blue',
    title: 'Candidatures plafonnées',
    body: 'Arrêtez d’accepter des candidatures une fois votre présélection réunie, pour que votre équipe examine un lot défini plutôt qu’une file sans fin.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>Candidatures</span><span style='margin-left:auto;color:#697586;'>75 / 75</span></div><div style='display:flex;align-items:center;gap:7px;font-size:10px;line-height:1.1;'><span style='font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>Présélection complète</span></div></div>",
    icon: null,
  },
  {
    id: 596,
    tag: 'Sondages',
    tagColor: 'green',
    title: 'Sondages limités dans le temps',
    body: 'Ouvrez un sondage pendant une période donnée pour que toutes les réponses arrivent dans le même créneau. Un calendrier homogène garde vos données propres et comparables.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:16px;height:16px;border-radius:4px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='10' height='10' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.4'><circle cx='12' cy='12' r='9'/><path d='M12 7v5l3 2'/></svg></span><span style='font-weight:600;'>Ouvert</span><span style='margin-left:auto;color:#697586;'>du lun. au ven.</span></div><div style='font-size:10px;color:#697586;line-height:1.2;'>Même période pour tous</div></div>",
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4761,
    text: 'Les équipes gardent la main avec Formester',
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
    id: 4764,
    text: 'Questions fréquentes sur le limiteur de formulaire',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2364,
    header: 'Qu’est-ce que le limiteur de formulaire de Formester ?',
    body: 'Un limiteur de formulaire permet de contrôler combien de personnes peuvent envoyer votre formulaire et pendant combien de temps il reste ouvert. Avec le limiteur de Formester, vous pouvez fixer un plafond de réponses ainsi qu’une date de début et de fin sur n’importe quel formulaire en ligne. Une fois la limite atteinte, le formulaire se ferme automatiquement.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2365,
    header: 'Puis-je fixer une limite de temps sur un formulaire Formester ?',
    body: 'Oui. Choisissez une date et une heure de début, puis une date et une heure de fin, pour que le formulaire Formester ne soit disponible que sur une période précise. Laissez le début vide pour ouvrir dès la publication, ou la fin vide pour continuer à collecter jusqu’à ce que vous le fermiez vous-même.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2366,
    header: 'Comment limiter les envois d’un formulaire dans Formester ?',
    body: 'Ouvrez votre formulaire dans Formester, allez dans Settings, puis dans Access and scheduling. Activez la date d’ouverture, la date de fermeture ou la limite d’envois, puis saisissez les dates ou le nombre. Vous pouvez utiliser les trois ensemble pour contrôler à la fois la durée et le nombre d’envois possibles.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2369,
    header: 'Formester peut-il cesser d’accepter les envois après un nombre de réponses ?',
    body: 'Oui. Fixez un nombre maximal de réponses pour ne plus accepter d’envois au-delà d’un certain nombre. Formester compte chaque réponse et ferme le formulaire dès que le plafond est atteint : vous ne collectez jamais plus que prévu.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2367,
    header: 'Un formulaire Formester se ferme-t-il automatiquement à la limite de réponses ?',
    body: 'Oui. Dès que votre formulaire atteint la limite de réponses ou la date de fin, il se ferme automatiquement, sans aucune action de votre part. Les visiteurs qui arrivent ensuite voient votre message de fermeture au lieu du formulaire.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2368,
    header: 'Le limiteur de formulaire de Formester est-il gratuit ?',
    body: 'Oui. Formester propose le limiteur de formulaire dans son offre gratuite : vous pouvez plafonner les réponses et planifier l’ouverture et la fermeture sans rien payer.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1560,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1561,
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
      content: '2026-06-15T10:45:50.650Z',
    },
    {
      hid: 'description',
      name: 'description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: TITLE,
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: PAGE_URL,
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: TITLE,
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content: DESCRIPTION,
    },
    {
      hid: 'og:image',
      property: 'og:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_form_limiter_feature_page_hero_image_792b6a6df6.png',
    },
    {
      hid: 'og:image:alt',
      name: 'og:image:alt',
      content: TITLE,
    },
    {
      hid: 'twitter:url',
      name: 'twitter:url',
      content: PAGE_URL,
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: TITLE,
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content: DESCRIPTION,
    },
    {
      hid: 'twitter:image',
      name: 'twitter:image',
      content:
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_form_limiter_feature_page_hero_image_792b6a6df6.png',
    },
    {
      hid: 'twitter:image:alt',
      name: 'twitter:image:alt',
      content: TITLE,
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
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_form_limiter_feature_page_hero_image_792b6a6df6.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: ['limiter les réponses formulaire', 'limiter le nombre de réponses d’un formulaire'],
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
        name: 'Qu’est-ce que le limiteur de formulaire de Formester ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Un limiteur de formulaire permet de contrôler combien de personnes peuvent envoyer votre formulaire et pendant combien de temps il reste ouvert. Avec le limiteur de Formester, vous pouvez fixer un plafond de réponses ainsi qu’une date de début et de fin sur n’importe quel formulaire en ligne. Une fois la limite atteinte, le formulaire se ferme automatiquement.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Puis-je fixer une limite de temps sur un formulaire Formester ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Choisissez une date et une heure de début, puis une date et une heure de fin, pour que le formulaire Formester ne soit disponible que sur une période précise. Laissez le début vide pour ouvrir dès la publication, ou la fin vide pour continuer à collecter jusqu’à ce que vous le fermiez vous-même.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Comment limiter les envois d’un formulaire dans Formester ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Ouvrez votre formulaire dans Formester, allez dans Settings, puis dans Access and scheduling. Activez la date d’ouverture, la date de fermeture ou la limite d’envois, puis saisissez les dates ou le nombre. Vous pouvez utiliser les trois ensemble pour contrôler à la fois la durée et le nombre d’envois possibles.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Formester peut-il cesser d’accepter les envois après un nombre de réponses ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Fixez un nombre maximal de réponses pour ne plus accepter d’envois au-delà d’un certain nombre. Formester compte chaque réponse et ferme le formulaire dès que le plafond est atteint : vous ne collectez jamais plus que prévu.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Un formulaire Formester se ferme-t-il automatiquement à la limite de réponses ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Dès que votre formulaire atteint la limite de réponses ou la date de fin, il se ferme automatiquement, sans aucune action de votre part. Les visiteurs qui arrivent ensuite voient votre message de fermeture au lieu du formulaire.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Le limiteur de formulaire de Formester est-il gratuit ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Formester propose le limiteur de formulaire dans son offre gratuite : vous pouvez plafonner les réponses et planifier l’ouverture et la fermeture sans rien payer.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
