<template>
  <div>
    <HeroV2
      layout="split"
      :badge="heroBadge"
      :title="heroTitle"
      :description="heroDescription"
      :buttons="heroButtons"
      trustText="Workflows et approbations inclus dans toutes les offres, y compris Free"
      :mockupHtml="heroMockupHtml"
      blobColorA="#ecfdf3"
      blobColorB="#f5eeff"
      blobColorC="#eff8ff"
      class="page-component-item"
    />

    <TrustSeals showTrustBadges class="page-component-item" />

    <StickyStepsSection
      id="how-it-works"
      badge="Comment ça marche"
      heading="Comment fonctionne un formulaire avec workflow de validation"
      description="Le formulaire, l’approbateur et la suite donnée à la décision sont réunis dans un seul workflow : aucune demande ne se perd entre deux applications."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <AlternatingRows
      id="multi-level-approvals"
      eyebrow="Approbations séquentielles et à plusieurs niveaux"
      description="La plupart des demandes ont besoin de plus d’un oui. Sollicitez les approbateurs dans un ordre défini, ne faites monter d’un niveau que les grosses demandes, ou exigez l’accord de tous."
      :title="patternsTitle"
      :rows="patternRows"
      class="page-component-item"
    />

    <CalloutDiagram
      eyebrow="L’étape Approbation"
      description="Un approbateur ne devrait pas avoir à se connecter ni à chercher le contexte pour trancher. Une seule étape sur le canevas définit qui décide, ce qu’il peut choisir et ce qu’il voit."
      background="var(--gray-25, #fcfcfd)"
      :title="settingsTitle"
      :mockHtml="settingsMockHtml"
      :pins="settingsPins"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Avant et après la décision"
      description="L’étape Approbation se trouve sur le même canevas que toutes les autres étapes du workflow. Le travail autour de l’approbation peut donc lui aussi se faire tout seul."
      columns="3"
      :title="aroundTitle"
      :cards="aroundCards"
      class="page-component-item"
    />

    <CardGrid
      eyebrow="Modèles de formulaires d’approbation"
      description="Un exemple qui fonctionne s’adapte plus vite qu’un canevas vide. Chaque modèle comprend le formulaire de demande et le workflow de validation. Ajoutez vos propres approbateurs et publiez. Les pièces jointes PDF nécessitent l’offre Business. Les modèles sont en anglais."
      columns="3"
      :title="templatesTitle"
      :cards="templateCards"
      class="page-component-item"
    />

    <p class="ap-more">
      Voir tous les
      <NuxtLink :to="lp('/workflow-templates/categories/approvals/')"
        >modèles de workflow de validation (en anglais)</NuxtLink
      >, ou découvrez comment les
      <NuxtLink :to="lp('/features/workflows/')">workflows Formester (en anglais)</NuxtLink> gèrent les e-mails, l’IA,
      les attentes et les webhooks.
    </p>

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <p class="ap-more ap-more--after-faq">
      Vous approuvez des demandes contenant des informations de santé ? Découvrez notre
      <NuxtLink :to="lp('/hipaa-compliant-form-builder/')"
        >créateur de formulaires conforme à HIPAA (en anglais)</NuxtLink
      >.
    </p>

    <CtaDark
      badge="Workflows inclus dans toutes les offres"
      heading="Créez votre premier formulaire d’approbation dès aujourd’hui"
      description="Partez d’un modèle d’approbation, ajoutez vos approbateurs et testez-le sur un véritable envoi avant la mise en ligne."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { ACCENTS } from '@/constants/workflow-steps'
import AlternatingRows from '@/components/v2/AlternatingRows.vue'
import CalloutDiagram from '@/components/v2/CalloutDiagram.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import HeroV2 from '@/components/v2/HeroV2.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const PAGE_URL = 'https://formester.com/fr/workflow-de-validation/'
const META_TITLE = 'Workflow de validation avec formulaires | Formester'
const META_DESCRIPTION =
  'Créez des formulaires avec validation. Vos demandes vont à une ou plusieurs personnes, à la suite ou ensemble, qui approuvent ou refusent par e-mail.'

const GREEN = ACCENTS.approval
const RED = { fg: '#b42318', bg: '#fef3f2' }
const AMBER = ACCENTS.logic

const pill = (text, { fg, bg }) =>
  `<span style='display:inline-block;font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const button = (text, color) =>
  `<span style='display:inline-block;font-size:12px;font-weight:600;color:#fff;background:${color};border-radius:8px;padding:8px 16px;'>${text}</span>`
const answerRow = (label, value) =>
  `<div style='display:flex;justify-content:space-between;gap:12px;font-size:12px;padding:7px 0;border-bottom:1px solid #f2f4f7;'><span style='color:#697586;'>${label}</span><span style='color:#101828;font-weight:500;text-align:right;'>${value}</span></div>`

const node = (accent, label, detail, glyph) => {
  const a = ACCENTS[accent] || accent
  return `<div style='display:flex;align-items:center;gap:10px;background:#fff;border:1px solid #eaecf0;border-left:3px solid ${a.fg};border-radius:10px;padding:9px 11px;box-shadow:0 1px 2px rgba(16,24,40,.05);text-align:left;min-width:0;'><span style='flex-shrink:0;display:inline-flex;align-items:center;justify-content:center;width:26px;height:26px;border-radius:7px;background:${a.bg};color:${a.fg};font-size:13px;font-weight:700;'>${glyph}</span><span style='display:flex;flex-direction:column;min-width:0;'><span style='font-size:12px;font-weight:600;color:#101828;line-height:1.3;'>${label}</span><span style='font-size:11px;color:#697586;line-height:1.35;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;'>${detail}</span></span></div>`
}
const connector = `<div style='width:2px;height:14px;background:#d0d5dd;margin:0 auto;'></div>`
// A narrow node for rows of three side by side: no icon, and the text wraps so it fits a phone screen.
const miniNode = (accent, label, detail) => {
  const a = ACCENTS[accent] || accent
  return `<div style='background:#fff;border:1px solid #eaecf0;border-left:3px solid ${a.fg};border-radius:9px;padding:7px 8px;box-shadow:0 1px 2px rgba(16,24,40,.05);text-align:left;min-width:0;'><div style='font-size:11px;font-weight:600;color:#101828;line-height:1.3;'>${label}</div><div style='font-size:10px;color:#697586;line-height:1.35;overflow-wrap:anywhere;'>${detail}</div></div>`
}
const branchLabel = (text, color) =>
  `<div style='text-align:center;line-height:1;'><span style='font-size:10px;font-weight:600;color:${color};background:#fff;border:1px solid #eaecf0;border-radius:999px;padding:2px 8px;'>${text}</span></div>`
const card = (inner, maxWidth = 520) =>
  `<div style='max-width:${maxWidth}px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:14px;box-shadow:0 8px 24px rgba(15,14,26,.06);padding:18px;display:flex;flex-direction:column;gap:8px;text-align:left;'>${inner}</div>`

// Hero: the email an approver gets, with the answers and one button per outcome.
const heroMockupHtml = `<div style='max-width:500px;margin:0 auto;background:#fff;border:1px solid #eaecf0;border-radius:16px;box-shadow:0 24px 80px rgba(15,14,26,.12),0 8px 24px rgba(15,14,26,.06);overflow:hidden;text-align:left;'><div style='padding:14px 18px;background:#f9fafb;border-bottom:1px solid #eaecf0;'><div style='font-size:11px;color:#697586;'>De : finance@votreentreprise.com</div><div style='font-size:14px;font-weight:600;color:#101828;margin-top:4px;'>Approbation requise : demande d’achat de Maya Patel</div></div><div style='padding:18px;'><p style='font-size:13px;color:#344054;margin:0 0 10px;'>Bonjour Daniel, merci d’examiner cette demande.</p>${answerRow('Article', '2 bureaux assis-debout')}${answerRow('Fournisseur', 'Office Supply Co.')}${answerRow('Total', '1 240 $')}${answerRow('Nécessaire le', '15 janvier')}<div style='display:flex;gap:8px;margin-top:16px;'>${button('Approuver', '#067647')}${button('Rejeter', '#dc2626')}</div></div></div>`

const heroBadge = { text: 'Workflow de validation', tag: 'Workflows', link: null }
const heroTitle = [
  { text: 'Des formulaires avec workflow de validation, ', highlight: false, color: '#475467', bold: false },
  { text: 'envoyés à la bonne personne', highlight: true, color: '#475467', bold: false },
]
const heroDescription =
  'Les demandes dorment dans les boîtes mail quand personne ne sait qui doit valider. Avec un workflow de validation Formester, chaque approbateur reçoit un e-mail avec les boutons Approuver et Rejeter, et le workflow attend la réponse. Sollicitez une seule personne, un manager puis la finance à la suite, ou un groupe où tout le monde doit être d’accord. Sans code ni deuxième outil.'
const heroButtons = [
  { link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true },
  { link: '#how-it-works', text: 'Voir comment ça marche', type: 'Secondary', showArrow: false },
]

const stepCard = (inner) =>
  `<div style='margin-top:16px;background:#fff;border:1px solid #eaecf0;border-radius:12px;padding:14px;box-shadow:0 1px 2px rgba(16,24,40,.05);display:flex;flex-direction:column;gap:8px;'>${inner}</div>`
const howButtons = [{ link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true }]
const howSteps = [
  {
    title: 'Créez le formulaire de demande',
    description:
      'Créez en glisser-déposer un formulaire d’approbation pour les congés, les notes de frais, les factures ou les achats à faire valider par un manager, ou partez d’un modèle d’approbation. Demandez tout ce dont l’approbateur a besoin pour décider, comme le montant et le motif.',
    rawHtml: stepCard(node('trigger', 'Formulaire envoyé', 'Formulaire de demande d’achat', '&#9889;')),
  },
  {
    title: 'Ajoutez une étape Approbation',
    description:
      'Ouvrez le canevas du workflow et déposez-y une étape Approbation. Indiquez les approbateurs : saisissez un e-mail, choisissez un membre de l’équipe ou utilisez une réponse du formulaire, comme un champ « E-mail du manager ». Sélectionnez ensuite le compte Gmail, Outlook ou SMTP qui envoie la demande.',
    rawHtml: stepCard(
      `<div style='font-size:11px;color:#697586;'>Approbateurs</div><div style='display:flex;flex-wrap:wrap;gap:6px;'>${pill('daniel@votreentreprise.com', ACCENTS.email)}${pill('@E-mail du manager', ACCENTS.trigger)}</div>`,
    ),
  },
  {
    title: 'L’approbateur décide depuis son e-mail',
    description:
      'Il clique sur un bouton dans l’e-mail et confirme sur une courte page web, avec un commentaire s’il le souhaite. Il n’a pas besoin de compte Formester.',
    rawHtml: stepCard(
      `<div style='font-size:12px;color:#101828;'>Votre réponse</div><div>${pill('Approuver', GREEN)}</div><div style='font-size:12px;color:#697586;border:1px solid #eaecf0;border-radius:8px;padding:8px 10px;'>D’accord, mais commandez chez le fournisseur habituel la prochaine fois.</div>`,
    ),
  },
  {
    title: 'Chaque réponse suit son propre chemin',
    description:
      'Approuver et Rejeter sont deux branches distinctes sur le canevas. En cas d’accord, un e-mail part à la finance. En cas de refus, le demandeur reçoit un e-mail avec le commentaire de l’approbateur.',
    rawHtml: stepCard(
      `<div style='display:flex;gap:8px;flex-wrap:wrap;'>${pill('Approuver &rarr; E-mail à la finance', GREEN)}${pill('Rejeter &rarr; E-mail au demandeur', RED)}</div>`,
    ),
  },
]

const settingsTitle = [
  { text: 'Tout ce qui concerne l’approbation, ', highlight: false, color: '#475467', bold: false },
  { text: 'en une seule étape', highlight: true, color: '#475467', bold: false },
]
const settingsMockHtml = `<div style='max-width:360px;margin:0 auto;background-color:#fff;background-image:radial-gradient(#e4e7ec 1px,transparent 1px);background-size:16px 16px;border:1px solid #eaecf0;border-radius:16px;padding:18px;box-shadow:0 12px 40px rgba(15,14,26,.08);'>${node('trigger', 'Formulaire envoyé', 'Formulaire de feuille de temps', '&#9889;')}${connector}${node('approval', 'Approbation', 'Le manager examine la semaine', '&#10003;')}<div style='width:2px;height:12px;background:#d0d5dd;margin:0 auto;'></div><div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;'><div>${branchLabel('Approuver', GREEN.fg)}${connector}${miniNode('email', 'E-mail', 'Prévenir la paie')}</div><div>${branchLabel('À modifier', AMBER.fg)}${connector}${miniNode('email', 'E-mail', 'Lien de modification')}</div><div>${branchLabel('Rejeter', RED.fg)}${connector}${miniNode('email', 'E-mail', 'Prévenir l’employé')}</div></div></div>`
const settingsPins = [
  {
    label: 'Approbateurs',
    body: 'Saisissez des adresses e-mail, choisissez des personnes de votre organisation ou reprenez un e-mail du formulaire. Toutes les personnes indiquées reçoivent la demande, et la première à répondre décide. Si tout le monde doit être d’accord, donnez à chaque personne sa propre étape Approbation.',
  },
  {
    label: 'Décisions',
    body: 'Approuver et Rejeter sont proposés par défaut. Renommez-les ou ajoutez les vôtres, comme « Demander des modifications » ou « Présélectionner ». Chaque décision a son propre chemin.',
  },
  {
    label: 'E-mail et page d’approbation',
    body: 'Rédigez l’objet et le message, et insérez les réponses du formulaire avec @. L’approbateur voit le même message sur la page où il confirme.',
  },
  {
    label: 'Copie PDF',
    body: 'Avec l’offre Business, joignez un PDF de l’envoi à l’e-mail d’approbation : l’approbateur a toute la demande sous les yeux.',
  },
  {
    label: 'Commentaires',
    body: 'Laissez les approbateurs expliquer leur choix, rendez le commentaire obligatoire ou désactivez les commentaires. Les étapes suivantes peuvent reprendre le commentaire avec @.',
  },
  {
    label: 'Connexion',
    body: 'Désactivée par défaut : les approbateurs décident depuis le lien reçu par e-mail. Activez-la pour n’accepter que les réponses des membres connectés de votre organisation.',
  },
  {
    label: 'Votre propre expéditeur',
    body: 'Les e-mails d’approbation partent de votre compte Gmail, Outlook ou SMTP connecté : les approbateurs voient une adresse qu’ils connaissent.',
  },
]

const patternsTitle = [
  { text: 'Un circuit de validation à plusieurs niveaux, ', highlight: false, color: '#475467', bold: false },
  { text: 'dans l’ordre qu’il vous faut', highlight: true, color: '#475467', bold: false },
]
const chainMock = (steps) =>
  card(steps.map((s, i) => (i ? connector : '') + node(s[0], s[1], s[2], s[3])).join(''), 360)
// Three approvers on parallel paths, joined by a Merge that waits for all of them.
const parallelMock = card(
  `${node('trigger', 'Formulaire envoyé', 'Modification d’une règle interne', '&#9889;')}${connector}<div style='display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:6px;'>${[
    'Juridique',
    'Finance',
    'RH',
  ]
    .map((who) => `<div>${miniNode('approval', 'Approbation', who)}</div>`)
    .join(
      '',
    )}</div>${connector}${node('logic', 'Fusionner les branches', 'Attendre toutes les approbations', '&#8627;')}${connector}${node('email', 'Envoyer un e-mail', 'Prévenir le demandeur', '&#9993;')}`,
  400,
)
const patternRows = [
  {
    kicker: 'Approbation séquentielle',
    title: 'Sollicitez vos approbateurs l’un après l’autre',
    body: 'Enchaînez les étapes Approbation. Le deuxième approbateur ne reçoit la demande qu’après l’accord du premier, et un refus à n’importe quel niveau peut déclencher aussitôt un e-mail au demandeur.',
    bullets: [
      { text: 'Le manager, puis la finance, puis le directeur des opérations' },
      { text: 'Chaque niveau a ses propres approbateurs et son propre e-mail' },
    ],
    mediaHtml: chainMock([
      ['trigger', 'Formulaire envoyé', 'Bon de commande', '&#9889;'],
      ['approval', 'Approbation', 'Chef de service', '&#10003;'],
      ['approval', 'Approbation', 'Finance', '&#10003;'],
      ['approval', 'Approbation', 'Directeur des opérations', '&#10003;'],
      ['email', 'Envoyer un e-mail', 'Envoyer le bon de commande au fournisseur', '&#9993;'],
    ]),
  },
  {
    kicker: 'Accord de tous',
    title: 'Obtenez l’accord de tous les approbateurs en même temps',
    body: 'Envoyez la demande à plusieurs approbateurs en même temps, chacun sur son propre chemin, puis réunissez les chemins avec une étape Fusion réglée pour tous les attendre. Le workflow ne continue que lorsque tout le monde a approuvé. Si une personne refuse, une étape « Arrêter le workflow » met fin à l’exécution et retire les demandes encore en attente.',
    bullets: [
      { text: 'Pas d’ordre imposé : personne n’attend la réponse d’un autre' },
      { text: 'Si une seule personne suffit pour décider, indiquez-les toutes dans une même étape' },
    ],
    mediaHtml: parallelMock,
  },
  {
    kicker: 'Aiguillage selon le montant',
    title: 'Envoyez les grosses demandes à un deuxième approbateur',
    body: 'Placez une Condition après la première approbation. Si le total dépasse votre limite, la demande passe aussi par la finance. Les demandes plus petites passent directement après l’accord du manager.',
    bullets: [
      { text: 'Créez des branches selon n’importe quelle réponse, comme le montant ou le service' },
      { text: 'Réunissez les chemins avant l’e-mail final' },
    ],
    mediaHtml: chainMock([
      ['approval', 'Approbation', 'Manager de l’employé', '&#10003;'],
      ['logic', 'Condition', 'Si le total dépasse 5 000 $', '&#8627;'],
      ['approval', 'Approbation', 'Finance', '&#10003;'],
      ['logic', 'Fusionner les branches', 'Réunit les deux chemins', '&#8627;'],
      ['email', 'Envoyer un e-mail', 'Prévenir le demandeur', '&#9993;'],
    ]),
  },
  {
    kicker: 'Renvoi pour modification',
    title: 'Demandez des modifications au lieu de refuser',
    body: 'Ajoutez une décision « Demander des modifications ». Le workflow envoie au demandeur un lien pour modifier ses réponses, attend la mise à jour et renvoie la demande au même approbateur.',
    bullets: [
      { text: 'Des décisions sur mesure, comme « Demander des modifications »' },
      { text: 'Des liens de modification pour que chacun corrige ses propres réponses' },
    ],
    mediaHtml: chainMock([
      ['approval', 'Approbation', 'Décision : demander des modifications', '&#10003;'],
      ['email', 'Envoyer un e-mail', 'Lien de modification à l’employé', '&#9993;'],
      ['wait', 'Attendre jusqu’à', 'La mise à jour de l’envoi', '&#9719;'],
      ['approval', 'Approbation', 'Le manager réexamine', '&#10003;'],
    ]),
  },
  {
    kicker: 'Historique des exécutions',
    title: 'Voyez qui a décidé, et quand',
    body: 'Chaque exécution indique à qui la demande a été envoyée, la décision, qui l’a prise, son commentaire et l’heure. Les exécutions en attente montrent quels approbateurs n’ont pas encore répondu.',
    bullets: [
      { text: 'Filtrez les exécutions par statut et par date' },
      { text: 'Enregistrez la décision dans une colonne des envois avec une étape « Mettre à jour l’envoi »' },
    ],
    mediaHtml: card(
      `<div style='display:flex;justify-content:space-between;font-size:12px;color:#475467;margin-bottom:2px;'><span>Exécution · Envoi n° 1187</span><span>Hier, 16:12</span></div>${answerRow('Demandé à', 'daniel@votreentreprise.com')}${answerRow('Décision', pill('Approuvé', GREEN))}${answerRow('Décidé par', 'daniel@votreentreprise.com')}${answerRow('Commentaire', 'Commandez chez le fournisseur habituel la prochaine fois.')}<div style='display:flex;gap:8px;flex-wrap:wrap;margin-top:6px;'>${pill('En attente de finance@votreentreprise.com', ACCENTS.email)}</div>`,
    ),
  },
]

const aroundTitle = [
  { text: 'Bien plus qu’un ', highlight: false, color: '#475467', bold: false },
  { text: 'bouton Approuver', highlight: true, color: '#475467', bold: false },
]
const chain = (steps) =>
  `<div style='display:flex;flex-wrap:wrap;align-items:center;gap:6px;text-align:left;'>${steps
    .map(([accent, label]) => pill(label, ACCENTS[accent]))
    .join(`<span style='font-size:11px;color:#98a2b3;'>&rarr;</span>`)}</div>`
const aroundCards = [
  {
    tag: 'IA',
    tagColor: 'violet',
    title: 'Vérifiez la demande avant qu’une personne ne le fasse',
    body: 'Une étape Agent IA lit d’abord les réponses et les pièces jointes. S’il manque un document, une Condition envoie un e-mail au demandeur et le workflow attend la mise à jour. Votre approbateur ne voit que des demandes complètes.',
    mockHtml: chain([
      ['ai', 'Vérification IA'],
      ['logic', 'Manquant ?'],
      ['email', 'Demandeur relancé'],
      ['approval', 'Approbation'],
    ]),
  },
  {
    tag: 'Formulaires de suivi',
    tagColor: 'blue',
    title: 'Demandez plus de détails après un oui',
    body: 'Après l’approbation, une étape « Envoyer un formulaire » peut envoyer au demandeur un deuxième formulaire par e-mail, par exemple pour le paiement ou la livraison, et attendre qu’il le remplisse.',
    mockHtml: chain([
      ['approval', 'Approuvé'],
      ['email', 'Envoyer un formulaire'],
      ['email', 'Confirmer'],
    ]),
  },
  {
    tag: 'Vos systèmes',
    tagColor: 'green',
    title: 'Mettez à jour vos autres outils une fois la demande approuvée',
    body: 'Envoyez les demandes approuvées vers votre propre système avec une étape Webhook, ou prévenez le demandeur par SMS avec votre compte Twilio ou AWS SMS. Rien ne part avant la décision.',
    mockHtml: chain([
      ['approval', 'Approuvé'],
      ['webhook', 'Webhook'],
      ['email', 'SMS'],
    ]),
  },
]

const templatesTitle = [
  { text: 'Partez d’un ', highlight: false, color: '#475467', bold: false },
  { text: 'modèle d’approbation', highlight: true, color: '#475467', bold: false },
]
const templateCards = [
  {
    tag: 'RH',
    tagColor: 'violet',
    title: 'Approbation des demandes de congés',
    body: 'Chaque demande de congés va au manager de l’employé. L’employé reçoit la décision, et les RH reçoivent chaque demande approuvée en PDF.',
    mockHtml: chain([
      ['trigger', 'Envoyé'],
      ['approval', 'Manager'],
      ['email', 'Employé + RH'],
    ]),
    link: lp('/workflow-templates/leave-request-approval/'),
    linkText: 'Modèle d’approbation des congés (en anglais)',
  },
  {
    tag: 'Finance',
    tagColor: 'green',
    title: 'Approbation des notes de frais',
    body: 'Le manager approuve chaque note de frais. Celles qui dépassent votre limite passent aussi par la finance, et la paie reçoit toutes les notes approuvées.',
    mockHtml: chain([
      ['approval', 'Manager'],
      ['logic', 'Limite dépassée ?'],
      ['approval', 'Finance'],
    ]),
    link: lp('/workflow-templates/expense-reimbursement-approval/'),
    linkText: 'Modèle d’approbation des frais (en anglais)',
  },
  {
    tag: 'Achats',
    tagColor: 'blue',
    title: 'Approbation des bons de commande',
    body: 'Le chef de service, la finance et le directeur des opérations approuvent chaque commande tour à tour. Le fournisseur reçoit ensuite le bon de commande en PDF.',
    mockHtml: chain([
      ['approval', 'Chef de service'],
      ['approval', 'Finance'],
      ['approval', 'Dir. des opérations'],
    ]),
    link: lp('/workflow-templates/purchase-order-approval-workflow/'),
    linkText: 'Modèle pour bons de commande (en anglais)',
  },
  {
    tag: 'Paie',
    tagColor: 'amber',
    title: 'Approbation des feuilles de temps avec demandes de modification',
    body: 'Les managers approuvent une feuille de temps, la refusent ou la renvoient pour modification. Les feuilles approuvées partent à la paie en PDF.',
    mockHtml: chain([
      ['approval', 'Manager'],
      ['wait', 'Correction et renvoi'],
      ['approval', 'Nouvel examen'],
    ]),
    link: lp('/workflow-templates/timesheet-approval-with-change-requests/'),
    linkText: 'Modèle pour feuilles de temps (en anglais)',
  },
  {
    tag: 'Budgets',
    tagColor: 'rose',
    title: 'Formulaire d’approbation de budget',
    body: 'Un formulaire de demande de budget prêt à l’emploi. Ajoutez une étape Approbation pour envoyer chaque demande par e-mail au responsable du budget.',
    mockHtml: chain([
      ['trigger', 'Demande de budget'],
      ['approval', 'Responsable du budget'],
    ]),
    link: lp('/templates/budget-approval-form-35164/'),
    linkText: 'Formulaire d’approbation de budget (en anglais)',
  },
  {
    tag: 'Support',
    tagColor: 'blue',
    title: 'Approbation des remboursements pour les retours',
    body: 'Les demandes hors de votre délai de retour reçoivent une réponse polie. Les autres vont au responsable du support, qui approuve ou refuse.',
    mockHtml: chain([
      ['logic', 'Dans le délai ?'],
      ['approval', 'Responsable du support'],
      ['email', 'Client'],
    ]),
    link: lp('/workflow-templates/refund-and-return-request-approval/'),
    linkText: 'Modèle pour remboursements (en anglais)',
  },
]

const faqTitle = [
  { text: 'Questions sur la validation des formulaires', highlight: false, color: '#475467', bold: false },
]
const faqList = [
  {
    id: 1,
    header: 'Qu’est-ce qu’un workflow de validation de formulaire ?',
    body: 'C’est une suite d’étapes qui soumet un envoi de formulaire à la décision d’une personne, puis agit selon la réponse. Dans Formester, le formulaire lance le workflow, une étape Approbation envoie un e-mail à l’approbateur, et chaque décision, comme Approuver ou Rejeter, déclenche ses propres étapes.',
  },
  {
    id: 2,
    header: 'Que sont les étapes d’approbation dans un circuit de validation ?',
    body: 'Une étape d’approbation est le moment où une demande s’arrête et attend la décision de quelqu’un. Elle précise qui décide, les choix possibles (comme approuver, rejeter ou demander des modifications) et ce qui se passe après chaque choix. Une demande d’achat peut en avoir deux : d’abord le manager, puis la finance pour les gros montants.',
  },
  {
    id: 3,
    header: 'Les approbateurs ont-ils besoin d’un compte Formester ?',
    body: 'Non. Les approbateurs cliquent sur un bouton dans l’e-mail et confirment sur une page web. Si vous voulez que seuls les membres connectés de votre organisation puissent répondre, activez « Exiger la connexion des approbateurs » pour cette étape.',
  },
  {
    id: 4,
    header: 'Puis-je mettre en place des approbations séquentielles ou à plusieurs niveaux ?',
    body: 'Oui. Enchaînez les étapes Approbation, par exemple un manager, puis la finance, puis le directeur des opérations. L’approbateur suivant ne reçoit la demande qu’après l’accord du précédent, et un refus à n’importe quel niveau peut revenir directement au demandeur. Vous pouvez aussi ajouter une Condition pour que seules certaines demandes, comme les gros achats, passent au niveau suivant.',
  },
  {
    id: 5,
    header: 'Une demande peut-elle avoir plusieurs approbateurs ?',
    body: 'Oui. Si une seule personne suffit pour décider, indiquez-les toutes dans une même étape Approbation : tout le monde reçoit l’e-mail, la première réponse décide, et toute personne qui ouvre le lien plus tard voit qui a déjà répondu. Si tout le monde doit approuver, donnez à chaque personne sa propre étape Approbation, l’une après l’autre ou côte à côte sur des chemins parallèles réunis par une étape Fusion qui les attend tous. Ajoutez une étape « Arrêter le workflow » sur chaque chemin Rejeter pour qu’un seul refus mette fin à la demande.',
  },
  {
    id: 6,
    header: 'L’approbateur peut-il laisser un commentaire ?',
    body: 'Oui. Vous choisissez si le commentaire est facultatif, obligatoire ou désactivé. Les étapes suivantes peuvent l’inclure : l’e-mail de refus peut ainsi expliquer la raison au demandeur.',
  },
  {
    id: 7,
    header: 'Que se passe-t-il si un approbateur ne répond pas ?',
    body: 'La demande attend une réponse. Pour l’instant, l’étape Approbation n’envoie pas de rappels et n’expire pas d’elle-même : mieux vaut donc indiquer un approbateur suppléant dans la même étape. Vous voyez toutes les exécutions en attente dans l’historique des exécutions.',
  },
  {
    id: 8,
    header: 'Peut-on approuver depuis Slack ?',
    body: 'Pas encore depuis un workflow. On répond aux approbations d’un workflow depuis le lien reçu par e-mail. L’application Slack de Formester a ses propres approbations pour les formulaires remplis dans Slack, qui fonctionnent séparément des workflows.',
  },
  {
    id: 9,
    header: 'Est-ce gratuit ?',
    body: 'Oui. Les workflows et l’étape Approbation sont inclus dans toutes les offres, y compris Free. Chaque offre comprend un nombre défini d’exécutions de workflow par mois, et le compteur « Exécutions de workflow » sur la page d’utilisation de votre offre indique combien il vous en reste. Une exécution compte une seule fois, quel que soit le nombre d’approbateurs, et les exécutions de test lancées depuis l’éditeur ne sont pas comptées. Une fois votre limite atteinte, les nouveaux envois ne lancent plus d’exécution jusqu’à votre prochaine période de facturation. Joindre un PDF de l’envoi à un e-mail nécessite l’offre Business. Les e-mails d’approbation partent de votre propre compte Gmail, Outlook ou SMTP, que vous pouvez connecter avec n’importe quelle offre.',
  },
  {
    id: 10,
    header: 'Peut-on gérer des approbations dans Google Forms ou Microsoft Forms ?',
    body: 'Pas avec ces outils seuls. Google Forms demande un module complémentaire tiers, et Microsoft Forms un flux séparé dans Power Automate. Dans Formester, le formulaire et le workflow de validation sont dans la même application.',
  },
]

const ctaButtons = [{ link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true }]

useLocalizedHead()
useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { hid: 'description', name: 'description', content: META_DESCRIPTION },
    { hid: 'og:type', property: 'og:type', content: 'website' },
    { hid: 'og:url', property: 'og:url', content: PAGE_URL },
    { hid: 'og:title', property: 'og:title', content: META_TITLE },
    { hid: 'og:description', property: 'og:description', content: META_DESCRIPTION },
    { hid: 'og:image', property: 'og:image', content: 'https://formester.com/formester-logo-meta-image.png' },
    { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
    { hid: 'twitter:site', name: 'twitter:site', content: '@_formester_' },
    { hid: 'twitter:title', name: 'twitter:title', content: META_TITLE },
    { hid: 'twitter:description', name: 'twitter:description', content: META_DESCRIPTION },
    { hid: 'twitter:image', name: 'twitter:image', content: 'https://formester.com/formester-logo-meta-image.png' },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
      { '@type': 'ListItem', position: 2, name: 'Fonctionnalités', item: 'https://formester.com/fr/fonctionnalites/' },
      { '@type': 'ListItem', position: 3, name: 'Workflow de validation', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    description: META_DESCRIPTION,
    offers: { '@type': 'Offer', price: '0', priceCurrency: 'USD' },
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style scoped src="../../assets/css/pages/approvals.css"></style>
