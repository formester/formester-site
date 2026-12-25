// Translated marketing pages (FMST-2786). One entry per page, mapping each
// language to its path. It drives the hreflang tags in the page head and the
// translated URLs in the sitemap.
//
// Each translated page is a copy of the English file with the language code
// before .vue: pages/pricing.de.vue is served at the German path below
// (utils/translatedPages.js does that).
//
// Add a language to an entry in the same PR as its page file, never before:
// hreflang must only point at pages that exist. The build fails when a path
// here has no page file or a translated page file has no path here.
//
// The slugs planned for each language, and why each was picked, are in the
// translation tracker: https://claude.ai/artifact/FddvKbGDRgecKCTspzDrDA

export const SITE_URL = 'https://formester.com'

export const DEFAULT_LOCALE = 'en'

// hreflang is the language only, so one Spanish page serves Mexico and Spain.
export const LOCALES = {
  en: { lang: 'en', hreflang: 'en', ogLocale: 'en_US', name: 'English' },
  es: { lang: 'es', hreflang: 'es', ogLocale: 'es_LA', name: 'Español' },
  de: { lang: 'de', hreflang: 'de', ogLocale: 'de_DE', name: 'Deutsch' },
  // Written for Brazil. hreflang is the language only, so it also serves Portugal.
  pt: { lang: 'pt', hreflang: 'pt', ogLocale: 'pt_BR', name: 'Português' },
  // Written for France. hreflang is the language only, so it also serves Belgium, Switzerland and Canada.
  fr: { lang: 'fr', hreflang: 'fr', ogLocale: 'fr_FR', name: 'Français' },
}

export const TRANSLATIONS = [
  { en: '/', es: '/es/', de: '/de/', pt: '/pt/', fr: '/fr/' },
  { en: '/pricing/', es: '/es/precios/', de: '/de/preise/', pt: '/pt/precos/', fr: '/fr/tarifs/' },
  {
    en: '/ai-form-generator/',
    es: '/es/formularios-con-ia/',
    de: '/de/ki-formular-generator/',
    pt: '/pt/formulario-com-ia/',
    fr: '/fr/generateur-de-formulaire-ia/',
  },
  {
    en: '/questionnaire-maker/',
    es: '/es/crear-encuestas/',
    de: '/de/fragebogen-erstellen/',
    pt: '/pt/questionario-online/',
    fr: '/fr/creer-un-questionnaire/',
  },
  {
    en: '/test-creator/',
    es: '/es/generador-de-examenes/',
    de: '/de/test-erstellen/',
    pt: '/pt/gerador-de-provas/',
    fr: '/fr/generateur-de-qcm/',
  },
  {
    en: '/ai-survey-generator/',
    es: '/es/encuestas-con-ia/',
    de: '/de/umfrage-erstellen/',
    pt: '/pt/criar-pesquisa/',
    fr: '/fr/creer-un-sondage/',
  },
  {
    en: '/ai-quiz-maker/',
    es: '/es/crear-quiz/',
    de: '/de/quiz-erstellen/',
    pt: '/pt/criar-quiz/',
    fr: '/fr/creer-un-quiz/',
  },
  {
    en: '/poll-maker/',
    es: '/es/votacion-online/',
    de: '/de/online-abstimmung/',
    pt: '/pt/criar-enquete/',
    fr: '/fr/vote-en-ligne/',
  },
  {
    en: '/intake-form/',
    es: '/es/ficha-de-cliente/',
    de: '/de/anfrageformular/',
    pt: '/pt/ficha-de-cadastro/',
    fr: '/fr/fiche-client/',
  },
  {
    en: '/tools/fillable-pdf-creator/',
    es: '/es/pdf-rellenable/',
    de: '/de/ausfuellbares-pdf-erstellen/',
    pt: '/pt/criar-pdf-editavel/',
    fr: '/fr/pdf-remplissable/',
  },
  {
    en: '/consent-form-generator/',
    es: '/es/consentimiento-informado/',
    de: '/de/einverstaendniserklaerung/',
    pt: '/pt/termo-de-consentimento/',
    fr: '/fr/formulaire-de-consentement/',
  },
  {
    en: '/free-online-order-form-creator/',
    es: '/es/formulario-de-pedido/',
    de: '/de/bestellformular/',
    pt: '/pt/ficha-de-pedido/',
    fr: '/fr/bon-de-commande/',
  },
  {
    en: '/google-forms-alternative/',
    es: '/es/alternativa-a-google-forms/',
    de: '/de/google-forms-alternative/',
    pt: '/pt/alternativa-ao-google-forms/',
    fr: '/fr/alternative-google-forms/',
  },
  {
    en: '/features/qr-code-generator/',
    es: '/es/generador-de-qr/',
    de: '/de/qr-code-generator/',
    pt: '/pt/gerador-de-qr-code/',
    fr: '/fr/generateur-de-qr-code/',
  },
  {
    en: '/features/form-limiter/',
    es: '/es/limitar-respuestas-de-formulario/',
    de: '/de/formular-antworten-begrenzen/',
    pt: '/pt/limitar-respostas-de-formulario/',
    fr: '/fr/limiter-les-reponses-formulaire/',
  },
  {
    en: '/ai-grading-software/',
    es: '/es/corregir-examenes-con-ia/',
    de: '/de/klassenarbeiten-korrigieren/',
    pt: '/pt/ia-para-corrigir-provas/',
    fr: '/fr/correction-de-copies-ia/',
  },
  {
    en: '/plugins/canva-form-builder/',
    es: '/es/formulario-canva/',
    de: '/de/canva-kontaktformular/',
    pt: '/pt/formulario-no-canva/',
    fr: '/fr/formulaire-canva/',
  },
  {
    en: '/contract-generator/',
    es: '/es/generador-de-contratos/',
    de: '/de/vertrag-erstellen/',
    pt: '/pt/gerador-de-contratos/',
    fr: '/fr/generateur-de-contrat/',
  },
  {
    en: '/features/electronic-signature/',
    es: '/es/firma-electronica-gratis/',
    de: '/de/elektronische-unterschrift-erstellen/',
    pt: '/pt/assinatura-eletronica-gratis/',
    fr: '/fr/signature-electronique-gratuite/',
  },
  {
    en: '/contact-form-generator/',
    es: '/es/crear-formulario-de-contacto/',
    de: '/de/kontaktformular-erstellen/',
    pt: '/pt/formulario-de-contato-para-site/',
    fr: '/fr/creer-un-formulaire-de-contact/',
  },
  {
    en: '/jotform-alternative/',
    es: '/es/alternativa-a-jotform/',
    de: '/de/jotform-alternative/',
    pt: '/pt/alternativa-ao-jotform/',
    fr: '/fr/alternative-jotform/',
  },
  {
    en: '/typeform-alternative/',
    es: '/es/alternativa-a-typeform/',
    de: '/de/typeform-alternative/',
    pt: '/pt/alternativa-ao-typeform/',
    fr: '/fr/alternative-typeform/',
  },
  {
    en: '/surveymonkey-alternative/',
    es: '/es/alternativa-a-surveymonkey/',
    de: '/de/surveymonkey-alternative/',
    pt: '/pt/alternativa-ao-surveymonkey/',
    fr: '/fr/alternative-surveymonkey/',
  },
  {
    en: '/features/file-upload-forms/',
    es: '/es/formulario-para-subir-archivos/',
    de: '/de/formular-mit-datei-upload/',
    pt: '/pt/formulario-para-envio-de-arquivos/',
    fr: '/fr/formulaire-avec-piece-jointe/',
  },
  {
    en: '/features/autoresponder-email/',
    es: '/es/respuesta-automatica-formulario/',
    de: '/de/bestaetigungsmail-formular/',
    pt: '/pt/email-de-confirmacao-formulario/',
    fr: '/fr/reponse-automatique-formulaire/',
  },
  {
    en: '/features/offline-forms/',
    es: '/es/formularios-sin-conexion/',
    de: '/de/offline-formular-app/',
    pt: '/pt/formulario-offline/',
    fr: '/fr/formulaire-hors-ligne/',
  },
  {
    en: '/inspection-form-builder/',
    es: '/es/app-de-inspeccion/',
    de: '/de/pruefprotokoll-app/',
    pt: '/pt/aplicativo-de-inspecao/',
    fr: '/fr/application-inspection/',
  },
  {
    en: '/tally-forms-alternative/',
    es: '/es/alternativa-a-tally/',
    de: '/de/tally-alternative/',
    pt: '/pt/alternativa-ao-tally/',
    fr: '/fr/alternative-tally/',
  },
  {
    en: '/features/online-payments/',
    es: '/es/crear-formulario-de-pago/',
    de: '/de/zahlungsformular-erstellen/',
    pt: '/pt/criar-formulario-de-pagamento/',
    fr: '/fr/creer-un-formulaire-de-paiement/',
  },
  {
    en: '/features/embed-forms/',
    es: '/es/insertar-formulario-en-pagina-web/',
    de: '/de/formular-auf-website-einbinden/',
    pt: '/pt/incorporar-formulario-no-site/',
    fr: '/fr/integrer-un-formulaire-sur-un-site/',
  },
  {
    en: '/features/',
    es: '/es/funciones/',
    de: '/de/funktionen/',
    pt: '/pt/recursos/',
    fr: '/fr/fonctionnalites/',
  },
  {
    en: '/features/conditional-logic/',
    es: '/es/formulario-con-logica-condicional/',
    de: '/de/formular-mit-bedingter-logik/',
    pt: '/pt/formulario-com-logica-condicional/',
    fr: '/fr/formulaire-logique-conditionnelle/',
  },
  {
    en: '/formstack-alternative/',
    es: '/es/alternativa-a-formstack/',
    de: '/de/formstack-alternative/',
    pt: '/pt/alternativa-ao-formstack/',
    fr: '/fr/alternative-formstack/',
  },
  {
    en: '/integrations/',
    es: '/es/integraciones/',
    de: '/de/integrationen/',
    pt: '/pt/integracoes/',
    fr: '/fr/integrations/',
  },
  {
    en: '/integrations/google-sheets/',
    es: '/es/formulario-google-sheets/',
    de: '/de/google-sheets-formular/',
    pt: '/pt/formulario-google-sheets/',
    fr: '/fr/formulaire-google-sheets/',
  },
  {
    en: '/integrations/hubspot/',
    es: '/es/formularios-hubspot/',
    de: '/de/hubspot-formulare/',
    pt: '/pt/integracao-hubspot/',
    fr: '/fr/formulaire-hubspot/',
  },
  {
    en: '/integrations/mailchimp/',
    es: '/es/formulario-mailchimp/',
    de: '/de/mailchimp-formular/',
    pt: '/pt/integracao-mailchimp/',
    fr: '/fr/formulaire-mailchimp/',
  },
  {
    en: '/integrations/slack/',
    es: '/es/integracion-slack/',
    de: '/de/slack-integration/',
    pt: '/pt/integracao-slack/',
    fr: '/fr/integration-slack/',
  },
  {
    en: '/integrations/stripe/',
    es: '/es/formulario-de-pago-stripe/',
    de: '/de/stripe-zahlungsformular/',
    pt: '/pt/formulario-de-pagamento-stripe/',
    fr: '/fr/formulaire-de-paiement-stripe/',
  },
  {
    en: '/features/save-and-continue/',
    es: '/es/formulario-guardar-y-continuar/',
    de: '/de/formular-zwischenspeichern/',
    pt: '/pt/formulario-salvar-e-continuar/',
    fr: '/fr/formulaire-enregistrer-et-continuer/',
  },
  {
    en: '/features/approvals/',
    es: '/es/flujo-de-aprobacion/',
    de: '/de/freigabe-workflow/',
    pt: '/pt/fluxo-de-aprovacao/',
    fr: '/fr/workflow-de-validation/',
  },
]

/**
 * @param {string} path e.g. "/es/precios" or "/es/precios/"
 * @returns {string} e.g. "/es/precios/"
 */
export function withTrailingSlash(path) {
  return path.endsWith('/') ? path : `${path}/`
}

/**
 * The locale a path belongs to, from its first segment.
 * @param {string} path e.g. "/de/preise/"
 * @returns {string} e.g. "de"; "en" for unprefixed paths
 */
export function localeFromPath(path) {
  const segment = path.split('/')[1]
  return Object.hasOwn(LOCALES, segment) ? segment : DEFAULT_LOCALE
}

// The translation entry a path belongs to, in any of its languages. Takes a
// pathname (route.path), without query string or hash.
function entryFor(path, translations) {
  const target = withTrailingSlash(path)
  return translations.find((paths) => Object.values(paths).includes(target))
}

/**
 * The `locale` version of an English page path, or `path` unchanged when that
 * page has no translation in `locale`. A query string or hash is kept; bare
 * anchors and external URLs never match.
 * @param {string} path e.g. "/pricing/" or "/pricing/#faq"
 * @param {string} locale e.g. "de"
 * @param {Array<Record<string, string>>} [translations]
 * @returns {string} e.g. "/de/preise/" or "/de/preise/#faq"
 */
export function localizedPath(path, locale, translations = TRANSLATIONS) {
  if (locale === DEFAULT_LOCALE) return path
  const [, pathname, suffix] = path.match(/^([^?#]*)(.*)$/s)
  if (!pathname.startsWith('/')) return path
  const target = withTrailingSlash(pathname)
  const entry = translations.find((paths) => paths[DEFAULT_LOCALE] === target)
  return entry?.[locale] ? entry[locale] + suffix : path
}

/**
 * Every language version of a page, in LOCALES order, itself included. Empty
 * when the page has no translation. Feeds the footer language switcher.
 * @param {string} path a pathname (route.path), e.g. "/de/preise/"
 * @param {Array<Record<string, string>>} [translations]
 * @returns {Array<{locale: string, path: string}>} e.g. [{locale: "en", path: "/pricing/"}, ...]
 */
export function pageVersions(path, translations = TRANSLATIONS) {
  const entry = entryFor(path, translations)
  if (!entry || Object.keys(entry).length < 2) return []
  return Object.keys(LOCALES)
    .filter((locale) => entry[locale])
    .map((locale) => ({ locale, path: entry[locale] }))
}

/**
 * The version of a page to suggest to a visitor, from their browser languages.
 * The first browser language the page exists in wins; when that's the page's
 * own language there's nothing to suggest.
 * @param {string} path a pathname (route.path), e.g. "/pricing/"
 * @param {string[]} browserLanguages navigator.languages, e.g. ["de-DE", "en"]
 * @param {Array<Record<string, string>>} [translations]
 * @returns {{locale: string, path: string} | null} e.g. {locale: "de", path: "/de/preise/"}
 */
export function suggestedVersion(path, browserLanguages, translations = TRANSLATIONS) {
  const versions = pageVersions(path, translations)
  const current = localeFromPath(path)
  for (const tag of browserLanguages || []) {
    const language = String(tag).toLowerCase().split('-')[0]
    const match = versions.find((version) => LOCALES[version.locale].lang === language)
    if (match) return match.locale === current ? null : match
  }
  return null
}

/**
 * The link to another version of the current page. It keeps the visitor's
 * query string (utm tags) and #section, so switching language doesn't lose them.
 * @param {string} path the other version, e.g. "/de/preise/"
 * @param {string} currentFullPath route.fullPath, e.g. "/pricing/?utm_source=mail#faq"
 * @returns {string} e.g. "/de/preise/?utm_source=mail#faq"
 */
export function versionLink(path, currentFullPath) {
  return path + (String(currentFullPath).match(/[?#].*$/)?.[0] ?? '')
}

/**
 * hreflang links for a page: one per language it exists in, itself included,
 * plus x-default pointing at the English page. Empty when the page has no
 * translation.
 * @param {string} path a pathname (route.path), e.g. "/pricing/"
 * @param {Array<Record<string, string>>} [translations]
 * @returns {Array<{hreflang: string, href: string}>} e.g. [{hreflang: "en", href: "https://formester.com/pricing/"}, ...]
 */
export function alternateLinks(path, translations = TRANSLATIONS) {
  const entry = entryFor(path, translations)
  if (!entry || Object.keys(entry).length < 2) return []

  const links = Object.entries(entry).map(([locale, localePath]) => ({
    hreflang: LOCALES[locale].hreflang,
    href: SITE_URL + localePath,
  }))
  if (entry[DEFAULT_LOCALE]) {
    links.push({ hreflang: 'x-default', href: SITE_URL + entry[DEFAULT_LOCALE] })
  }
  return links
}
