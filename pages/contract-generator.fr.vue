<template>
  <div>
    <AiHero
      type="Form"
      buttonText="Générer mon formulaire de contrat"
      :title="heroTitle"
      :description="heroDescription"
      :placeholder="heroPlaceholder"
      :suggestions="heroSuggestions"
      :footerItems="heroFooterItems"
      class="page-component-item"
    />

    <TrustSeals
      :label="`Plus de ${TEAM_COUNT} équipes nous font confiance dans le monde`"
      showTrustBadges
      class="page-component-item"
    />

    <StickyStepsSection
      id="how-it-works"
      badge="Comment ça marche"
      heading="Comment créer un contrat en ligne"
      description="Formester est un générateur de contrat qui repose sur les formulaires. Votre client remplit un formulaire et le signe à l’écran, puis ses réponses et sa signature électronique remplissent votre contrat PDF. Créer le formulaire et collecter les signatures électroniques est gratuit. Le contrat PDF signé nécessite l’offre Business."
      :buttons="howButtons"
      :steps="howSteps"
      class="page-component-item"
    />

    <section id="example" class="cg-example page-component-item">
      <div class="cg-example__inner">
        <SectionHeader eyebrow="Résultat réel" :title="exampleTitle" :description="exampleDescription" />
        <figure class="cg-example__figure">
          <img
            src="https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp"
            alt="Un contrat de prestation de services freelance vierge à côté du même PDF rempli avec les réponses d’un client et sa signature manuscrite"
            width="1440"
            height="755"
            loading="lazy"
            class="cg-example__img"
          />
          <figcaption class="cg-example__caption">
            À gauche : le contrat PDF que vous importez. À droite : le même PDF une fois qu’un client a rempli le
            formulaire et signé.
          </figcaption>
        </figure>
        <p class="cg-example__more">
          Vous comparez les outils ? Voyez comment Formester se compare aux
          <NuxtLink to="/blog/best-document-generation-software/"
            >autres outils de génération de documents (en anglais)</NuxtLink
          >.
        </p>
      </div>
    </section>

    <CardGrid
      id="templates"
      eyebrow="Modèles de contrat"
      description="Chaque modèle inclut le formulaire et son contrat PDF, déjà connectés. Ouvrez-en un, modifiez le texte et l’image de marque, puis partagez le lien. Le formulaire est gratuit, et le PDF rempli nécessite une offre payante. Les modèles sont en anglais."
      columns="4"
      background="var(--gray-25, #fcfcfd)"
      :title="templatesTitle"
      :cards="templateCards"
      class="cg-templates page-component-item"
    />
    <div class="cg-more">
      <p class="cg-more__list">
        Autres modèles avec PDF (en anglais) :
        <NuxtLink :to="lp('/templates/business-quote-agreement-57744/')">devis commercial</NuxtLink>,
        <NuxtLink :to="lp('/templates/construction-quote-agreement-57742/')">devis de construction</NuxtLink>,
        <NuxtLink :to="lp('/templates/roofing-quote-agreement-57743/')">devis de toiture</NuxtLink>,
        <NuxtLink :to="lp('/templates/landscaping-quote-agreement-58317/')">devis d’aménagement paysager</NuxtLink>,
        <NuxtLink :to="lp('/templates/painting-quote-agreement-58334/')">devis de peinture</NuxtLink>,
        <NuxtLink :to="lp('/templates/cleaning-quote-agreement-58333/')">devis de nettoyage</NuxtLink> et
        <NuxtLink :to="lp('/templates/prenuptial-agreement-pdf-form-template-49910/')">contrat de mariage</NuxtLink>.
      </p>
      <NuxtLink :to="lp('/templates/categories/contract/')" class="cg-more__link">
        Voir tous les modèles de contrat (en anglais) <span aria-hidden="true">&rarr;</span>
      </NuxtLink>
    </div>

    <CardGrid
      id="delivery"
      eyebrow="Envoi"
      description="Le contrat PDF est créé dès que le client envoie le formulaire. Transmettez-le aux personnes concernées ou classez-le là où travaille votre équipe."
      columns="3"
      :title="deliveryTitle"
      :cards="deliveryCards"
      class="page-component-item"
    />

    <CardGrid
      id="ai"
      eyebrow="Générateur de contrat IA"
      description="L’IA vous évite la mise en place. La rédaction du contrat reste à vous, ainsi que sa relecture."
      columns="2"
      background="var(--gray-25, #fcfcfd)"
      :title="aiTitle"
      :cards="aiCards"
      class="page-component-item"
    />

    <CardGrid
      id="details"
      eyebrow="Détails du contrat"
      description="Les champs de formulaire que vous utilisez déjà couvrent les parties d’un contrat qui changent d’un client à l’autre."
      columns="3"
      :title="detailsTitle"
      :cards="detailCards"
      class="page-component-item"
    />

    <CardGrid
      id="who-uses-it"
      eyebrow="Qui l’utilise"
      description="Toute personne qui envoie le même accord à différents interlocuteurs et a besoin que chacun le remplisse et le signe."
      columns="3"
      background="var(--gray-25, #fcfcfd)"
      :title="whoTitle"
      :cards="whoCards"
      class="page-component-item"
    />

    <section id="compare" class="cg-compare page-component-item">
      <div class="cg-compare__inner">
        <SectionHeader
          eyebrow="Comparatif des générateurs de contrat"
          :title="compareTitle"
          :description="compareDescription"
        />
        <div class="cg-compare__scroll">
          <table class="cg-compare__table">
            <thead>
              <tr>
                <th scope="col">Outil</th>
                <th scope="col">Comment vous créez le contrat</th>
                <th scope="col">À savoir</th>
              </tr>
            </thead>
            <tbody>
              <tr v-for="row in compareRows" :key="row.tool">
                <th scope="row">{{ row.tool }}</th>
                <td>{{ row.how }}</td>
                <td>{{ row.know }}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p class="cg-compare__note">
          Les offres et les limites évoluent, alors consultez la page tarifs de chaque outil avant de choisir. Vous
          regardez Jotform pour plus que des contrats ? Lisez notre page
          <NuxtLink :to="lp('/jotform-alternative/')">alternative à Jotform</NuxtLink>.
        </p>
      </div>
    </section>

    <TestimonialsV2
      version="feature"
      :heading="testimonialsHeading"
      :testimonials="testimonials"
      note="Les témoignages ont été traduits de l’anglais."
      class="page-component-item"
    />

    <FaqSection centered :title="faqTitle" :faqList="faqList" class="page-component-item" />

    <p class="cg-legal page-component-item">
      Formester fournit un logiciel, pas des conseils juridiques. Les modèles et les formulaires créés par l’IA sont des
      points de départ : faites relire par un avocat tout contrat important avant de l’utiliser.
    </p>

    <CtaDark
      badge="Gratuit pour commencer"
      heading="Transformez votre prochain accord client en PDF signé"
      description="Créez gratuitement le formulaire de contrat, connectez votre contrat PDF avec l’offre Business et partagez un seul lien."
      :buttons="ctaButtons"
      class="page-component-item"
    />
  </div>
</template>

<script setup>
import { TEAM_COUNT } from '@/constants/userCount.fr'
import AiHero from '@/components/features/AiHero.vue'
import CardGrid from '@/components/v2/CardGrid.vue'
import CtaDark from '@/components/v2/CtaDark.vue'
import FaqSection from '@/components/v2/FaqSection.vue'
import SectionHeader from '@/components/v2/SectionHeader.vue'
import StickyStepsSection from '@/components/v2/StickyStepsSection.vue'
import TestimonialsV2 from '@/components/v2/testimonials/TestimonialsV2.vue'
import TrustSeals from '@/components/v2/TrustSeals.vue'

const lp = useLocalePath()

const SIGN_UP_URL = 'https://app.formester.com/users/sign_up?locale=fr'
const PAGE_URL = 'https://formester.com/fr/generateur-de-contrat/'
const META_TITLE = 'Générateur de contrat en ligne gratuit | Formester'
const META_DESCRIPTION =
  'Générateur de contrat : choisissez un modèle, l’IA crée le formulaire, collectez les e-signatures, obtenez un PDF signé. Gratuit ; PDF signé avec Business.'
const DATE_MODIFIED = '2026-12-23'
const META_IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/4912c71a14006d76_blank-vs-filled-contract.webp'

const BRAND = '#6434d0'
const BRAND_BG = '#f0ebfa'

const pill = (text, fg, bg) =>
  `<span style='font-size:11px;font-weight:600;color:${fg};background:${bg};border-radius:999px;padding:3px 9px;white-space:nowrap;'>${text}</span>`
const mockBox = (label, detail) =>
  `<div style='background:#fff;border:1px solid #eaecf0;border-radius:10px;padding:11px 12px;text-align:left;'><div style='font-size:11px;color:#697586;margin-bottom:4px;'>${label}</div><div style='font-size:12px;color:#101828;line-height:1.45;'>${detail}</div></div>`

// Hero: the live AI form generator. It builds the contract form; the PDF is set up in the PDF Editor (Business).
const heroTitle = [
  {
    text: 'Générateur de contrat qui transforme un simple formulaire en ',
    highlight: false,
    color: '#000000',
    bold: false,
  },
  { text: 'contrat PDF signé', highlight: true, color: '#000000', bold: false },
]
const heroDescription =
  'Avec ce générateur de contrat, décrivez votre contrat et l’IA crée le formulaire que votre client remplit et signe. Connectez votre contrat PDF, et chaque réponse signée devient un contrat rempli, envoyé à vous et à votre client.'
const heroPlaceholder =
  'Décrivez votre contrat. Exemple : un contrat de création de site web pour un freelance, avec les coordonnées du client, le périmètre du projet, les honoraires, la date de début, les conditions de paiement et une signature.'
const heroSuggestions = [
  {
    id: 1,
    label: 'Contrat freelance',
    text: 'Crée un formulaire de contrat freelance pour la création d’un site web, avec le nom du client, son e-mail, son entreprise, le périmètre du projet, les honoraires, la date de début, les conditions de paiement, une case pour accepter les conditions et un champ de signature.',
  },
  {
    id: 2,
    label: 'Accord de confidentialité',
    text: 'Crée un formulaire d’accord de confidentialité (NDA) avec le nom de l’autre partie, son entreprise, son adresse, l’objet du partage d’informations, une case d’accord et un champ de signature.',
  },
  {
    id: 3,
    label: 'Contrat de prestation de services',
    text: 'Crée un formulaire de contrat de prestation de services pour une agence de marketing, avec les coordonnées du client, les services, les honoraires mensuels, la date de début du contrat, les conditions de paiement et un champ de signature.',
  },
  {
    id: 4,
    label: 'Bail de location',
    text: 'Crée un formulaire de bail de location d’habitation avec le nom du locataire, ses coordonnées, l’adresse du bien, le loyer mensuel, le dépôt de garantie, les dates de début et de fin du bail et un champ de signature.',
  },
  {
    id: 5,
    label: 'Contrat de photographe',
    text: 'Crée un formulaire de contrat de prestation photographique avec les coordonnées du client, la date de l’événement, le lieu, la formule, le tarif, l’acompte, une case pour accepter les conditions d’utilisation des photos et un champ de signature.',
  },
  {
    id: 6,
    label: 'Contrat de travail',
    text: 'Crée un formulaire de contrat de travail avec le nom du salarié, son poste, la date de début, le salaire, le lieu de travail, une case d’acceptation et un champ de signature.',
  },
]
const heroFooterItems = [
  { id: 1, text: 'Formulaires de contrat et e-signatures gratuits' },
  { id: 2, text: 'Sans carte bancaire' },
  { id: 3, text: 'Contrats PDF signés avec l’offre Business' },
]

// Section: how it works. Real screenshots from the Formester app (demo data).
const howButtons = [{ link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true }]
// Images live in the CMS media library (Blog posts/how-to-auto-fill-and-sign-pdfs-with-a-form).
const SHOT_URLS = {
  'form-with-signature':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/021d1a77ccdba7fe_form-with-signature.webp',
  'pdf-editor-start-options':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/f810e3fb01516ce9_pdf-editor-start-options.webp',
  'pdf-editor-place-fields':
    'https://formester-strapi.s3.ap-south-1.amazonaws.com/3449abc5dd91c447_pdf-editor-place-fields.webp',
  'pdf-settings': 'https://formester-strapi.s3.ap-south-1.amazonaws.com/64abf4909be9a42e_pdf-settings.webp',
}
const shot = (file, w, h, alt) =>
  `<img src='${SHOT_URLS[file]}' alt='${alt}' width='${w}' height='${h}' loading='lazy' class='cg-step-img' />`
const howSteps = [
  {
    title: 'Créez le formulaire de contrat',
    description:
      'Générez-le avec l’IA ci-dessus, partez d’un modèle de contrat ou ajoutez vous-même les champs : nom du client, projet, honoraires, date de début et champ Signature.',
    rawHtml: shot(
      'form-with-signature',
      1280,
      1440,
      'Un formulaire Formester pour un contrat freelance, avec le nom du client, son e-mail, son entreprise, le projet, la date de début, les honoraires et un champ de signature',
    ),
  },
  {
    title: 'Ajoutez votre contrat PDF',
    description:
      'Ouvrez l’éditeur PDF sur le formulaire. Importez le contrat que vous utilisez déjà, créez-en un de zéro, ou décrivez-le et laissez l’IA proposer une première mise en page. L’éditeur PDF fait partie de l’offre Business.',
    rawHtml: shot(
      'pdf-editor-start-options',
      1280,
      545,
      'L’éditeur PDF de Formester demande comment créer le PDF : Partir de zéro, Importer un PDF ou Créer avec l’IA',
    ),
  },
  {
    title: 'Placez les réponses et la signature',
    description:
      'Faites glisser chaque champ du formulaire sur la ligne où sa réponse doit apparaître, et placez le champ Signature sur la ligne de signature.',
    rawHtml: shot(
      'pdf-editor-place-fields',
      1280,
      980,
      'Des champs de formulaire placés sur un contrat de prestation de services freelance importé dans l’éditeur PDF de Formester, avec une zone de signature sur la ligne de signature',
    ),
  },
  {
    title: 'Partagez le lien',
    description:
      'Envoyez le lien du formulaire à votre client. Lorsqu’il signe et envoie le formulaire, Formester crée le contrat PDF rempli et l’envoie là où vous l’avez choisi.',
    rawHtml: shot(
      'pdf-settings',
      1280,
      794,
      'Les paramètres PDF de Formester, avec le téléchargement par le répondant activé, un nom de fichier PDF personnalisé et Connected PDF comme type de PDF par défaut',
    ),
  },
]

// Section: blank vs filled proof.
const exampleTitle = [
  { text: 'Un seul contrat, ', highlight: false, color: '#475467', bold: false },
  { text: 'rempli par chaque client', highlight: true, color: '#475467', bold: false },
]
const exampleDescription =
  'Vous préparez le contrat une seule fois. Chaque client qui remplit le formulaire reçoit le même contrat, avec ses propres informations et sa signature.'

// Section: contract templates that ship with a connected PDF (constants/pdf-templates.js).
const templatesTitle = [
  { text: 'Des modèles de contrat gratuits ', highlight: false, color: '#475467', bold: false },
  { text: 'avec le PDF prêt', highlight: true, color: '#475467', bold: false },
]
const S3 = 'https://formester-strapi.s3.ap-south-1.amazonaws.com'
const pdfPreview = (file, alt) =>
  `<img src='${S3}/${file}' alt='${alt}' width='354' height='500' loading='lazy' class='cg-pdf-preview' />`
const templateCards = [
  {
    tag: 'Freelance',
    tagColor: 'violet',
    title: 'Contrat freelance',
    body: 'Le client, le projet, les honoraires et la date de début vont dans un contrat freelance signé par le client.',
    mockHtml: pdfPreview(
      'small_freelance_contract_page_0001_3533bd09dc.jpg',
      'Première page du contrat freelance au format PDF fourni avec le modèle',
    ),
    link: lp('/templates/freelance-contract-51961/'),
    linkText: 'Utiliser ce modèle',
  },
  {
    tag: 'Création de sites',
    tagColor: 'blue',
    title: 'Contrat de création de site web',
    body: 'Périmètre, calendrier et conditions de paiement d’un projet de site web, signés par votre client.',
    mockHtml: pdfPreview(
      'small_webdesign_contract_page_0001_a5724cfdf8.jpg',
      'Première page du contrat de création de site web au format PDF fourni avec le modèle',
    ),
    link: lp('/templates/web-design-contract-51964/'),
    linkText: 'Utiliser ce modèle',
  },
  {
    tag: 'NDA',
    tagColor: 'green',
    title: 'Accord de confidentialité (NDA)',
    body: 'L’autre partie ajoute ses informations et signe, et chaque envoi produit un NDA finalisé.',
    mockHtml: pdfPreview(
      'small_nda_agreement_page_0001_97536e320e.jpg',
      'Première page de l’accord de confidentialité au format PDF fourni avec le modèle',
    ),
    link: lp('/templates/nda-agreement-pdf-form-template-49898/'),
    linkText: 'Utiliser ce modèle',
  },
  {
    tag: 'Services',
    tagColor: 'amber',
    title: 'Pacte d’associés',
    body: 'Les associés, les parts et les responsabilités dans un seul accord que chaque associé signe.',
    mockHtml: pdfPreview(
      'small_business_contract_page_0001_e468fdaeab.jpg',
      'Première page du pacte d’associés au format PDF fourni avec le modèle',
    ),
    link: lp('/templates/partnership-agreement-pdf-form-template-49909/'),
    linkText: 'Utiliser ce modèle',
  },
  {
    tag: 'Ventes',
    tagColor: 'rose',
    title: 'Contrat de vente de voiture',
    body: 'L’acheteur, le vendeur, le véhicule et le prix dans un contrat de vente que les deux parties signent.',
    mockHtml: pdfPreview(
      'small_vehicle_sale_agreement_page_0001_a2c2f4198b.jpg',
      'Première page du contrat de vente de voiture au format PDF fourni avec le modèle',
    ),
    link: lp('/templates/private-car-sale-agreement-pdf-form-49928/'),
    linkText: 'Utiliser ce modèle',
  },
  {
    tag: 'RH',
    tagColor: 'blue',
    title: 'Contrat de travail',
    body: 'Le poste, la rémunération et la date de début d’un nouveau salarié, signés avant son premier jour.',
    mockHtml: pdfPreview(
      'small_employement_agreement_page_0001_04e655927e.jpg',
      'Première page du contrat de travail au format PDF fourni avec le modèle',
    ),
    link: lp('/templates/employee-agreement-pdf-form-49926/'),
    linkText: 'Utiliser ce modèle',
  },
  {
    tag: 'Création',
    tagColor: 'violet',
    title: 'Contrat de prestation photographique',
    body: 'Un contrat que vos clients photo remplissent et signent avant que vous ne réserviez la séance.',
    mockHtml: pdfPreview(
      'small_photo_agreement_page_0001_80bc50bf8e.jpg',
      'Première page du contrat de prestation photographique au format PDF fourni avec le modèle',
    ),
    link: lp('/templates/photography-services-contract-template-51951/'),
    linkText: 'Utiliser ce modèle',
  },
  {
    tag: 'Devis',
    tagColor: 'green',
    title: 'Devis de prestation de services',
    body: 'Des services et des prix que votre client examine, accepte et signe en une seule étape.',
    mockHtml: pdfPreview(
      'small_service_quote_agreement_page_0001_b89b89c5aa.jpg',
      'Première page du devis de prestation de services au format PDF fourni avec le modèle',
    ),
    link: lp('/templates/service-quote-agreement-57745/'),
    linkText: 'Utiliser ce modèle',
  },
  {
    tag: 'Construction',
    tagColor: 'amber',
    title: 'Contrat de construction',
    body: 'Étendue des travaux, prix, échéancier de paiement et délais pour un chantier ou une rénovation.',
    mockHtml: pdfPreview(
      'small_construction_contract1_page_0001_aab4848c50.jpg',
      'Première page du PDF fourni avec le modèle : Contrat de construction',
    ),
    link: lp('/templates/construction-contract-agreement-pdf-form-50101/'),
    linkText: 'Utiliser ce modèle',
  },
  {
    tag: 'Société',
    tagColor: 'violet',
    title: 'Accord d’exploitation de LLC',
    body: 'Rôles des membres, parts de chacun et prise de décision.',
    mockHtml: pdfPreview(
      'small_operating_agreement_page_0001_7d630d49e0.jpg',
      'Première page du PDF fourni avec le modèle : Accord d’exploitation de LLC',
    ),
    link: lp('/templates/llc-operating-agreement-pdf-form-50096/'),
    linkText: 'Utiliser ce modèle',
  },
  {
    tag: 'Vente',
    tagColor: 'rose',
    title: 'Devis de vente',
    body: 'Prix, dates de livraison et conditions de paiement à faire valider par votre client.',
    mockHtml: pdfPreview(
      'small_sales_quote_page_0001_d838a87e52.jpg',
      'Première page du PDF fourni avec le modèle : Devis de vente',
    ),
    link: lp('/templates/sales-quote-agreement-58328/'),
    linkText: 'Utiliser ce modèle',
  },
  {
    tag: 'Traiteur',
    tagColor: 'green',
    title: 'Devis de traiteur',
    body: 'Choix de menus, prix par personne et frais de personnel pour un événement.',
    mockHtml: pdfPreview(
      'small_caterign_page_0001_55f8d412c1.jpg',
      'Première page du PDF fourni avec le modèle : Devis de traiteur',
    ),
    link: lp('/templates/catering-quote-agreement-58330/'),
    linkText: 'Utiliser ce modèle',
  },
]

// Section: who uses it. No stats, only the situations the page is built for.
const whoTitle = [
  { text: 'Qui utilise ce ', highlight: false, color: '#475467', bold: false },
  { text: 'générateur de contrat', highlight: true, color: '#475467', bold: false },
]
const whoCards = [
  {
    tag: 'Freelances',
    tagColor: 'violet',
    title: 'Obtenez une signature avant de commencer',
    body: 'Envoyez le même contrat freelance ou de création de site web à chaque nouveau client. Il ajoute ses informations et signe, et vous recevez le PDF finalisé.',
  },
  {
    tag: 'Agences',
    tagColor: 'blue',
    title: 'Un seul contrat de services, de nombreux clients',
    body: 'Gardez un seul contrat pour vos prestations récurrentes et vos projets. Chaque client indique son entreprise, le périmètre et les honoraires, et votre équipe reçoit une copie signée.',
  },
  {
    tag: 'Petites entreprises',
    tagColor: 'green',
    title: 'Baux, NDA et documents d’embauche',
    body: 'Collectez des NDA, des baux et des contrats de travail signés depuis un lien, sans imprimer ni scanner.',
  },
]

// Section: comparison. Based on each vendor's public pages (Square Contracts, Jotform Sign, Docusign pricing), Oct 2026.
const compareTitle = [
  { text: 'Générateur de contrat : ', highlight: false, color: '#475467', bold: false },
  { text: 'Formester, Square, Jotform ou Docusign', highlight: true, color: '#475467', bold: false },
]
const compareDescription =
  'Chaque outil part d’un point de départ différent. Choisissez celui qui correspond à votre façon de travailler.'
const compareRows = [
  {
    tool: 'Formester',
    how: 'Votre client remplit un formulaire et le signe, et les réponses remplissent votre contrat PDF.',
    know: 'Créer le formulaire et collecter les e-signatures est gratuit. Le PDF rempli et signé nécessite l’offre Business.',
  },
  {
    tool: 'Square Contracts',
    how: 'Créez et personnalisez des contrats depuis le tableau de bord Square.',
    know: 'Square présente la création de contrats comme gratuite. L’outil est conçu pour les entreprises qui utilisent déjà Square.',
  },
  {
    tool: 'Jotform',
    how: 'Partez d’une bibliothèque de modèles de contrats et collectez les signatures avec Jotform Sign.',
    know: 'Une vaste bibliothèque de modèles. Les limites de signatures et d’envois dépendent de votre offre Jotform.',
  },
  {
    tool: 'Docusign',
    how: 'Importez un document rédigé ailleurs, ajoutez des champs de signature et envoyez-le à signer.',
    know: 'Conçu pour la signature et la gestion des contrats. Son offre Personal inclut 5 enveloppes par mois.',
  },
]

// Section: delivery. Each card is a real place in the app where the Connected PDF is sent or stored.
const deliveryTitle = [
  { text: 'Où va le contrat ', highlight: false, color: '#475467', bold: false },
  { text: 'signé', highlight: true, color: '#475467', bold: false },
]
const deliveryCards = [
  {
    tag: 'Copie du client',
    tagColor: 'violet',
    title: 'Envoyé par e-mail au signataire',
    body: 'Joignez le contrat PDF à la réponse automatique, pour que votre client reçoive sa copie signée dès qu’il envoie le formulaire.',
    mockHtml: mockBox('Réponse automatique', 'Votre contrat signé est joint'),
    link: lp('/features/autoresponder-email/'),
    linkText: 'E-mails de réponse automatique (en anglais)',
  },
  {
    tag: 'Votre copie',
    tagColor: 'blue',
    title: 'Envoyé dans votre boîte de réception',
    body: 'Votre e-mail de notification contient le même PDF, nommé d’après les réponses, pour que vous puissiez le classer avec le dossier du client.',
    mockHtml: mockBox('Nom du fichier PDF', 'Contrat - @Nom du client'),
    link: lp('/features/email-notification-for-form-submission/'),
    linkText: 'Notifications par e-mail (en anglais)',
  },
  {
    tag: 'Page de remerciement',
    tagColor: 'green',
    title: 'Téléchargé immédiatement',
    body: 'Affichez un bouton de téléchargement sur la page de remerciement, pour que votre client puisse enregistrer le contrat signé juste après l’envoi.',
    mockHtml: mockBox('Page de remerciement', 'Télécharger le PDF'),
  },
  {
    tag: 'Google Drive',
    tagColor: 'green',
    title: 'Classé dans Google Drive',
    body: 'Enregistrez chaque contrat signé dans un dossier Drive, avec un sous-dossier par client si vous le souhaitez.',
    mockHtml: mockBox('Dossier Drive', 'Contrats / @Entreprise'),
    link: lp('/integrations/google-drive/'),
    linkText: 'Intégration Google Drive (en anglais)',
  },
  {
    tag: 'Workflows',
    tagColor: 'amber',
    title: 'Relu par votre équipe',
    body: 'Ajoutez une étape d’approbation pour qu’un membre de votre équipe vérifie le contrat signé, puis une étape Envoyer un e-mail joint le PDF.',
    mockHtml: `<div style='display:flex;gap:6px;flex-wrap:wrap;'>${pill('Approbation', BRAND, BRAND_BG)}${pill('Envoyer un e-mail', '#175cd3', '#eff8ff')}</div>`,
    link: lp('/features/workflows/'),
    linkText: 'Workflows (en anglais)',
  },
  {
    tag: 'Réponses',
    tagColor: 'rose',
    title: 'Téléchargé plus tard, un par un ou en lot',
    body: 'Chaque envoi signé reste dans les réponses de votre formulaire. Téléchargez un seul contrat PDF, ou sélectionnez-en plusieurs pour les récupérer ensemble.',
    mockHtml: mockBox('Télécharger les PDF', '12 envois sélectionnés'),
    link: lp('/features/form-to-pdf/'),
    linkText: 'Formulaire vers PDF (en anglais)',
  },
]

// Section: AI. The AI form generator builds questions; Create with AI lays out the PDF around existing fields.
const aiTitle = [
  { text: 'Laissez l’IA créer le formulaire ', highlight: false, color: '#475467', bold: false },
  { text: 'et la mise en page', highlight: true, color: '#475467', bold: false },
]
const aiCards = [
  {
    tag: 'Générateur de formulaire IA · Free',
    tagColor: 'violet',
    title: 'Décrivez le contrat, obtenez le formulaire',
    body: 'Écrivez une phrase sur le contrat. L’IA ajoute les questions nécessaires, comme les noms, le périmètre, les honoraires, les dates, une case d’acceptation des conditions et un champ de signature. Modifiez tout avant de le partager.',
    mockHtml: mockBox(
      'Décrivez votre formulaire',
      'Un contrat de création de site web pour un freelance, avec les coordonnées du client, le périmètre, les honoraires, la date de début et une signature.',
    ),
    link: '#ai-form-builder',
    linkText: 'Essayez-le ci-dessus',
  },
  {
    tag: 'Créer avec l’IA · Business',
    tagColor: 'blue',
    title: 'Décrivez le document, obtenez une première mise en page',
    body: 'Dans l’éditeur PDF, l’IA met en page les titres, les blocs de texte et une zone de signature, déjà liés aux champs de votre formulaire. Ajoutez ou vérifiez vous-même le texte du contrat.',
    mockHtml: mockBox(
      'Décrivez votre PDF',
      'Un contrat freelance d’une page avec notre logo, les coordonnées du client, les honoraires et une ligne de signature.',
    ),
    link: lp('/features/document-generation/'),
    linkText: 'Découvrir l’éditeur PDF (en anglais)',
  },
]

// Section: contract details the form can carry into the PDF.
const detailsTitle = [
  { text: 'Remplissez les parties ', highlight: false, color: '#475467', bold: false },
  { text: 'qui changent', highlight: true, color: '#475467', bold: false },
]
const detailCards = [
  {
    tag: 'Préremplissage',
    tagColor: 'violet',
    title: 'Envoyez-le avec les conditions déjà remplies',
    body: 'Vous vous êtes déjà mis d’accord sur les honoraires et les dates ? Préremplissez ces réponses et partagez le lien, pour que votre client n’ait plus qu’à ajouter ses informations et à signer.',
    mockHtml: mockBox('Lien prérempli', 'Honoraires : 4 500 $ · Début : 3 nov.'),
    link: lp('/features/pre-fill-fields/'),
    linkText: 'Préremplir des champs (en anglais)',
  },
  {
    tag: 'Calculs',
    tagColor: 'blue',
    title: 'Des honoraires qui se calculent',
    body: 'Un champ de calcul détermine le total, par exemple un taux horaire multiplié par le nombre d’heures, et le résultat s’imprime sur le contrat.',
    mockHtml: mockBox('Total des honoraires', '@Taux × @Heures'),
    link: lp('/features/calculating-fields/'),
    linkText: 'Champs de calcul (en anglais)',
  },
  {
    tag: 'Offre Business',
    tagColor: 'green',
    title: 'Des PDF signés numériquement',
    body: 'Le paramètre Signer le PDF ajoute un certificat numérique Formester à chaque contrat PDF, pour que les destinataires voient d’où vient le fichier.',
    mockHtml: mockBox('Signer le PDF', 'Activé'),
  },
]

const testimonialsHeading = [
  { text: 'Ce que disent les équipes ', highlight: false, color: '#475467', bold: false },
  { text: 'sur G2', highlight: true, color: '#475467', bold: false },
]
const testimonials = [
  // Verbatim excerpts from public G2 reviews (g2.com/products/formester/reviews), retrieved 13 Oct 2026.
  {
    id: 1,
    name: 'Les W.',
    position: 'Chief Data Officer, mid-market company (G2 review)',
    comment: 'Les options PDF et e-mail sont solides et faciles à utiliser. Le support est exceptionnel !',
  },
  {
    id: 2,
    name: 'Karthik B.',
    position: 'Social Media Manager, mid-market company (G2 review)',
    comment:
      'Leur support est excellent. Ils répondent vite à toutes les questions et aident aussi pour les questions techniques et le dépannage.',
  },
  {
    id: 3,
    name: 'Verified user in Hospital & Health Care',
    position: 'Small business (G2 review)',
    comment:
      'Avoir un seul endroit pour créer différents types de formulaires et collecter les réponses facilite cette partie de mon travail.',
  },
]

const faqTitle = [{ text: 'Questions sur le générateur de contrat', highlight: false, color: '#475467', bold: false }]
const faqList = [
  {
    id: 1,
    header: 'Comment faire un contrat en ligne ?',
    body: 'Créez un formulaire qui demande les informations du contrat et une signature, ou générez-le avec l’IA. Ouvrez ensuite l’éditeur PDF sur ce formulaire et importez votre contrat PDF, partez d’un modèle ou créez-en un de zéro. Placez chaque réponse sur la page et partagez le lien du formulaire. Chaque fois qu’un client le remplit et le signe, Formester crée le contrat PDF rempli.',
  },
  {
    id: 2,
    header: 'Qu’est-ce qu’un générateur de contrat en ligne ?',
    body: 'Un générateur de contrat en ligne est un outil qui permet de créer un contrat dans votre navigateur et de le faire signer. Dans Formester, le générateur de contrat est un formulaire : votre client renseigne ses informations et dessine sa signature électronique, et chaque envoi remplit votre contrat PDF. Vous préparez le texte du contrat une seule fois et vous le réutilisez pour chaque client.',
  },
  {
    id: 3,
    header: 'Puis-je faire un contrat gratuitement ?',
    body: 'Oui, vous pouvez commencer gratuitement. Avec l’offre gratuite, vous pouvez créer le formulaire de contrat, le générer avec l’IA et collecter des e-signatures. Pour transformer chaque réponse signée en contrat PDF rempli, il faut l’offre Business. Le prix actuel se trouve sur la page des tarifs.',
  },
  {
    id: 4,
    header: 'Quels types de contrats puis-je créer ?',
    body: 'Tout accord dans lequel l’autre personne ajoute ses informations et signe. Il existe des modèles avec le PDF prêt pour le travail en freelance, la création de sites web, les NDA, les partenariats, l’emploi, la photographie, la construction et les devis. Pour un bail, importez votre propre PDF et reliez-le à un formulaire.',
  },
  {
    id: 5,
    header: 'Comment les clients signent-ils le contrat ?',
    body: 'Ils dessinent une signature électronique dans le champ de signature du formulaire, avec une souris, un pavé tactile ou le doigt, sur un téléphone ou un ordinateur. La e-signature apparaît ensuite dans la zone de signature du contrat PDF.',
  },
  {
    id: 6,
    header: 'Un contrat signé en ligne a-t-il une valeur légale ?',
    body: 'Les signatures électroniques sont généralement acceptées pour les accords courants dans de nombreux pays, par exemple au titre de l’ESIGN Act américain et du règlement européen eIDAS. Formester enregistre chaque signature avec l’heure d’envoi et l’adresse IP. Les exigences varient selon le type de document et le pays, alors consultez un avocat pour tout document à enjeu important.',
  },
  {
    id: 7,
    header: 'Puis-je utiliser mon propre contrat ?',
    body: 'Oui. Choisissez « Importer un PDF » dans l’éditeur PDF et votre contrat devient la base du modèle. Faites ensuite glisser chaque champ du formulaire sur la ligne où sa réponse doit apparaître, y compris la signature.',
  },
  {
    id: 8,
    header: 'L’IA peut-elle rédiger un contrat pour moi ?',
    body: 'L’IA crée le formulaire de contrat pour vous, et dans l’éditeur PDF, « Créer avec l’IA » met en page une première version du document autour des champs de votre formulaire. Elle ne donne pas de conseils juridiques : rédigez ou relisez vous-même le texte du contrat et faites vérifier tout document important par un avocat.',
  },
  {
    id: 9,
    header: 'Dans quel format est le contrat terminé ?',
    body: 'Chaque contrat signé est un PDF. Vous pouvez nommer chaque fichier d’après les réponses, par exemple « Contrat - Nom du client », et avec l’offre Business, vous pouvez ajouter un certificat numérique Formester à chaque PDF.',
  },
  {
    id: 11,
    header: 'Puis-je créer un faux contrat ou un contrat d’exemple ?',
    body: 'Oui, pour vous entraîner. Ouvrez un modèle, remplissez-le avec des noms et des montants inventés, et testez tout le parcours, y compris la signature et le PDF. Un contrat d’exemple n’est toutefois pas un accord juridique. Ne présentez jamais un faux contrat comme un vrai à qui que ce soit. Pour un contrat que vous utiliserez vraiment, partez d’un modèle, renseignez les vraies conditions et faites-le relire par un avocat.',
  },
  {
    id: 10,
    header: 'Où sont conservés les contrats signés ?',
    body: 'Chaque envoi signé reste dans les réponses de votre formulaire, et vous pouvez y télécharger son contrat PDF à tout moment. Vous pouvez aussi envoyer le PDF par e-mail à vous-même et à votre client, et en enregistrer une copie dans Google Drive.',
  },
]

const ctaButtons = [
  { link: SIGN_UP_URL, text: 'Commencer gratuitement', type: 'Primary', showArrow: true },
  { link: lp('/pricing/'), text: 'Voir les tarifs', type: 'White', showArrow: false },
]

useLocalizedHead()

useHead({
  title: META_TITLE,
  link: [{ rel: 'canonical', href: PAGE_URL }],
  meta: [
    { name: 'description', content: META_DESCRIPTION },
    { property: 'og:type', content: 'website' },
    { property: 'og:url', content: PAGE_URL },
    { property: 'og:title', content: META_TITLE },
    { property: 'og:description', content: META_DESCRIPTION },
    { property: 'og:image', content: META_IMAGE },
    { name: 'twitter:card', content: 'summary_large_image' },
    { name: 'twitter:site', content: '@_formester_' },
    { name: 'twitter:title', content: META_TITLE },
    { name: 'twitter:description', content: META_DESCRIPTION },
    { name: 'twitter:image', content: META_IMAGE },
  ],
})

useJsonld([
  {
    '@context': 'https://schema.org',
    '@type': 'SoftwareApplication',
    name: 'Générateur de contrat Formester',
    applicationCategory: 'BusinessApplication',
    operatingSystem: 'Web',
    url: PAGE_URL,
    inLanguage: 'fr',
    description: META_DESCRIPTION,
    dateModified: DATE_MODIFIED,
    offers: [
      {
        '@type': 'Offer',
        name: 'Free : créer le formulaire de contrat et collecter les e-signatures',
        price: '0',
        priceCurrency: 'USD',
      },
      { '@type': 'Offer', name: 'Business : contrats PDF signés', price: '45', priceCurrency: 'USD' },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Accueil', item: 'https://formester.com/fr/' },
      { '@type': 'ListItem', position: 2, name: 'Générateur de contrat', item: PAGE_URL },
    ],
  },
  {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    inLanguage: 'fr',
    dateModified: DATE_MODIFIED,
    mainEntity: faqList.map((faq) => ({
      '@type': 'Question',
      name: faq.header,
      acceptedAnswer: { '@type': 'Answer', text: faq.body },
    })),
  },
])
</script>

<style src="../assets/css/pages/contract-generator.global.css"></style>

<style scoped src="../assets/css/pages/contract-generator.css"></style>
