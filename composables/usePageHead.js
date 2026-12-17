import { SITE_URL, withTrailingSlash } from '~/i18n/routes.js'

const IMAGE = 'https://formester-strapi.s3.ap-south-1.amazonaws.com/formester_logo_meta_image_68c8b28e07.png'

/**
 * Title, description, canonical, hreflang and share tags for a page whose text
 * comes from usePageText().
 * @param {{title: string, description: string, keywords?: string, modified: string}} meta
 *   modified is the day this language's text last changed, e.g. "2026-12-15"
 * @returns {{url: string}} the page's full URL, e.g. {url: "https://formester.com/de/preise/"}
 */
export function usePageHead({ title, description, keywords, modified }) {
  const url = SITE_URL + withTrailingSlash(useRoute().path)

  useLocalizedHead()
  useHead({
    title,
    link: [{ hid: 'canonical', rel: 'canonical', href: url }],
    meta: [
      { hid: 'description', name: 'description', content: description },
      ...(keywords ? [{ hid: 'keywords', name: 'keywords', content: keywords }] : []),
      { property: 'article:modified_time', content: modified },
      { hid: 'og:site_name', property: 'og:site_name', content: 'Formester' },
      { hid: 'og:type', property: 'og:type', content: 'website' },
      { hid: 'og:url', property: 'og:url', content: url },
      { hid: 'og:title', property: 'og:title', content: title },
      { hid: 'og:description', property: 'og:description', content: description },
      { hid: 'og:image', property: 'og:image', content: IMAGE },
      { hid: 'og:image:alt', property: 'og:image:alt', content: 'Formester Logo' },
      { hid: 'twitter:card', name: 'twitter:card', content: 'summary_large_image' },
      { name: 'twitter:site', content: '@_formester_' },
      { hid: 'twitter:url', name: 'twitter:url', content: url },
      { hid: 'twitter:title', name: 'twitter:title', content: title },
      { hid: 'twitter:description', name: 'twitter:description', content: description },
      { hid: 'twitter:image', name: 'twitter:image', content: IMAGE },
      { hid: 'twitter:image:alt', name: 'twitter:image:alt', content: 'Formester Logo' },
      { hid: 'apple-mobile-web-app-title', name: 'apple-mobile-web-app-title', content: 'Formester' },
    ],
  })

  return { url }
}
