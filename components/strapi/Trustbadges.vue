<template>
  <section class="trustbadges">
    <div class="trustbadges__inner">
      <div class="trustbadges__header">
        <SectionTitle v-if="title?.length" :heading="title" />
        <p v-if="description" class="trustbadges__desc">{{ description }}</p>
      </div>

      <div class="trustbadges__grid">
        <component
          v-for="(badge, i) in displayBadges"
          :key="badge.id || i"
          :is="badge.href ? 'a' : 'div'"
          :href="badge.href || undefined"
          :target="badge.href ? '_blank' : undefined"
          :rel="badge.href ? 'noopener noreferrer' : undefined"
          class="badge-card"
        >
          <nuxt-img
            :src="logoFor(badge).src"
            :alt="logoFor(badge).alt"
            :width="logoFor(badge).width"
            :height="logoFor(badge).height"
            class="badge-card__logo"
          />
          <div class="badge-card__rating">
            <span class="badge-card__number">{{ badge.ratingNumber }}</span>
            <nuxt-img
              :src="starsFor(badge).src"
              :alt="starsFor(badge).alt"
              :width="starsFor(badge).width"
              :height="starsFor(badge).height"
              class="badge-card__stars"
            />
          </div>
        </component>
      </div>
    </div>
  </section>
</template>

<script setup>
import { computed } from 'vue'
import { getStrapiImage } from '@/utils/strapiImage'
import { LOCALES } from '~/i18n/routes.js'

const m = useMessages()
const locale = useLocale()

const stars = (url, alternativeText) => ({ url, alternativeText, width: 139, height: 24 })

const defaultBadges = computed(() => {
  // Ratings use the locale's decimal separator: 4.4/5 in English, 4,4/5 in German.
  const number = new Intl.NumberFormat(LOCALES[locale.value].lang)
  const rating = (value) => `${number.format(value)}/5`
  const stars5 = stars('/5-stars.svg', m.value.trustBadges.fiveStars)
  const stars4_5 = stars('/4.5-stars.svg', m.value.trustBadges.fourAndHalfStars)
  return [
    {
      id: 'default-product-hunt',
      ratingNumber: rating(5),
      href: 'https://www.producthunt.com/products/formester',
      logo: { url: '/product-hunt.svg', alternativeText: 'Product Hunt', width: 171, height: 40 },
      stars: stars5,
    },
    {
      id: 'default-trustpilot',
      ratingNumber: rating(4.4),
      href: 'https://www.trustpilot.com/review/formester.com',
      logo: { url: '/trustpilot.svg', alternativeText: 'Trustpilot', width: 163, height: 40 },
      stars: stars4_5,
    },
    {
      id: 'default-g2-crowd',
      ratingNumber: rating(4.7),
      href: 'https://www.g2.com/products/formester/reviews',
      logo: { url: '/g2-crowd.svg', alternativeText: 'G2 Crowd', width: 40, height: 40 },
      stars: stars4_5,
    },
  ]
})

const props = defineProps({
  title: {
    type: Array,
    required: true,
  },
  description: {
    type: String,
  },
  badges: {
    type: Array,
    default: () => [],
  },
})

// The grid is three columns wide. Capterra is retired (it wrapped onto a lone
// second row), so drop it even if a page passes it, and never show more than three.
const isRetiredBadge = (badge) => /capterra/i.test(JSON.stringify(badge?.logo || {}))

const displayBadges = computed(() => {
  const source = props.badges && props.badges.length ? props.badges : defaultBadges.value
  return source.filter((badge) => !isRetiredBadge(badge)).slice(0, 3)
})

function logoFor(badge) {
  return getStrapiImage(badge?.logo)
}

function starsFor(badge) {
  return getStrapiImage(badge?.stars)
}
</script>

<style scoped>
.trustbadges {
  padding-top: var(--space-16);
  padding-bottom: var(--space-16);
}

@media (min-width: 768px) {
  .trustbadges {
    padding-top: var(--space-24);
    padding-bottom: var(--space-24);
  }
}

.trustbadges__inner {
  max-width: 1200px;
  margin-inline: auto;
  padding-inline: var(--space-6);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-8);
}

.trustbadges__header {
  text-align: center;
  max-width: 720px;
}

.trustbadges__desc {
  margin-top: var(--space-4);
  font-size: var(--fs-md);
  color: var(--fg-2);
  line-height: var(--lh-md);
}

.trustbadges__grid {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: var(--space-2);
  width: 100%;
}

@media (min-width: 768px) {
  .trustbadges__grid {
    gap: var(--space-4);
  }
}

@media (min-width: 1024px) {
  .trustbadges__grid {
    gap: var(--space-6);
  }
}

.badge-card {
  background: var(--bg-primary);
  border: 1px solid var(--border-light);
  border-radius: var(--r-xl);
  box-shadow: var(--shadow-sm);
  padding: var(--space-4) var(--space-2);
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-3);
  min-width: 0;
  transition:
    box-shadow 0.2s ease,
    transform 0.2s ease;
  cursor: default;
  color: inherit;
  text-decoration: none;
}

.badge-card[href] {
  cursor: pointer;
}

.badge-card:hover {
  box-shadow: var(--shadow-lg);
  transform: translateY(-2px);
}

.badge-card__logo {
  height: 24px;
  width: auto;
  max-width: 100%;
  object-fit: contain;
}

@media (min-width: 768px) {
  .badge-card {
    padding: var(--space-8) var(--space-6);
    gap: var(--space-5);
  }

  .badge-card__logo {
    height: 40px;
  }
}

.badge-card__rating {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: var(--space-2);
}

.badge-card__number {
  font-size: var(--fs-xl);
  font-weight: var(--fw-bold);
  color: var(--fg-1);
  line-height: 1;
  font-family: var(--font-primary);
}

@media (min-width: 768px) {
  .badge-card__number {
    font-size: var(--fs-3xl);
  }
}

.badge-card__stars {
  height: 14px;
  width: auto;
  max-width: 100%;
  display: block;
}

@media (min-width: 768px) {
  .badge-card__stars {
    height: 24px;
  }
}
</style>
