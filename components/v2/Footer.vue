<template>
  <footer class="site-footer">
    <div class="site-footer__inner">
      <!-- Brand column -->
      <div class="site-footer__brand">
        <NuxtLink :to="localePath('/')" class="site-footer__logo-link">
          <nuxt-img src="/logo.svg" alt="Formester" width="140" height="24" />
        </NuxtLink>
        <p class="site-footer__brand-desc">
          {{ m.footer.tagline }}
        </p>
        <div class="site-footer__socials">
          <a
            href="https://twitter.com/_Formester_"
            target="_blank"
            rel="noopener"
            aria-label="X / Twitter"
            class="site-footer__social-icon"
          >
            <img src="/social/twitter-light.svg" alt="X" :width="SOCIAL_ICON_SIZE" :height="SOCIAL_ICON_SIZE" />
          </a>
          <a
            href="https://www.linkedin.com/company/formester-inc/"
            target="_blank"
            rel="noopener"
            aria-label="LinkedIn"
            class="site-footer__social-icon"
          >
            <img src="/social/linkedin-light.svg" alt="LinkedIn" :width="SOCIAL_ICON_SIZE" :height="SOCIAL_ICON_SIZE" />
          </a>
          <a
            href="https://www.youtube.com/channel/UCVfBesiZINubCEC9Xu5Z6gQ"
            target="_blank"
            rel="noopener"
            aria-label="YouTube"
            class="site-footer__social-icon"
          >
            <img src="/social/youtube-light.svg" alt="YouTube" :width="SOCIAL_ICON_SIZE" :height="SOCIAL_ICON_SIZE" />
          </a>
          <a
            href="https://instagram.com/_formester_"
            target="_blank"
            rel="noopener"
            aria-label="Instagram"
            class="site-footer__social-icon"
          >
            <img
              src="/social/instagram-light.svg"
              alt="Instagram"
              :width="SOCIAL_ICON_SIZE"
              :height="SOCIAL_ICON_SIZE"
            />
          </a>
          <a
            href="https://www.reddit.com/r/formester/"
            target="_blank"
            rel="noopener"
            aria-label="Reddit"
            class="site-footer__social-icon"
          >
            <img src="/social/reddit-light.svg" alt="Reddit" :width="SOCIAL_ICON_SIZE" :height="SOCIAL_ICON_SIZE" />
          </a>
          <a
            href="https://www.facebook.com/formester"
            target="_blank"
            rel="noopener"
            aria-label="Facebook"
            class="site-footer__social-icon"
          >
            <img src="/social/facebook-light.svg" alt="Facebook" :width="SOCIAL_ICON_SIZE" :height="SOCIAL_ICON_SIZE" />
          </a>
        </div>
        <a href="https://www.trustpilot.com/review/formester.com" target="_blank" class="site-footer__trustpilot">
          <img src="/trustpilot-footer-light.svg" alt="Trustpilot" width="260" height="36" loading="lazy" />
        </a>
        <a
          href="https://app.accountablehq.com/trust/formester"
          target="_blank"
          rel="noopener noreferrer"
          :title="m.footer.hipaaTitle"
          class="site-footer__hipaa"
        >
          <img src="/hipaa-badge.webp" :alt="m.footer.hipaaAlt" width="79" height="80" loading="lazy" />
        </a>
      </div>

      <!-- Translated pages: short columns that link to the pages in their language, English otherwise -->
      <template v-if="!isDefaultLocale">
        <div v-for="column in SHORT_COLUMNS" :key="column.key" class="site-footer__col">
          <h3 class="site-footer__col-heading">{{ m.footer.short[column.key] }}</h3>
          <ul class="site-footer__links">
            <li v-for="link in column.links" :key="link.key">
              <a v-if="link.href" :href="link.href" class="site-footer__link">{{ m.footer.short[link.key] }}</a>
              <NuxtLink v-else :to="localePath(link.path)" class="site-footer__link">{{
                m.footer.short[link.key]
              }}</NuxtLink>
            </li>
          </ul>
        </div>
      </template>

      <!-- Product -->
      <div v-if="isDefaultLocale" class="site-footer__col">
        <h3 class="site-footer__col-heading">Product</h3>
        <ul class="site-footer__links">
          <li>
            <NuxtLink to="/features/" class="site-footer__link">Features</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/integrations/" class="site-footer__link">Integrations</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/pricing/" class="site-footer__link">Pricing</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/hipaa-compliant-form-builder/" class="site-footer__link">HIPAA Compliant Forms</NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Solutions -->
      <!-- TODO : need to bring back after adding pages for Healthcare and Education  -->
      <div class="site-footer__col" v-if="0">
        <h3 class="site-footer__col-heading">Solutions</h3>
        <ul class="site-footer__links">
          <li>
            <NuxtLink to="/use-case/human-resource/" class="site-footer__link">HR &amp; People</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/use-case/formester-for-training-and-assessments/" class="site-footer__link"
              >Education</NuxtLink
            >
          </li>
          <li>
            <NuxtLink to="/use-case/formester-for-compliance/" class="site-footer__link">Operations</NuxtLink>
          </li>

          <li>
            <NuxtLink to="/use-case/" class="site-footer__link">Education</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/use-case/" class="site-footer__link">Healthcare</NuxtLink>
          </li>
        </ul>
      </div>

      <!-- AI Builders -->
      <div v-if="isDefaultLocale" class="site-footer__col">
        <h3 class="site-footer__col-heading">AI Builders</h3>
        <ul class="site-footer__links">
          <li>
            <NuxtLink to="/ai-form-generator/" class="site-footer__link">AI Form Generator</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/contract-generator/" class="site-footer__link">AI Contract Generator</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/ai-quiz-maker/" class="site-footer__link">AI Quiz Maker</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/build-conditional-logic-forms-with-ai/" class="site-footer__link"
              >AI Conditional Logic
            </NuxtLink>
          </li>
          <li>
            <NuxtLink to="/ai-powered-multilingual-forms/" class="site-footer__link">AI Auto Translation</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/poll-maker/" class="site-footer__link">AI Poll Maker</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/test-creator/" class="site-footer__link">AI Test Generator</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/ai-survey-generator/" class="site-footer__link">AI Survey Generator</NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Resources -->
      <div v-if="isDefaultLocale" class="site-footer__col">
        <h3 class="site-footer__col-heading">Resources</h3>
        <ul class="site-footer__links">
          <li>
            <NuxtLink to="/vs/" class="site-footer__link">Formester Alternatives</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/zapier-forms-alternative/" class="site-footer__link">Zapier Forms Alternative</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/blog/" class="site-footer__link">Blog</NuxtLink>
          </li>
          <li><a href="https://docs.formester.com/formester-api.html" class="site-footer__link">API Docs</a></li>
          <li><a href="https://help.formester.com/en/" class="site-footer__link">Help Center</a></li>
          <li>
            <NuxtLink to="/templates/" class="site-footer__link">1000+ Templates</NuxtLink>
          </li>
        </ul>
      </div>

      <!-- Company -->
      <div v-if="isDefaultLocale" class="site-footer__col">
        <h3 class="site-footer__col-heading">Company</h3>
        <ul class="site-footer__links">
          <li>
            <NuxtLink to="/about-us/" class="site-footer__link">About</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/contact/" class="site-footer__link">Careers</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/security/" class="site-footer__link">Security</NuxtLink>
          </li>
          <li>
            <NuxtLink to="/contact/" class="site-footer__link">Contact</NuxtLink>
          </li>
        </ul>
      </div>
    </div>

    <!-- Bottom bar -->
    <div class="site-footer__bottom" :class="{ 'site-footer__bottom--languages': hasLanguages }">
      <span class="site-footer__copy">{{ m.footer.copyright(currentYear) }}</span>
      <LanguageSwitcher class="site-footer__language" />
      <nav class="site-footer__legal">
        <NuxtLink
          v-for="link in LEGAL_LINKS"
          :key="link.key"
          :to="localePath(link.path)"
          class="site-footer__legal-link"
          >{{ m.footer.legal[link.key] }}</NuxtLink
        >
      </nav>
    </div>
  </footer>
</template>

<script setup>
import { computed } from 'vue'
import LanguageSwitcher from '@/components/i18n/LanguageSwitcher.vue'
import { DEFAULT_LOCALE, pageVersions } from '~/i18n/routes.js'

const m = useMessages()
const locale = useLocale()
const localePath = useLocalePath()
const route = useRoute()
// The language switcher only shows on translated pages, and the bottom row needs more room with it.
const hasLanguages = computed(() => pageVersions(route.path).length > 0)
const isDefaultLocale = computed(() => locale.value === DEFAULT_LOCALE)

// Short footer for translated pages. English paths; localePath() swaps in the
// translated page where one exists.
const SHORT_COLUMNS = [
  {
    key: 'product',
    links: [
      { key: 'aiFormGenerator', path: '/ai-form-generator/' },
      { key: 'surveys', path: '/ai-survey-generator/' },
      { key: 'questionnaires', path: '/questionnaire-maker/' },
      { key: 'quizzes', path: '/ai-quiz-maker/' },
      { key: 'tests', path: '/test-creator/' },
      { key: 'integrations', path: '/integrations/' },
      { key: 'pricing', path: '/pricing/' },
    ],
  },
  {
    key: 'tools',
    links: [
      { key: 'polls', path: '/poll-maker/' },
      { key: 'fillablePdf', path: '/tools/fillable-pdf-creator/' },
      { key: 'consentForms', path: '/consent-form-generator/' },
      { key: 'orderForms', path: '/free-online-order-form-creator/' },
      { key: 'contactForms', path: '/contact-form-generator/' },
      { key: 'contracts', path: '/contract-generator/' },
      { key: 'canvaForms', path: '/plugins/canva-form-builder/' },
      { key: 'inspection', path: '/inspection-form-builder/' },
      { key: 'grading', path: '/ai-grading-software/' },
    ],
  },
  {
    key: 'features',
    links: [
      { key: 'featuresOverview', path: '/features/' },
      { key: 'conditionalLogic', path: '/features/conditional-logic/' },
      { key: 'fileUpload', path: '/features/file-upload-forms/' },
      { key: 'payments', path: '/features/online-payments/' },
      { key: 'embedForms', path: '/features/embed-forms/' },
      { key: 'offlineForms', path: '/features/offline-forms/' },
      { key: 'autoresponder', path: '/features/autoresponder-email/' },
      { key: 'eSignature', path: '/features/electronic-signature/' },
      { key: 'qrCodes', path: '/features/qr-code-generator/' },
      { key: 'formLimiter', path: '/features/form-limiter/' },
      { key: 'saveAndContinue', path: '/features/save-and-continue/' },
      { key: 'approvals', path: '/features/approvals/' },
    ],
  },
  {
    key: 'compare',
    links: [
      { key: 'googleFormsAlternative', path: '/google-forms-alternative/' },
      { key: 'jotformAlternative', path: '/jotform-alternative/' },
      { key: 'typeformAlternative', path: '/typeform-alternative/' },
      { key: 'surveymonkeyAlternative', path: '/surveymonkey-alternative/' },
      { key: 'tallyAlternative', path: '/tally-forms-alternative/' },
      { key: 'formstackAlternative', path: '/formstack-alternative/' },
    ],
  },
  {
    key: 'company',
    links: [
      { key: 'about', path: '/about-us/' },
      { key: 'security', path: '/security/' },
      { key: 'contact', path: '/contact/' },
      { key: 'help', href: 'https://help.formester.com/en/' },
    ],
  },
]

const LEGAL_LINKS = [
  { key: 'dpa', path: '/dpa/' },
  { key: 'privacy', path: '/privacy/' },
  { key: 'terms', path: '/terms-of-service/' },
  { key: 'cookies', path: '/cookie-policy/' },
  { key: 'status', path: '/status/' },
  { key: 'security', path: '/security/' },
]
const currentYear = computed(() => Math.max(new Date().getFullYear(), 2026))
const SOCIAL_ICON_SIZE = 30
</script>

<style scoped>
.site-footer {
  background: var(--bg-primary);
  border-top: 1px solid var(--border-light);
  font-family: var(--font-primary);
}

.site-footer__inner {
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-16) var(--space-10) var(--space-12);
  display: grid;
  grid-template-columns: 2fr auto auto auto auto auto;
  gap: var(--space-12);
}

/* Brand column */
.site-footer__logo-link {
  display: inline-block;
  margin-bottom: var(--space-4);
}

.site-footer__brand-desc {
  font-size: var(--fs-sm);
  color: var(--fg-3);
  line-height: 1.65;
  max-width: 240px;
  margin-bottom: var(--space-5);
}

.site-footer__socials {
  display: flex;
  gap: var(--space-2);
  margin-bottom: var(--space-5);
}

.site-footer__trustpilot {
  display: inline-block;
}

.site-footer__hipaa {
  display: block;
  width: fit-content;
  margin-top: var(--space-4);
}

.site-footer__social-icon {
  display: flex;
  align-items: center;
  justify-content: center;
  width: 30px;
  height: 30px;
  border-radius: var(--r-half);
  background: transparent;
  border: 1px solid var(--border-light);
  transition:
    background 0.2s,
    border-color 0.2s,
    transform 0.15s;
}

.site-footer__social-icon:hover {
  background: var(--gray-100);
  transform: translateY(2px);
}

/* Nav columns */
.site-footer__col-heading {
  font-size: var(--fs-xs);
  font-weight: var(--fw-bold);
  letter-spacing: 0.08em;
  text-transform: uppercase;
  color: #333;
  margin-bottom: var(--space-4);
}

.site-footer__links {
  list-style: none;
  padding: 0;
  margin: 0;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
}

.site-footer__link {
  font-size: var(--fs-sm);
  color: var(--fg-strong);
  text-decoration: none;
  transition: color 0.15s;
}

.site-footer__link:hover {
  color: var(--violet-500);
  text-decoration: underline;
}

/* Bottom bar */
.site-footer__bottom {
  border-top: 1px solid var(--border-light);
  max-width: 1200px;
  margin: 0 auto;
  padding: var(--space-5) var(--space-10);
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: var(--space-4);
}

/* Sits right after the copyright; the auto margin pushes the legal links right. */
.site-footer__language {
  margin-right: auto;
}

.site-footer__copy {
  font-size: var(--fs-sm);
  color: var(--fg-muted);
}

.site-footer__legal {
  display: flex;
  gap: var(--space-6);
}

.site-footer__legal-link {
  font-size: var(--fs-sm);
  color: var(--fg-3);
  text-decoration: none;
  transition: color 0.15s;
}

.site-footer__legal-link:hover {
  color: var(--violet-500);
}

/* Responsive */
/* With the language switcher, the bottom row stops fitting on one line well above 640px. */
@media (max-width: 1000px) {
  .site-footer__bottom--languages {
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-3);
  }

  .site-footer__bottom--languages .site-footer__legal {
    flex-wrap: wrap;
    gap: var(--space-3) var(--space-5);
  }
}

@media (max-width: 1200px) {
  .site-footer__inner {
    grid-template-columns: 1.5fr auto auto auto auto auto;
    gap: var(--space-8) var(--space-6);
    padding: var(--space-14) var(--space-8) var(--space-10);
  }
}

@media (max-width: 1000px) {
  .site-footer__inner {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr) minmax(0, 1fr);
    gap: var(--space-10);
    padding: var(--space-12) var(--space-7) var(--space-8);
  }

  .site-footer__brand {
    grid-column: 1 / -1;
    display: grid;
    grid-template-columns: auto 1fr;
    gap: var(--space-4) var(--space-6);
    align-items: start;
  }

  .site-footer__logo-link {
    grid-column: 1;
    grid-row: 1;
  }

  .site-footer__brand-desc {
    grid-column: 2;
    grid-row: 1;
    max-width: 100%;
    margin-bottom: 0;
  }

  .site-footer__socials {
    grid-column: 1 / -1;
    grid-row: 2;
  }
}

@media (max-width: 640px) {
  .site-footer__inner {
    grid-template-columns: minmax(0, 1fr) minmax(0, 1fr);
    padding: var(--space-10) var(--space-5) var(--space-6);
    gap: var(--space-8);
  }

  .site-footer__brand {
    display: flex;
    flex-direction: column;
    align-items: flex-start;
    gap: var(--space-3);
  }

  .site-footer__brand-desc {
    max-width: 100%;
    margin-bottom: 0;
  }

  .site-footer__bottom {
    flex-direction: column;
    align-items: flex-start;
    padding: var(--space-4) var(--space-5);
    gap: var(--space-3);
  }

  .site-footer__legal {
    flex-wrap: wrap;
    gap: var(--space-3) var(--space-5);
  }
}
</style>
