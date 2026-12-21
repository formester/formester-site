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
      eyebrow="Pourquoi c’est utile"
      :description="c2_description"
      columns="3"
      :title="c2_title"
      :cards="c2_cards"
      class="page-component-item"
    />

    <StickyStepsSection
      badge="Comment ça marche"
      heading="Configurez votre réponse automatique en trois étapes"
      description="Ajoutez une réponse automatique, rédigez le message avec le rappel de champ @, puis connectez votre messagerie : Formester l’envoie ensuite à chaque envoi du formulaire."
      background="#f9fafb"
      :steps="c3_steps"
      :buttons="c3_buttons"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Où les équipes l’utilisent"
      description="Partout où un formulaire met fin à une conversation, une réponse automatique la prolonge : elle confirme, rassure et indique la suite."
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
      heading="Répondez à chaque personne, automatiquement"
      description="Ajoutez une réponse automatique, rédigez l’e-mail une seule fois avec le rappel de champ @, et laissez Formester envoyer une réponse personnalisée à chaque envoi."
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
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()
const PAGE_URL = 'https://formester.com/fr/reponse-automatique-formulaire/'
const TITLE = 'Réponse automatique de formulaire par e-mail'
const DESCRIPTION =
  'Envoyez une réponse automatique de formulaire dès qu’une personne l’envoie : confirmation ou remerciement avec ses réponses, depuis votre adresse.'

const c0_description =
  'Rédigez une seule fois votre confirmation ou votre remerciement : Formester l’envoie à chaque personne dès qu’elle valide le formulaire. Cette réponse automatique de formulaire reprend ses propres réponses grâce au rappel de champ @, joint une copie de sa réponse et part de votre propre adresse, automatiquement, à chaque fois.'
const c0_mockupHtml =
  "<style>.ar-btn{position:relative;overflow:hidden;}.ar-press{animation:arPress 6s ease-in-out infinite;}@keyframes arPress{0%,6%{transform:scale(1);}10%{transform:scale(.96);}14%,100%{transform:scale(1);}}.ar-sent{opacity:0;animation:arSent 6s ease-in-out infinite;}@keyframes arSent{0%,12%{opacity:0;}18%,100%{opacity:1;}}.ar-mail{opacity:0;transform:translateY(14px);animation:arMail 6s ease-in-out infinite;}@keyframes arMail{0%,16%{opacity:0;transform:translateY(14px);}26%,100%{opacity:1;transform:translateY(0);}}.ar-check{transform:scale(.4);opacity:0;animation:arCheck 6s ease-in-out infinite;}@keyframes arCheck{0%,28%{transform:scale(.4);opacity:0;}36%{transform:scale(1.15);opacity:1;}42%,100%{transform:scale(1);opacity:1;}}@media (prefers-reduced-motion:reduce){.ar-press,.ar-sent,.ar-mail,.ar-check{animation:none !important;opacity:1 !important;transform:none !important;}}</style><div style='max-width:420px;margin:0 auto;display:flex;flex-direction:column;gap:14px;'><div style='background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:11px 15px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:11px;height:11px;border-radius:50%;background:#ff6058;'></span><span style='width:11px;height:11px;border-radius:50%;background:#ffbd2e;'></span><span style='width:11px;height:11px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:8px;font-size:11px;line-height:1;color:#697586;'>formester.com/f/contact</span></div><div style='padding:16px;display:flex;flex-direction:column;gap:11px;text-align:left;'><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>Nom</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>Jordan Reyes</div></div><div><div style='font-size:11px;font-weight:600;color:#475467;margin-bottom:4px;line-height:1.1;'>E-mail</div><div style='border:1px solid #eaecf0;border-radius:9px;padding:9px 11px;font-size:12.5px;line-height:1.1;color:#101828;'>jordan@brightlabs.co</div></div><button class='ar-btn ar-press' style='margin-top:2px;width:100%;border:0;border-radius:9px;background:#6434d0;color:#fff;font-size:12.5px;font-weight:700;line-height:1;padding:11px 0;cursor:default;'>Envoyer</button><div class='ar-sent' style='display:flex;align-items:center;justify-content:center;gap:6px;font-size:10.5px;font-weight:600;line-height:1;color:#027a48;'><span style='width:14px;height:14px;border-radius:50%;background:#ecfdf3;display:inline-flex;align-items:center;justify-content:center;'><svg width='9' height='9' viewBox='0 0 24 24' fill='none' stroke='#027a48' stroke-width='3'><path d='M5 12l4 4L19 6'/></svg></span>Envoyé · réponse automatique en route</div></div></div><div style='display:flex;justify-content:center;color:#b9a6ec;'><svg width='20' height='20' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2.4'><path d='M12 5v14M5 12l7 7 7-7'/></svg></div><div class='ar-mail' style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 16px 48px rgba(15,14,26,.10);padding:14px 16px;text-align:left;'><div style='display:flex;align-items:center;gap:10px;'><span style='width:34px;height:34px;border-radius:9px;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='17' height='17' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M4 4h16v16H4z'/><path d='m4 6 8 6 8-6'/></svg></span><div style='display:flex;flex-direction:column;gap:2px;min-width:0;'><div style='font-size:12.5px;font-weight:700;line-height:1.2;color:#101828;'>Merci pour votre envoi</div><div style='font-size:10.5px;line-height:1.2;color:#697586;'>Bright Labs &lt;hello@brightlabs.co&gt;</div></div><span class='ar-check' style='margin-left:auto;width:24px;height:24px;border-radius:50%;background:#ecfdf3;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='14' height='14' viewBox='0 0 24 24' fill='none' stroke='#027a48' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span></div><div style='margin-top:11px;font-size:11.5px;line-height:1.55;color:#475467;'>Bonjour <span style='font-weight:700;color:#101828;'>Jordan</span>, nous avons bien reçu votre message et un membre de l’équipe vous répondra très vite. Une copie de votre réponse est jointe pour vos archives.</div></div></div>"
const c0_title = [
  {
    id: 4602,
    text: 'Chaque envoi reçoit ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4601,
    text: 'une réponse automatique immédiate',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1492,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1493,
    link: 'https://youtu.be/gllVMDqryog',
    text: 'Voir la démo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 69,
  text: 'Réponse automatique par e-mail',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_description =
  'Le moment où quelqu’un envoie un formulaire est celui où il est le plus attentif. Une réponse automatique confirme la réception, fixe les attentes et donne à chaque formulaire des airs de vraie conversation.'
const c2_title = [
  {
    id: 4595,
    text: 'Une réponse qui arrive ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4598,
    text: 'avant même qu’on quitte l’onglet',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_cards = [
  {
    id: 458,
    tag: 'Confirmation immédiate',
    tagColor: 'violet',
    title: 'Ils savent que c’est bien passé',
    body: 'Fini les doutes sur le bon fonctionnement du formulaire. Une réponse arrive dans leur boîte de réception à la seconde où ils envoient : ils ont la certitude que leur message, leur commande ou leur réservation vous est bien parvenu.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:50%;background:#ecfdf3;color:#027a48;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2.6'><path d='M5 12l4 4L19 6'/></svg></span><div style='font-size:11.5px;font-weight:600;line-height:1.2;color:#101828;'>Nous avons bien reçu votre envoi</div><span style='margin-left:auto;font-size:9px;font-weight:700;line-height:1;color:#697586;'>à l’instant</span></div>",
    icon: null,
  },
  {
    id: 461,
    tag: 'Fixer les attentes',
    tagColor: 'blue',
    title: 'Répondez d’abord à la question suivante',
    body: 'Dites ce qui se passe ensuite : quand vous répondrez, où retrouver leurs informations, quoi faire en attendant. Moins d’e-mails « avez-vous bien reçu ceci ? » et une boîte de réception plus calme pour votre équipe.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>Nous vous répondrons sous 24 heures</div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>Votre copie est jointe</div><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='width:7px;height:7px;border-radius:50%;background:#6434d0;flex-shrink:0;'></span>Besoin d’aide ? Répondez simplement ici</div></div>",
    icon: null,
  },
  {
    id: 462,
    tag: 'À votre image',
    tagColor: 'green',
    title: 'Elle semble venir de vous',
    body: 'Envoyez depuis votre propre adresse Gmail, Outlook ou SMTP, avec vos mots et votre nom. La réponse paraît personnelle et professionnelle, pas comme un message automatique impersonnel.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:26px;height:26px;border-radius:7px;background:#6434d0;color:#fff;display:inline-flex;align-items:center;justify-content:center;font-size:11px;font-weight:700;line-height:1;flex-shrink:0;'>BL</span><div style='display:flex;flex-direction:column;gap:2px;min-width:0;'><span style='font-size:11px;font-weight:600;line-height:1.2;color:#101828;'>Bright Labs</span><span style='font-size:10px;line-height:1.2;color:#697586;'>hello@brightlabs.co</span></div></div>",
    icon: null,
  },
]
const c3_steps = [
  {
    id: 114,
    title: 'Ajoutez une réponse automatique',
    description:
      'Une fois votre formulaire publié, ouvrez Automatiser → Réponse automatique → Ajouter une réponse automatique. C’est là que se trouvent toutes les réponses de ce formulaire.',
    rawHtml:
      "<div style='display:flex;flex-wrap:wrap;align-items:center;gap:9px;border:1px solid #6434d0;border-radius:9px;padding:8px 11px;font-size:12.5px;line-height:1.1;color:#101828;background:#fff;box-shadow:0 4px 12px rgba(100,52,208,.16);'><span style='font-size:12px;color:#697586;'>Automatiser</span><span style='color:#b9a6ec;font-weight:700;'>&#8594;</span><span style='font-size:12px;color:#697586;'>Réponse automatique</span><span style='margin-left:auto;display:inline-flex;align-items:center;gap:6px;font-size:11px;font-weight:700;color:#fff;background:#6434d0;border-radius:6px;padding:5px 9px;'><svg width='11' height='11' viewBox='0 0 24 24' fill='none' stroke='#fff' stroke-width='3'><path d='M12 5v14M5 12h14'/></svg>Ajouter</span></div>",
    image: null,
  },
  {
    id: 113,
    title: 'Rédigez la réponse avec le rappel de champ @',
    description:
      'Écrivez l’objet et le corps du message, puis tapez @ pour insérer n’importe quelle réponse envoyée : @Nom, @E-mail, tout ce qui figure dans le formulaire. Joignez une copie de leur réponse si vous le souhaitez, et laissez l’IA rédiger une première version.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:11.5px;line-height:1.3;color:#101828;background:#fff;'>Objet : Merci, <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@Nom</span> !</div><div style='border:1px solid #eaecf0;border-radius:8px;padding:8px 11px;font-size:11.5px;line-height:1.45;color:#475467;background:#fff;'>Bonjour <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@Nom</span>, nous avons bien reçu votre message à l’adresse <span style='font-weight:700;color:#6434d0;background:#f0ebfa;border-radius:5px;padding:1px 6px;'>@E-mail</span> et nous vous répondrons bientôt.</div></div>",
    image: null,
  },
  {
    id: 115,
    title: 'Connectez votre messagerie et activez',
    description:
      'Reliez Gmail, Outlook ou votre propre SMTP via OAuth, puis enregistrez. Dès lors, chaque envoi déclenche votre réponse automatiquement : ajoutez un délai ou des règles conditionnelles si besoin.',
    rawHtml:
      "<div style='display:flex;flex-direction:column;gap:8px;'><div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:9px;padding:8px 11px;'><span style='width:22px;height:22px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='12' height='12' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M4 4h16v16H4z'/><path d='m4 6 8 6 8-6'/></svg></span><span style='font-size:12px;font-weight:600;line-height:1.1;color:#101828;'>Gmail connecté</span><span style='margin-left:auto;font-size:9.5px;font-weight:700;line-height:1;color:#027a48;background:#ecfdf3;border-radius:999px;padding:3px 8px;'>OAuth</span></div><div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:9px;padding:8px 11px;'><span style='font-size:12px;font-weight:600;line-height:1.1;color:#101828;'>Réponse automatique active</span><span style='margin-left:auto;width:34px;height:19px;border-radius:999px;background:#6434d0;position:relative;flex-shrink:0;'><span style='position:absolute;top:2px;right:2px;width:15px;height:15px;border-radius:50%;background:#fff;'></span></span></div></div>",
    image: null,
  },
]
const c3_buttons = []
const c4_title = [
  {
    id: 4596,
    text: 'Une réponse automatique, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4597,
    text: 'tous les types de formulaires',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 457,
    tag: 'Inscriptions',
    tagColor: 'violet',
    title: 'Inscriptions à un événement',
    body: 'Envoyez des e-mails de confirmation avec les détails de l’événement, les billets ou une invitation de calendrier dès l’inscription : les participants ont tout en main.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Vous êtes inscrit</span><span style='margin-left:auto;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>Billet n° A24</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Ven. 14 juin · 18 h 00 · détails à l’intérieur</div></div>",
    icon: null,
  },
  {
    id: 456,
    tag: 'Contenus à télécharger',
    tagColor: 'blue',
    title: 'Contenu protégé et nurturing',
    body: 'Envoyez automatiquement le guide, les tarifs ou l’étude de cas, puis relancez avec les prochaines étapes : un nouveau contact devient une conversation sans lever le petit doigt.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:9px;background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:10px 12px;'><span style='width:24px;height:24px;border-radius:6px;background:#f0ebfa;color:#6434d0;display:inline-flex;align-items:center;justify-content:center;flex-shrink:0;'><svg width='13' height='13' viewBox='0 0 24 24' fill='none' stroke='currentColor' stroke-width='2'><path d='M12 3v12M8 11l4 4 4-4'/><path d='M4 17v2a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-2'/></svg></span><div style='font-size:11px;font-weight:600;line-height:1.2;color:#101828;'>Votre guide est joint</div></div>",
    icon: null,
  },
  {
    id: 460,
    tag: 'Support',
    tagColor: 'green',
    title: 'Demandes d’aide et de contact',
    body: 'Répondez automatiquement avec un numéro de ticket, le délai de réponse prévu et un lien vers des ressources utiles : les gens se sentent écoutés dès qu’ils vous écrivent.',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Ticket ouvert</span><span style='margin-left:auto;font-weight:700;color:#027a48;background:#ecfdf3;border-radius:999px;padding:2px 8px;line-height:1;'>#4821</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Délai de réponse habituel : moins de 4 heures</div></div>",
    icon: null,
  },
  {
    id: 459,
    tag: 'Réservations',
    tagColor: 'amber',
    title: 'Commandes et rendez-vous',
    body: 'Confirmez un achat ou un créneau réservé avec un récapitulatif de commande ou les détails du rendez-vous, et une copie de leur réponse pour leurs archives.',
    link: lp('/features/form-to-pdf/'),
    linkText: 'Envoyer un PDF de chaque réponse (en anglais)',
    mockHtml:
      "<div style='display:flex;flex-direction:column;gap:7px;'><div style='display:flex;align-items:center;gap:8px;font-size:11px;line-height:1.2;color:#101828;'><span style='font-weight:600;'>Réservation confirmée</span><span style='margin-left:auto;font-weight:700;color:#472594;background:#f0ebfa;border-radius:999px;padding:2px 8px;line-height:1;'>10 h 30</span></div><div style='font-size:10.5px;line-height:1.3;color:#697586;'>Récapitulatif et reçu joints</div></div>",
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4599,
    text: 'Les équipes tiennent leurs contacts informés avec Formester',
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
    id: 4600,
    text: 'Questions fréquentes sur la réponse automatique par e-mail',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2244,
    header: 'Qu’est-ce qu’un e-mail de réponse automatique ?',
    body: 'C’est un e-mail que Formester envoie automatiquement à la personne qui vient d’envoyer votre formulaire : une confirmation, un remerciement ou un message de suivi. Vous le rédigez une seule fois et chaque personne reçoit sa réponse dès qu’elle valide, sans aucun travail manuel.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2245,
    header: 'Comment configurer une réponse automatique sur mon formulaire ?',
    body: 'Publiez votre formulaire, puis ouvrez Automatiser → Réponse automatique → Ajouter une réponse automatique. Rédigez l’objet et le corps du message, choisissez le champ qui contient l’adresse e-mail de la personne, connectez votre compte d’envoi et enregistrez. Dès lors, la réponse part toute seule à chaque envoi.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2246,
    header: 'Puis-je inclure les réponses de la personne dans le message ?',
    body: 'Oui. Avec le rappel de champ @, insérez n’importe quelle réponse envoyée directement dans l’objet ou le corps : tapez @ et choisissez le champ, comme @Nom ou @E-mail. Chaque réponse est personnalisée avec les informations de la personne, et vous pouvez aussi joindre une copie complète de son envoi.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2247,
    header: 'À quelle adresse e-mail la réponse automatique est-elle envoyée ?',
    body: 'À vous de choisir. Associez la réponse automatique au champ e-mail de votre formulaire, et Formester envoie le message à l’adresse saisie par la personne. Aucune liste de diffusion ni recherche manuelle n’est nécessaire.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2250,
    header: 'Puis-je envoyer la réponse depuis mon propre domaine ?',
    body: 'Oui. Connectez Gmail, Outlook ou votre propre serveur SMTP via OAuth pour que les réponses partent de votre adresse à votre nom. Vous pouvez aussi choisir entre e-mails HTML et texte brut pour un rendu soigné et professionnel.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2248,
    header: 'Puis-je retarder la réponse ou ne l’envoyer que sous certaines conditions ?',
    body: 'Oui. Ajoutez un délai de quelques minutes à plusieurs jours pour que la réponse arrive au bon moment, et utilisez des règles conditionnelles pour n’envoyer l’e-mail, ou le modifier, qu’en fonction des réponses données.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2249,
    header: 'La réponse automatique est-elle gratuite ?',
    body: 'Oui. Créez un formulaire, configurez une réponse automatique et commencez à envoyer des réponses automatiques gratuitement, sans code et sans outil supplémentaire.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1490,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1491,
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
      content: '2026-06-15T10:45:52.368Z',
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
      content: ['réponse automatique formulaire', 'e-mail de réponse automatique formulaire'],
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
        name: 'Qu’est-ce qu’un e-mail de réponse automatique ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'C’est un e-mail que Formester envoie automatiquement à la personne qui vient d’envoyer votre formulaire : une confirmation, un remerciement ou un message de suivi. Vous le rédigez une seule fois et chaque personne reçoit sa réponse dès qu’elle valide, sans aucun travail manuel.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Comment configurer une réponse automatique sur mon formulaire ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Publiez votre formulaire, puis ouvrez Automatiser → Réponse automatique → Ajouter une réponse automatique. Rédigez l’objet et le corps du message, choisissez le champ qui contient l’adresse e-mail de la personne, connectez votre compte d’envoi et enregistrez. Dès lors, la réponse part toute seule à chaque envoi.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Puis-je inclure les réponses de la personne dans le message ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Avec le rappel de champ @, insérez n’importe quelle réponse envoyée directement dans l’objet ou le corps : tapez @ et choisissez le champ, comme @Nom ou @E-mail. Chaque réponse est personnalisée avec les informations de la personne, et vous pouvez aussi joindre une copie complète de son envoi.',
          '@type': 'Answer',
        },
      },
      {
        name: 'À quelle adresse e-mail la réponse automatique est-elle envoyée ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'À vous de choisir. Associez la réponse automatique au champ e-mail de votre formulaire, et Formester envoie le message à l’adresse saisie par la personne. Aucune liste de diffusion ni recherche manuelle n’est nécessaire.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Puis-je envoyer la réponse depuis mon propre domaine ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Connectez Gmail, Outlook ou votre propre serveur SMTP via OAuth pour que les réponses partent de votre adresse à votre nom. Vous pouvez aussi choisir entre e-mails HTML et texte brut pour un rendu soigné et professionnel.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Puis-je retarder la réponse ou ne l’envoyer que sous certaines conditions ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Ajoutez un délai de quelques minutes à plusieurs jours pour que la réponse arrive au bon moment, et utilisez des règles conditionnelles pour n’envoyer l’e-mail, ou le modifier, qu’en fonction des réponses données.',
          '@type': 'Answer',
        },
      },
      {
        name: 'La réponse automatique est-elle gratuite ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Créez un formulaire, configurez une réponse automatique et commencez à envoyer des réponses automatiques gratuitement, sans code et sans outil supplémentaire.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
