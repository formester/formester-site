<template>
  <div>
    <HeroV2
      :description="c0_description"
      trustText="Intégrez autant de formulaires que vous voulez, gratuitement pour commencer"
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
      label="Ils nous font confiance"
      showTrustBadges
      :title="c1_title"
      :logos="c1_logos"
      class="page-component-item"
    />

    <CalloutDiagram
      eyebrow="Anatomie"
      description="Copiez le code d’intégration, collez-le à l’endroit voulu, et Formester affiche le formulaire directement dans la page. Chaque réponse arrive dans votre tableau de bord."
      :mockHtml="c2_mockHtml"
      :title="c2_title"
      :pins="c2_pins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Comment ça s’intègre"
      description="L’intégration se résume à un script et à une balise div : elle fonctionne partout où vous pouvez coller du HTML, et quelques options l’intègrent proprement à votre page."
      columns="3"
      :title="c3_title"
      :cards="c3_cards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Où c’est utile"
      description="Un formulaire intégré garde les visiteurs sur la page qu’ils lisent déjà : ils le remplissent sur place au lieu de cliquer ailleurs."
      columns="3"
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
      heading="Intégrez votre premier formulaire en quelques minutes"
      description="Créez un formulaire, copiez le code d’intégration et collez-le dans votre site : il s’affiche dans la page et chaque réponse arrive dans votre tableau de bord Formester."
      :buttons="c7_buttons"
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
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const TITLE = 'Intégrer un formulaire sur un site sans coder | Formester'
const DESCRIPTION =
  'Intégrer un formulaire sur un site sans coder : copiez le code et collez-le dans votre page. Compatible WordPress, Shopify, Webflow, Framer et tout CMS.'
const PAGE_URL = 'https://formester.com/fr/integrer-un-formulaire-sur-un-site/'

const c0_description =
  'Copiez un seul code d’intégration, collez-le dans votre site, et le formulaire s’affiche directement dans la page, sans coder et sans redirection. Compatible avec WordPress, Shopify, Webflow, Framer et tout CMS.'
const c0_mockupHtml =
  "\u003Cstyle>@keyframes ef-paste{0%,18%{opacity:0;transform:translateY(8px) scale(.96)}34%,100%{opacity:1;transform:translateY(0) scale(1)}}@keyframes ef-caret{0%,46%{opacity:1}50%,100%{opacity:0}}@keyframes ef-glow{0%,18%{box-shadow:0 0 0 0 rgba(100,52,208,0)}34%{box-shadow:0 0 0 4px rgba(100,52,208,.18)}60%,100%{box-shadow:0 0 0 0 rgba(100,52,208,0)}}.ef-form{animation:ef-paste 5s ease-in-out infinite}.ef-slot{animation:ef-glow 5s ease-in-out infinite}.ef-caret{animation:ef-caret 1s step-end infinite}@media (prefers-reduced-motion:reduce){.ef-form{animation:none;opacity:1;transform:none}.ef-slot{animation:none}.ef-caret{animation:none;opacity:0}}\u003C/style><div style='display:grid;grid-template-columns:1fr 1fr;gap:16px;align-items:center;max-width:620px;margin:0 auto;'><div style='background:#14121f;border:1px solid #2a2740;border-radius:14px;box-shadow:0 24px 80px rgba(15,14,26,.22),0 8px 24px rgba(15,14,26,.12);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:10px 13px;background:#1c1930;border-bottom:1px solid #2a2740;'><span style='width:10px;height:10px;border-radius:50%;background:#ff6058;'></span><span style='width:10px;height:10px;border-radius:50%;background:#ffbd2e;'></span><span style='width:10px;height:10px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:7px;font-size:11px;line-height:1;color:#8b87a8;font-family:ui-monospace,Menlo,monospace;'>embed.html</span></div><pre style='margin:0;padding:15px 15px;font-family:ui-monospace,Menlo,Consolas,monospace;font-size:11px;line-height:1.7;color:#c8c4e0;white-space:pre-wrap;word-break:break-all;'><span style='color:#8b87a8;'>&lt;script</span> <span style='color:#9db4ff;'>src</span>=<span style='color:#7ee0b8;'>&quot;formester.com/embed.js&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/script&gt;</span>\n<span style='color:#8b87a8;'>&lt;div</span> <span style='color:#9db4ff;'>data-formester</span>=<span style='color:#7ee0b8;'>&quot;contact&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/div&gt;</span><span class='ef-caret' style='color:#b9a6ec;'>&#9608;</span></pre></div><div style='background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 24px 80px rgba(15,14,26,.14),0 8px 24px rgba(15,14,26,.06);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:9px;height:9px;border-radius:50%;background:#d0d5dd;'></span><span style='flex:1;height:13px;border-radius:6px;background:#eef0f3;'></span></div><div style='padding:13px;'><div style='font-size:12px;line-height:1.2;font-weight:700;color:#101828;margin-bottom:3px;'>Contactez-nous</div><div style='font-size:9px;line-height:1.3;color:#697586;margin-bottom:10px;'>yoursite.com / contact</div><div class='ef-form ef-slot' style='border:1px solid #e9e4f5;border-radius:10px;padding:11px;background:#fff;'><div style='font-size:8px;line-height:1;font-weight:700;letter-spacing:.04em;text-transform:uppercase;color:#6434d0;margin-bottom:8px;'>Formulaire de contact</div><div style='font-size:8px;line-height:1.1;color:#475467;margin-bottom:3px;'>E-mail</div><div style='height:20px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:8px;'></div><div style='font-size:8px;line-height:1.1;color:#475467;margin-bottom:3px;'>Message</div><div style='height:32px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:9px;'></div><div style='background:#6434d0;color:#fff;font-size:9px;line-height:1;font-weight:600;text-align:center;border-radius:6px;padding:8px 0;'>Envoyer</div></div></div></div></div>"
const c0_title = [
  {
    id: 4731,
    text: 'Intégrez un formulaire ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4730,
    text: 'sur n’importe quel site',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c0_buttons = [
  {
    id: 1547,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1546,
    link: 'https://youtu.be/Nv02z49EfT0',
    text: 'Voir la démo',
    type: 'Secondary',
    showArrow: false,
  },
]
const c0_badge = {
  id: 83,
  text: 'Formulaire intégré',
  tag: null,
  link: null,
}
const c0_tabCardContent = []
const c1_title = []
const c1_logos = []
const c2_mockHtml =
  "<div style='max-width:360px;margin:0 auto;display:flex;flex-direction:column;gap:13px;'><div style='background:#14121f;border:1px solid #2a2740;border-radius:12px;overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#1c1930;border-bottom:1px solid #2a2740;'><span style='width:9px;height:9px;border-radius:50%;background:#ff6058;'></span><span style='width:9px;height:9px;border-radius:50%;background:#ffbd2e;'></span><span style='width:9px;height:9px;border-radius:50%;background:#27c93f;'></span><span style='margin-left:6px;font-size:10px;line-height:1;color:#8b87a8;font-family:ui-monospace,Menlo,monospace;'>embed.html</span></div><pre style='margin:0;padding:12px 13px;font-family:ui-monospace,Menlo,monospace;font-size:10.5px;line-height:1.65;color:#c8c4e0;white-space:pre-wrap;word-break:break-all;'><span style='color:#8b87a8;'>&lt;script</span> <span style='color:#9db4ff;'>src</span>=<span style='color:#7ee0b8;'>&quot;formester.com/embed.js&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/script&gt;</span>\n<span style='color:#8b87a8;'>&lt;div</span> <span style='color:#9db4ff;'>data-formester</span>=<span style='color:#7ee0b8;'>&quot;contact&quot;</span><span style='color:#8b87a8;'>&gt;&lt;/div&gt;</span></pre></div><div style='display:flex;align-items:center;justify-content:center;gap:7px;color:#6434d0;font-size:11px;line-height:1;font-weight:600;'><span style='width:30px;height:1px;background:#d6ccf2;'></span>s’affiche ainsi<span style='width:30px;height:1px;background:#d6ccf2;'></span></div><div style='background:#fff;border:1px solid #eaecf0;border-radius:12px;box-shadow:0 12px 36px rgba(15,14,26,.1);overflow:hidden;'><div style='display:flex;align-items:center;gap:6px;padding:9px 12px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><span style='width:9px;height:9px;border-radius:50%;background:#d0d5dd;'></span><span style='flex:1;height:12px;border-radius:6px;background:#eef0f3;'></span></div><div style='padding:13px;'><div style='font-size:12px;line-height:1.2;font-weight:700;color:#101828;margin-bottom:2px;'>Contactez-nous</div><div style='font-size:9.5px;line-height:1.3;color:#697586;margin-bottom:11px;'>yoursite.com / contact</div><div style='border:1px solid #e9e4f5;border-radius:9px;padding:11px;'><div style='font-size:9px;line-height:1.1;color:#475467;margin-bottom:3px;'>E-mail</div><div style='height:20px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:8px;'></div><div style='font-size:9px;line-height:1.1;color:#475467;margin-bottom:3px;'>Message</div><div style='height:30px;border:1px solid #d0d5dd;border-radius:6px;margin-bottom:9px;'></div><div style='background:#6434d0;color:#fff;font-size:10px;line-height:1;font-weight:600;text-align:center;border-radius:6px;padding:8px 0;'>Envoyer</div></div></div></div></div>"
const c2_title = [
  {
    id: 4729,
    text: 'Du code copié ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4723,
    text: 'à un formulaire en ligne sur votre site',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c2_pins = [
  {
    id: 73,
    label: '1 · Copiez le code',
    body: 'Ouvrez l’onglet Intégrer et cliquez sur « Obtenir le code ». Vous obtenez un petit script et une balise div, sans clé d’API ni plugin à installer.',
  },
  {
    id: 74,
    label: '2 · Collez-le dans votre page',
    body: 'Placez-le dans le HTML de votre page, là où le formulaire doit apparaître, sur WordPress, Shopify, Webflow, Framer ou un site codé à la main.',
  },
  {
    id: 75,
    label: '3 · Le formulaire s’affiche dans la page',
    body: 'Formester remplace la balise div par votre formulaire en ligne, à l’image de votre site et dimensionné à la page grâce à la hauteur automatique.',
  },
  {
    id: 76,
    label: '4 · Les réponses arrivent dans Formester',
    body: 'Chaque envoi arrive dans votre tableau de bord, avec notifications, filtrage du spam et exports, sans serveur de votre côté.',
  },
]
const c3_title = [
  {
    id: 4728,
    text: 'Un seul code, ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4722,
    text: 'votre façon d’intégrer',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c3_cards = [
  {
    id: 558,
    tag: 'Dans la page',
    tagColor: 'violet',
    title: 'S’affiche dans votre page',
    body: 'Le formulaire apparaît exactement là où vous le collez, dans le corps d’une page ou d’un article : les visiteurs le remplissent sans quitter votre site.',
    mockHtml:
      "<div style='border:1px solid #eaecf0;border-radius:9px;overflow:hidden;'><div style='height:7px;background:#eef0f3;'></div><div style='padding:9px;'><div style='height:6px;width:60%;background:#e4e7ec;border-radius:3px;margin-bottom:8px;'></div><div style='border:1px solid #e9e4f5;border-radius:7px;padding:8px;background:#faf8ff;'><div style='height:14px;border:1px solid #d0d5dd;border-radius:5px;margin-bottom:6px;'></div><div style='background:#6434d0;height:14px;border-radius:5px;'></div></div><div style='height:6px;width:80%;background:#e4e7ec;border-radius:3px;margin-top:8px;'></div></div></div>",
    icon: null,
  },
  {
    id: 560,
    tag: 'Mode intégré',
    tagColor: 'blue',
    title: 'S’adapte à votre design',
    body: 'Activez le mode intégré pour retirer l’habillage de la page autonome : le formulaire se fond dans votre site, avec vos couleurs, vos polices et votre mise en page.',
    mockHtml:
      "<div style='display:flex;align-items:center;gap:8px;'><span style='font-size:11px;line-height:1;font-weight:600;color:#101828;'>Mode intégré</span><span style='margin-left:auto;width:34px;height:18px;border-radius:999px;background:#6434d0;position:relative;display:inline-block;'><span style='position:absolute;top:2px;right:2px;width:14px;height:14px;border-radius:50%;background:#fff;'></span></span></div>",
    icon: null,
  },
  {
    id: 561,
    tag: 'Hauteur automatique',
    tagColor: 'green',
    title: 'Ni barre de défilement, ni vide',
    body: 'La hauteur automatique ajuste l’intégration au formulaire : pas de barre de défilement interne ni d’espace vide, elle s’agrandit et se réduit avec le contenu.',
    mockHtml:
      "<div style='display:flex;align-items:flex-end;gap:8px;'><div style='display:flex;flex-direction:column;align-items:center;gap:4px;'><div style='width:26px;height:24px;border:1px dashed #b9a6ec;border-radius:6px;'></div><span style='font-size:8px;line-height:1;color:#697586;'>court</span></div><svg width='16' height='16' viewBox='0 0 24 24' fill='none' stroke='#6434d0' stroke-width='2.4'><path d='M5 12h14M13 6l6 6-6 6'/></svg><div style='display:flex;flex-direction:column;align-items:center;gap:4px;'><div style='width:26px;height:40px;border:1px solid #6434d0;border-radius:6px;background:#faf8ff;'></div><span style='font-size:8px;line-height:1;color:#6434d0;font-weight:600;'>ajusté</span></div></div>",
    icon: null,
  },
  {
    id: 562,
    tag: 'Toutes plateformes',
    tagColor: 'amber',
    title: 'Compatible avec tous les CMS',
    body: 'Collez le même code dans WordPress, Shopify, Webflow, Framer ou une page codée à la main : partout où l’on peut ajouter du HTML ou une balise script.',
    mockHtml:
      "<div style='display:flex;flex-wrap:wrap;gap:6px;'><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>WordPress</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Shopify</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Webflow</span><span style='font-size:10px;line-height:1;font-weight:600;color:#475467;background:#f9fafb;border:1px solid #eaecf0;border-radius:7px;padding:5px 9px;'>Framer</span></div>",
    icon: null,
  },
  {
    id: 559,
    tag: 'Sans code',
    tagColor: 'violet',
    title: 'Copier, coller, terminé',
    body: 'Pas d’API à brancher, pas de plugin à installer, pas de serveur à maintenir. Si vous savez coller une ligne de HTML, vous savez intégrer un formulaire Formester.',
    mockHtml:
      "<div style='font-family:ui-monospace,Menlo,monospace;font-size:11px;line-height:1.5;color:#475467;'><span style='color:#98a2b3;'>&lt;div</span> <span style='color:#6434d0;font-weight:600;'>data-formester</span>=<span style='color:#027a48;'>\"contact\"</span><span style='color:#98a2b3;'>&gt;&lt;/div&gt;</span></div>",
    icon: null,
  },
  {
    id: 563,
    tag: 'Responsive',
    tagColor: 'rose',
    title: 'Un rendu soigné sur tous les écrans',
    body: 'Les formulaires intégrés sont entièrement responsives et s’adaptent automatiquement au mobile, à la tablette et à l’ordinateur, sans point de rupture à gérer.',
    mockHtml:
      "<div style='display:flex;align-items:flex-end;gap:8px;'><div style='width:40px;height:30px;border:1px solid #d0d5dd;border-radius:5px;'></div><div style='width:22px;height:30px;border:1px solid #d0d5dd;border-radius:5px;'></div><div style='width:14px;height:24px;border:1px solid #6434d0;border-radius:4px;background:#faf8ff;'></div></div>",
    link: '/responsive-form-builder/',
    linkText: 'En savoir plus sur les formulaires responsives',
    icon: null,
  },
]
const c4_title = [
  {
    id: 4726,
    text: 'Placez un formulaire ',
    highlight: false,
    color: '#475467',
    bold: false,
  },
  {
    id: 4725,
    text: 'là où se trouvent vos visiteurs',
    highlight: true,
    color: '#475467',
    bold: false,
  },
]
const c4_cards = [
  {
    id: 564,
    tag: 'Pages de destination',
    tagColor: 'violet',
    title: 'Collecte de contacts sur place',
    body: 'Intégrez un formulaire de contact juste sous votre offre : les visiteurs s’inscrivent sans redirection, avec moins de clics et moins d’abandons.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 568,
    tag: 'Pages de contact',
    tagColor: 'blue',
    title: 'Des formulaires de contact qui restent sur la page',
    body: 'Placez un formulaire de contact sur votre page de contact : on vous écrit directement depuis la page, et les messages arrivent dans Formester.',
    link: '/blog/how-to-create-a-contact-form/',
    linkText: 'Comment créer un formulaire de contact (en anglais)',
    mockHtml: null,
    icon: null,
  },
  {
    id: 566,
    tag: 'Aide et avis',
    tagColor: 'green',
    title: 'Des formulaires d’avis dans l’application',
    body: 'Intégrez un court formulaire d’avis ou d’assistance sur vos pages produit et d’aide pour recueillir les retours au moment où l’on a quelque chose à dire.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 565,
    tag: 'Newsletter',
    tagColor: 'amber',
    title: 'Des inscriptions sur chaque page',
    body: 'Ajoutez une inscription à la newsletter sur votre page d’accueil, en bas de votre blog ou dans la barre latérale pour agrandir votre liste là où se trouvent vos lecteurs.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 569,
    tag: 'Événements',
    tagColor: 'rose',
    title: 'Des inscriptions sur la page de l’événement',
    body: 'Intégrez un formulaire d’inscription sur la page de l’événement : les visiteurs s’inscrivent là où ils lisent les détails.',
    mockHtml: null,
    icon: null,
  },
  {
    id: 567,
    tag: 'Carrières',
    tagColor: 'violet',
    title: 'Des candidatures sur vos pages carrières',
    body: 'Ajoutez un formulaire de candidature à votre page carrières : les candidats envoient leurs informations et leurs fichiers sans quitter l’annonce.',
    mockHtml: null,
    icon: null,
  },
]
const c5_heading = [
  {
    id: 4724,
    text: 'Des équipes intègrent des formulaires Formester sur leurs sites',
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
      'Formester est très simple à utiliser et constitue une excellente alternative à Typeform. Nous l’utilisons pour les appels à communications, les inscriptions, les avis et les sondages, et on ne peut pas faire plus simple.',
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
      'Je cherchais depuis longtemps un outil pour envoyer des newsletters et des sondages à ma base de contacts. J’ai essayé beaucoup de logiciels, et beaucoup étaient difficiles à utiliser et longs à prendre en main. Formester, lui, a été très facile à configurer et son utilisation est fluide. Je le recommande vivement !',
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
    id: 34,
    name: 'Bency',
    position: 'Product Manager',
    organization: 'Northgate Digital Solutions',
    comment:
      'Le générateur de formulaires IA de Formester a transformé la rapidité avec laquelle nous créons des formulaires. Le créateur en glisser-déposer associé aux modèles générés par l’IA me permet de lancer un sondage en quelques minutes, pas en quelques heures. La logique conditionnelle, l’import de fichiers et les intégrations le rendent très polyvalent, et les options de personnalisation permettent à chaque formulaire de respecter parfaitement notre charte. Leur équipe d’assistance est exceptionnelle aussi. C’est le seul outil de formulaires et de sondages que nous recommandons',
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
      'J’utilise Formester pour créer mes formulaires et je suis très impressionné. La plateforme est riche en fonctionnalités… Ce qui les distingue vraiment, c’est leur service client exceptionnel (réponses généralement en moins de 10 minutes). Les tarifs sont aussi très raisonnables… Je recommande vivement !\n',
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
      'Formester est l’un des meilleurs outils de sondage sous-estimés… Il est extrêmement personnalisable… Leur assistance est formidable… Je le recommande à toute personne qui cherche une alternative aux créateurs de formulaires habituels.',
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
    id: 6,
    name: 'Thibaud Martinez',
    position: 'Organiser',
    organization: 'Tedx',
    comment: 'J’aime vraiment Formester. L’outil est clair et direct, et il fait très bien ce qu’il est censé faire.',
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
const c6_title = [
  {
    id: 4727,
    text: 'FAQ sur l’intégration de formulaires',
    highlight: false,
    color: '#475467',
    bold: false,
  },
]
const c6_faqList = [
  {
    id: 2342,
    header: 'Qu’est-ce qu’un formulaire intégré ?',
    body: 'Un formulaire intégré est un formulaire placé directement dans l’une de vos pages web à l’aide d’un petit extrait de HTML ou de script. Les visiteurs le remplissent sur place, sans être redirigés vers une page Formester distincte.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2343,
    header: 'Comment intégrer un formulaire sur mon site ?',
    body: 'Créez votre formulaire dans Formester, ouvrez l’onglet Intégrer, cliquez sur « Obtenir le code » pour copier le code, puis collez-le dans le HTML de votre page à l’endroit où le formulaire doit apparaître. Publiez la page : le formulaire est en ligne et les réponses arrivent directement dans votre tableau de bord Formester.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2340,
    header: 'Comment intégrer un formulaire de contact ?',
    body: 'Créez un formulaire de contact, générez son code d’intégration et collez-le dans votre page de contact. Les visiteurs envoient leur message sans quitter votre site, et chaque envoi arrive dans Formester.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2341,
    header: 'Puis-je personnaliser le design du formulaire intégré ?',
    body: 'Oui. Adaptez le formulaire aux couleurs, aux polices et à la mise en page de votre site, et utilisez le mode intégré et la hauteur automatique pour qu’il se fonde dans la page au lieu de rester dans un cadre fixe.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2345,
    header: 'Les formulaires intégrés fonctionnent-ils sur WordPress, Shopify ou d’autres plateformes ?',
    body: 'Oui. Le même code fonctionne sur WordPress, Shopify, Webflow, Framer ou tout site ou CMS qui permet de coller du HTML ou une balise script, sans plugin.',
    body_markdown: null,
    list: [],
  },
  {
    id: 2344,
    header: 'Les formulaires intégrés sont-ils adaptés aux mobiles ?',
    body: 'Oui. Les formulaires intégrés sont entièrement responsives et s’adaptent automatiquement au mobile, à la tablette et à l’ordinateur, et la hauteur automatique évite les espaces vides et les barres de défilement.',
    body_markdown: null,
    list: [],
  },
]
const c7_buttons = [
  {
    id: 1544,
    link: 'https://app.formester.com/users/sign_up?locale=fr',
    text: 'Commencer gratuitement',
    type: 'Primary',
    showArrow: true,
  },
  {
    id: 1545,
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
      content: '2026-06-15T10:45:44.405Z',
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
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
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
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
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
        'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_s_embeddable_forms_feature_page_hero_image_2850a05f98.png',
    },
    {
      hid: 'keywords',
      name: 'keywords',
      content: [
        'intégrer un formulaire sur un site',
        'intégrer un formulaire',
        'formulaire intégrable',
        'code d’intégration formulaire',
      ],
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
        name: 'Qu’est-ce qu’un formulaire intégré ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Un formulaire intégré est un formulaire placé directement dans l’une de vos pages web à l’aide d’un petit extrait de HTML ou de script. Les visiteurs le remplissent sur place, sans être redirigés vers une page Formester distincte.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Comment intégrer un formulaire sur mon site ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Créez votre formulaire dans Formester, ouvrez l’onglet Intégrer, cliquez sur « Obtenir le code » pour copier le code, puis collez-le dans le HTML de votre page à l’endroit où le formulaire doit apparaître. Publiez la page : le formulaire est en ligne et les réponses arrivent directement dans votre tableau de bord Formester.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Comment intégrer un formulaire de contact ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Créez un formulaire de contact, générez son code d’intégration et collez-le dans votre page de contact. Les visiteurs envoient leur message sans quitter votre site, et chaque envoi arrive dans Formester.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Puis-je personnaliser le design du formulaire intégré ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Adaptez le formulaire aux couleurs, aux polices et à la mise en page de votre site, et utilisez le mode intégré et la hauteur automatique pour qu’il se fonde dans la page au lieu de rester dans un cadre fixe.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Les formulaires intégrés fonctionnent-ils sur WordPress, Shopify ou d’autres plateformes ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Le même code fonctionne sur WordPress, Shopify, Webflow, Framer ou tout site ou CMS qui permet de coller du HTML ou une balise script, sans plugin.',
          '@type': 'Answer',
        },
      },
      {
        name: 'Les formulaires intégrés sont-ils adaptés aux mobiles ?',
        '@type': 'Question',
        acceptedAnswer: {
          text: 'Oui. Les formulaires intégrés sont entièrement responsives et s’adaptent automatiquement au mobile, à la tablette et à l’ordinateur, et la hauteur automatique évite les espaces vides et les barres de défilement.',
          '@type': 'Answer',
        },
      },
    ],
  },
])
</script>
