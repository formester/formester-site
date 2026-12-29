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

    <StatsBanner
      variant="band"
      eyebrow="Pourquoi c’est important"
      heading="Quand le réseau lâche, votre collecte continue"
      :stats="c2_stats"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Comment ça marche"
      description="Un formulaire hors ligne fonctionne entièrement sur l’appareil : une connexion absente n’arrête jamais un répondant et ne vous coûte aucune réponse."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <AlternatingRows
      eyebrow="Du hors ligne au en ligne"
      :title="c4_title"
      :rows="c4_rows"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Où les équipes l’utilisent"
      description="Partout où la connexion est peu fiable, les formulaires hors ligne permettent à votre équipe de collecter des données propres et complètes."
      columns="3"
      :title="c5_title"
      :cards="c5_cards"
      class="page-component-item"
    />

    <TestimonialsV2
      version="feature"
      note="Les témoignages ont été traduits de l’anglais."
      :heading="c6_heading"
      :testimonials="c6_testimonials"
      class="page-component-item"
    />

    <FaqSection centered :title="c7_title" :faqList="c7_faqList" class="page-component-item" />

    <CtaDark
      badge="Gratuit pour commencer"
      heading="Continuez à collecter, avec ou sans connexion"
      description="Créez un formulaire, activez le mode hors ligne et laissez votre équipe recueillir des réponses n’importe où : chaque envoi est synchronisé dès le retour en ligne."
      :buttons="c8_buttons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StatsBanner from '@/components/v2/StatsBanner.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const c0_description =
  'Envoyez vos répondants sur le terrain avec un formulaire hors ligne et continuez à collecter des données sans aucun réseau. Formester enregistre chaque envoi sur l’appareil et le synchronise automatiquement dès le retour en ligne, pour que rien ne soit jamais perdu.'
const c0_mockupHtml =
  "\u003Cstyle>.of-badge{display:inline-flex;align-items:center;gap:5px;font-size:9.5px;font-weight:700;border-radius:999px;padding:4px 9px;line-height:1;white-space:nowrap;}.of-dot{width:6px;height:6px;border-radius:50%;flex-shrink:0;}.of-state-off{animation:ofOff 7s ease-in-out infinite;}.of-state-sync{animation:ofSync 7s ease-in-out infinite;}.of-queue-row{display:flex;align-items:center;gap:9px;padding:9px 11px;border:1px solid #eaecf0;border-radius:9px;background:#fff;}.of-qmeta{display:flex;flex-direction:column;gap:2px;min-width:0;}.of-qname{font-size:11.5px;font-weight:600;color:#101828;line-height:1.1;}.of-qsub{font-size:9.5px;color:#697586;line-height:1.1;}.of-qtag{margin-left:auto;font-size:9px;font-weight:700;border-radius:999px;padding:3px 8px;line-height:1;white-space:nowrap;}.of-q-pend{color:#b54708;background:#fffaeb;animation:ofPend 7s ease-in-out infinite;}.of-q-done{color:#027a48;background:#ecfdf3;opacity:0;animation:ofDone 7s ease-in-out infinite;}.of-bar{position:absolute;inset:0;border-radius:inherit;}@keyframes ofOff{0%,40%{opacity:1;}52%,100%{opacity:0;position:absolute;}}@keyframes ofSync{0%,40%{opacity:0;}52%,100%{opacity:1;}}@keyframes ofPend{0%,46%{opacity:1;}58%,100%{opacity:0;}}@keyframes ofDone{0%,46%{opacity:0;}58%,100%{opacity:1;}}@media (prefers-reduced-motion:reduce){.of-state-off,.of-q-pend{animation:none!important;opacity:1!important;}.of-state-sync,.of-q-done{animation:none!important;opacity:0!important;}}\u003C/style><div style='max-width:430px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:12px 16px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:10px;font-size:12px;color:#697586;line-height:1.1;'>Inspection de site · appli terrain</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:11px;text-align:left;'><div style='display:grid;'><span class='of-badge of-state-off' style='grid-area:1/1;color:#b54708;background:#fffaeb;'><span class='of-dot' style='background:#f79009;'></span>Hors ligne : enregistrement sur l’appareil</span><span class='of-badge of-state-sync' style='grid-area:1/1;color:#027a48;background:#ecfdf3;'><span class='of-dot' style='background:#12b76a;'></span>De nouveau en ligne : 3 réponses synchronisées</span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S1</span><div class='of-qmeta'><span class='of-qname'>Site A : tablier du pont</span><span class='of-qsub'>Enregistré à 09:14</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>En attente</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Synchronisé</span></span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#7c4ce0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S2</span><div class='of-qmeta'><span class='of-qname'>Site B : drainage</span><span class='of-qsub'>Enregistré à 09:31</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>En attente</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Synchronisé</span></span></div><div class='of-queue-row'><span style='width:26px;height:26px;border-radius:50%;background:#9a73ea;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:10px;font-weight:700;line-height:1;flex-shrink:0;'>S3</span><div class='of-qmeta'><span class='of-qname'>Site C : signalisation</span><span class='of-qsub'>Enregistré à 10:02</span></div><span style='margin-left:auto;display:grid;'><span class='of-qtag of-q-pend' style='grid-area:1/1;'>En attente</span><span class='of-qtag of-q-done' style='grid-area:1/1;'>Synchronisé</span></span></div></div></div>"
const c0_title = [
  {
    id: 4815,
    text: 'Un formulaire hors ligne ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4814,
    text: 'qui collecte même sans internet',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1583,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1582,
    link: 'https://youtu.be/R1TDRabLWHM',
    text: 'Voir la démo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 92,
  text: 'Formulaires hors ligne',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_stats = [
  {
    id: 95,
    value: 'Zéro',
    label: 'connexion internet nécessaire pour remplir le formulaire',
  },
  {
    id: 96,
    value: 'Auto',
    label: 'synchronisation dès la reconnexion',
  },
  {
    id: 97,
    value: 'Rien',
    label: 'n’est perdu : chaque envoi reste sur l’appareil',
  },
]
const c3_title = [
  {
    id: 4810,
    text: 'Un formulaire hors ligne conçu pour fonctionner ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4806,
    text: 'où que vous soyez',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 630,
    tag: 'Fonctionne sans réseau',
    tagColor: 'violet',
    title: 'Remplir les formulaires entièrement hors ligne',
    body: 'Ouvrez le formulaire une fois et il continue de fonctionner sans Wi-Fi ni données mobiles. Les répondants répondent normalement, même dans les sous-sols, sur les sites isolés et dans les zones blanches.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;background:#fff;'><span style='width:24px;height:24px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M1 1l22 22'/><path d='M16.7 13.3a5 5 0 0 0-7.4 0'/><path d='M5 9.5a11 11 0 0 1 4-2.4'/><path d='M19.6 9.5A11 11 0 0 0 13 6.4'/><path d='M12 20h.01'/></svg></span><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.1;'>Aucune connexion : la collecte continue</span></div>",
    icon: null,
  },
  {
    id: 631,
    tag: 'Synchro auto',
    tagColor: 'green',
    title: 'Synchronisation dès la reconnexion',
    body: 'Dès que l’appareil trouve une connexion, chaque réponse en attente est envoyée automatiquement. Pas d’export manuel, pas de bouton à penser à presser.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:11px 13px;background:#fff;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.2'><path d='M21 12a9 9 0 0 0-9-9 9 9 0 0 0-6.7 3'/><path d='M3 12a9 9 0 0 0 9 9 9 9 0 0 0 6.7-3'/><path d='M21 3v5h-5'/><path d='M3 21v-5h5'/></svg></span><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.1;'>3 réponses synchronisées</span></div>",
    icon: null,
  },
  {
    id: 632,
    tag: 'Rien n’est perdu',
    tagColor: 'blue',
    title: 'Chaque envoi reste en sécurité',
    body: 'Les réponses sont stockées de façon sécurisée sur l’appareil jusqu’à leur synchronisation. Fermez l’appli ou tombez en panne de batterie : vos données sont toujours là, prêtes à être envoyées.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='width:14px;height:14px;border-radius:4px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='3'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-weight:600;'>Enregistré sur l’appareil</span><span style='margin-left:auto;color:#697586;'>3 envois</span></div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:3px 8px;'>Chiffré et sécurisé</span></div></div>",
    icon: null,
  },
]
const c4_title = [
  {
    id: 4807,
    text: 'De la zone blanche au tableau de bord ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4808,
    text: 'sans perdre un seul envoi',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_rows = [
  {
    id: 95,
    kicker: null,
    title: 'Les répondants remplissent le formulaire sans internet',
    body: 'Installez le formulaire comme une appli ou ouvrez-le une fois avec une connexion, puis emportez-le partout. Les gens répondent exactement comme en ligne : le formulaire se comporte de la même façon sans aucun réseau.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);overflow:hidden;'><div style='display:flex;align-items:center;gap:7px;padding:10px 13px;background:#fffaeb;border-bottom:1px solid #fde7b0;'><span style='width:6px;height:6px;border-radius:50%;background:#f79009;flex-shrink:0;'></span><span style='font-size:10px;font-weight:700;color:#b54708;line-height:1;'>Hors ligne : aucune connexion</span></div><div style='padding:14px;display:flex;flex-direction:column;gap:10px;text-align:left;'><div><div style='font-size:10px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Nom de l’inspecteur</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 10px;font-size:11.5px;line-height:1.1;color:#101828;'>Priya Sharma</div></div><div><div style='font-size:10px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>État général</div><div style='border:1px solid #6434d0;background:#fbfaff;border-radius:8px;padding:8px 10px;font-size:11.5px;line-height:1.1;color:#101828;'>Bon</div></div></div></div>",
  },
  {
    id: 96,
    kicker: null,
    title: 'Chaque réponse est enregistrée localement et mise en file d’attente',
    body: 'À chaque envoi, les réponses sont stockées de façon sécurisée sur l’appareil et mises en file d’attente. La file s’allonge tout au long de la journée, sans réseau et sans rien perdre.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:9px 11px;background:#fff;'><span style='width:22px;height:22px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 6v6l4 2'/><circle cx='12' cy='12' r='9'/></svg></span><span style='font-size:11px;font-weight:600;color:#101828;line-height:1.1;'>Envoi enregistré</span><span style='margin-left:auto;font-size:9px;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;line-height:1;'>En attente</span></div><div style='display:flex;align-items:center;gap:9px;border:1px solid #eaecf0;border-radius:10px;padding:9px 11px;background:#fff;'><span style='width:22px;height:22px;border-radius:6px;background:#fffaeb;color:#b54708;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 6v6l4 2'/><circle cx='12' cy='12' r='9'/></svg></span><span style='font-size:11px;font-weight:600;color:#101828;line-height:1.1;'>Envoi enregistré</span><span style='margin-left:auto;font-size:9px;font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;line-height:1;'>En attente</span></div><div style='font-size:10px;color:#697586;line-height:1.3;padding-left:2px;'>2 envois en attente de synchronisation</div></div>",
  },
  {
    id: 97,
    kicker: null,
    title: 'Tout est envoyé automatiquement dès que vous êtes en ligne',
    body: 'Une fois revenu dans une zone couverte, la file se vide d’elle-même et chaque réponse arrive dans votre tableau de bord Formester, prête à être consultée, exportée ou intégrée à votre workflow.',
    mediaHtml:
      "<div style='max-width:300px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);overflow:hidden;'><div style='display:flex;align-items:center;gap:7px;padding:10px 13px;background:#ecfdf3;border-bottom:1px solid #c7e9d3;'><span style='width:6px;height:6px;border-radius:50%;background:#12b76a;flex-shrink:0;'></span><span style='font-size:10px;font-weight:700;color:#027a48;line-height:1;'>De nouveau en ligne : synchronisé</span></div><div style='padding:14px;display:flex;flex-direction:column;gap:9px;text-align:left;'><div style='display:flex;align-items:center;gap:9px;'><span style='width:22px;height:22px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span><span style='font-size:11.5px;font-weight:600;color:#101828;line-height:1.1;'>3 réponses synchronisées</span></div><div style='font-size:10px;color:#697586;line-height:1.3;'>Tous les envois du terrain sont maintenant dans votre tableau de bord.</div></div></div>",
  },
]
const c5_title = [
  {
    id: 4809,
    text: 'Conçu pour le travail qui se fait ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4812,
    text: 'hors réseau',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c5_cards = [
  {
    id: 627,
    tag: 'Enquêtes terrain',
    tagColor: 'violet',
    title: 'Des sondages sur le terrain',
    body: 'Menez des sondages en porte-à-porte, agricoles ou de recherche dans des zones isolées. Recueillez chaque réponse sur l’appareil et synchronisez tout le lot dès que vous retrouvez du réseau.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M9 11l3 3 8-8'/><path d='M20 12v6a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h9'/></svg></span><div style='font-size:11px;line-height:1.3;color:#475467;'>48 sondages collectés <span style='font-weight:700;color:#101828;'>hors ligne</span></div></div>",
    icon: null,
  },
  {
    id: 628,
    tag: 'Événements',
    tagColor: 'green',
    title: 'Des événements au Wi-Fi capricieux',
    body: 'Recueillez inscriptions, scans de leads et retours lors de conférences et dans des lieux où le réseau sature face à la foule, sans perdre une seule inscription.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='border:1px solid #6434d0;background:#fbfaff;border-radius:8px;padding:7px 10px;font-size:11px;line-height:1.1;color:#101828;'>Lead du stand : enregistré</div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#b54708;background:#fffaeb;border-radius:999px;padding:3px 8px;'>En attente · synchronisation plus tard</span></div></div>",
    icon: null,
  },
  {
    id: 629,
    tag: 'Inspections',
    tagColor: 'blue',
    title: 'Inspections en zone isolée',
    body: 'Documentez vos visites de site, contrôles de sécurité et audits d’équipements dans des lieux sans couverture. Les photos et les réponses restent en sécurité sur l’appareil jusqu’à leur envoi.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.1;color:#101828;'><span style='font-weight:600;'>Liste de contrôle</span><span style='margin-left:auto;color:#697586;'>12 / 12 terminés</span></div><div style='display:flex;align-items:center;gap:8px;font-size:9.5px;line-height:1;'><span style='font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>Enregistré sur l’appareil</span></div></div>",
    link: lp('/inspection-form-builder/'),
    linkText: 'Créer un formulaire d’inspection',
    icon: null,
  },
]
const c6_heading = [
  {
    id: 4813,
    text: 'Les équipes font confiance à Formester pour recueillir chaque réponse',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_testimonials = [
  {
    id: 1,
    name: 'Dr. Michele Ross',
    position: 'Founder',
    organization: 'Infused Health',
    comment:
      'Je migre mes formulaires depuis Paperform, que j’utilise depuis plus de 4 ans. J’adore ce logiciel jusqu’ici ! J’ai déjà remplacé les formulaires intégrés et les popups Paperform de mes sites et de ceux de mon mari par des formulaires Formester',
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
      'Formester est vraiment facile à utiliser et c’est une excellente alternative à Typeform. Nous l’utilisons pour les appels à communications, les inscriptions de leads, les retours et les sondages, et on ne peut pas faire plus simple.',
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
      'Formester est assez simple pour les non-développeurs et assez sophistiqué pour les développeurs. Pouvoir choisir entre simplicité et complexité est, je pense, l’un des points forts de ce produit. De plus, le fondateur est disponible pour répondre aux questions et aux doutes, ce qui n’arrive pas tous les jours.',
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
      'Je cherchais depuis longtemps un produit pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé de nombreux logiciels et beaucoup se sont révélés difficiles à utiliser et longs à prendre en main. Mais Formester a été très facile à configurer, et l’utilisation est fluide ! Je le recommande vivement !',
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
    comment: 'J’apprécie vraiment Formester. C’est clair et direct, et ça fait bien ce que c’est censé faire.',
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
      'Le générateur de formulaire IA de Formester a transformé la rapidité avec laquelle nous créons des formulaires. Le créateur par glisser-déposer associé aux modèles générés par l’IA me permet de lancer un sondage en quelques minutes, pas en quelques heures. La logique conditionnelle, l’import de fichiers et les intégrations fluides le rendent incroyablement polyvalent, et les options de personnalisation permettent à chaque formulaire de respecter parfaitement notre charte. Leur équipe de support est aussi exceptionnelle. C’est le seul outil de formulaires et de sondages que nous recommandons',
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
      'J’utilise Formester pour créer mes formulaires et je suis vraiment impressionné. La plateforme est riche en fonctionnalités… Ce qui les distingue vraiment, c’est leur service client exceptionnel (réponses en général en moins de 10 minutes). Le prix est aussi très raisonnable… Je le recommande vivement !\n',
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
    id: 4811,
    text: 'FAQ sur les formulaires hors ligne',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c7_faqList = [
  {
    id: 2394,
    header: 'Comment fonctionnent les formulaires hors ligne dans Formester ?',
    body: 'Sans internet, le formulaire continue de fonctionner et enregistre chaque réponse sur l’appareil. Dès que vous êtes de nouveau en ligne, chaque envoi enregistré est synchronisé automatiquement avec votre compte Formester, sans envoi manuel.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2395,
    header: 'Puis-je utiliser un formulaire hors ligne sur un téléphone ou une tablette ?',
    body: 'Oui. Le créateur de formulaires hors ligne de Formester fonctionne sur Android, iOS, tablettes et ordinateurs portables. Vous pouvez même installer le formulaire comme une appli : il s’ouvre et collecte des données partout, avec ou sans connexion.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2396,
    header: 'Mes données seront-elles conservées si l’appareil s’éteint ?',
    body: 'Oui. Chaque envoi est stocké localement sur l’appareil et reste en sécurité jusqu’à sa synchronisation en ligne : une batterie vide ou une appli fermée ne vous coûte jamais une réponse.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2397,
    header: 'Les formulaires hors ligne se synchronisent-ils automatiquement dès qu’internet est disponible ?',
    body: 'Oui. Dès que l’appareil se reconnecte, toutes les réponses en attente sont envoyées d’elles-mêmes. Vous n’avez rien à presser : les envois apparaissent simplement dans votre tableau de bord.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2398,
    header: 'Quels secteurs profitent le plus des formulaires hors ligne ?',
    body: 'Toute équipe qui collecte des données loin d’un réseau fiable : intervention sur le terrain et construction, santé et visites à domicile, éducation, événements et commerce. Les formulaires hors ligne maintiennent la collecte sur les sites isolés et dans les zones à faible couverture.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2399,
    header: 'Faut-il savoir coder pour créer un formulaire hors ligne ?',
    body: 'Non. Créez votre formulaire avec le créateur par glisser-déposer de Formester, activez le mode hors ligne dans les paramètres avancés du formulaire et partagez-le : aucune configuration technique ni code n’est nécessaire.',
    body_markdown: null,
    list: [],
  },
]
const c8_buttons = [
  {
    id: 1580,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1581,
    link: lp('/pricing/'),
    text: 'Voir les tarifs',
    type: 'White',
    showArrow: false,
  },
]

useLocalizedHead()

useHead({
  title: 'Formulaire hors ligne : collectez des réponses sans internet',
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/fr/formulaire-hors-ligne/',
    },
  ],
  meta: [
    {
      property: 'article:modified_time',
      content: '2026-06-15T10:45:34.579Z',
    },
    {
      hid: 'description',
      name: 'description',
      content:
        'Collectez des réponses sans connexion. Le formulaire hors ligne de Formester enregistre les envois sur l’appareil et les synchronise dès le retour en ligne.',
    },
    {
      hid: 'og:site_name',
      name: 'og:site_name',
      content: 'Formulaire hors ligne : collectez des réponses sans internet',
    },
    {
      hid: 'og:type',
      property: 'og:type',
      content: 'website',
    },
    {
      hid: 'og:url',
      property: 'og:url',
      content: 'https://formester.com/fr/formulaire-hors-ligne/',
    },
    {
      hid: 'og:title',
      property: 'og:title',
      content: 'Formulaire hors ligne : collectez des réponses sans internet',
    },
    {
      hid: 'og:description',
      property: 'og:description',
      content:
        'Collectez des réponses sans connexion. Le formulaire hors ligne de Formester enregistre les envois sur l’appareil et les synchronise dès le retour en ligne.',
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
      content: 'https://formester.com/fr/formulaire-hors-ligne/',
    },
    {
      name: 'twitter:site',
      content: '@_formester_',
    },
    {
      hid: 'twitter:title',
      name: 'twitter:title',
      content: 'Formulaire hors ligne : collectez des réponses sans internet',
    },
    {
      hid: 'twitter:description',
      name: 'twitter:description',
      content:
        'Collectez des réponses sans connexion. Le formulaire hors ligne de Formester enregistre les envois sur l’appareil et les synchronise dès le retour en ligne.',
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
      content: ['formulaire hors ligne'],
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
        name: 'Comment fonctionnent les formulaires hors ligne dans Formester ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Sans internet, le formulaire continue de fonctionner et enregistre chaque réponse sur l’appareil. Dès que vous êtes de nouveau en ligne, chaque envoi enregistré est synchronisé automatiquement avec votre compte Formester, sans envoi manuel.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Puis-je utiliser un formulaire hors ligne sur un téléphone ou une tablette ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Le créateur de formulaires hors ligne de Formester fonctionne sur Android, iOS, tablettes et ordinateurs portables. Vous pouvez même installer le formulaire comme une appli : il s’ouvre et collecte des données partout, avec ou sans connexion.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Mes données seront-elles conservées si l’appareil s’éteint ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Chaque envoi est stocké localement sur l’appareil et reste en sécurité jusqu’à sa synchronisation en ligne : une batterie vide ou une appli fermée ne vous coûte jamais une réponse.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Les formulaires hors ligne se synchronisent-ils automatiquement dès qu’internet est disponible ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Dès que l’appareil se reconnecte, toutes les réponses en attente sont envoyées d’elles-mêmes. Vous n’avez rien à presser : les envois apparaissent simplement dans votre tableau de bord.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Quels secteurs profitent le plus des formulaires hors ligne ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Toute équipe qui collecte des données loin d’un réseau fiable : intervention sur le terrain et construction, santé et visites à domicile, éducation, événements et commerce. Les formulaires hors ligne maintiennent la collecte sur les sites isolés et dans les zones à faible couverture.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Faut-il savoir coder pour créer un formulaire hors ligne ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Non. Créez votre formulaire avec le créateur par glisser-déposer de Formester, activez le mode hors ligne dans les paramètres avancés du formulaire et partagez-le : aucune configuration technique ni code n’est nécessaire.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
