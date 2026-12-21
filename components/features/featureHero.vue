<template>
  <section class="hero">
    <div class="container">
      <div class="row py-5">
        <div
          class="col-lg-6 d-flex flex-column justify-content-center align-items-lg-start align-items-center text-center text-lg-start"
        >
          <h1 class="hero__heading">
            {{ m.featureHero.headingStart }} <span class="highlight__text">{{ m.featureHero.headingHighlight }}</span>
            {{ m.featureHero.headingEnd }}
          </h1>
          <p class="hero__subheading mt-3">
            {{ m.featureHero.subheading }}
          </p>
          <a :href="signUpUrl" class="btn button hero__button mt-4 mb-4 mb-lg-0">{{ m.featureHero.button }}</a>
          <div class="hint">
            <div>✓ &nbsp; {{ m.featureHero.noCard }}</div>
            <div>✓ &nbsp; {{ m.featureHero.unlimited }}</div>
          </div>
        </div>
        <div class="col-lg-6 d-flex align-items-center justify-content-center mt-4 mt-lg-0">
          <nuxt-img src="/features/feature-hero.svg" :alt="m.featureHero.imageAlt" class="img-fluid" />
        </div>
      </div>
    </div>
  </section>
</template>

<script setup>
const m = useMessages()
const locale = useLocale()
const signUpUrl = computed(() =>
  locale.value === 'en'
    ? 'https://app.formester.com/users/sign_up'
    : `https://app.formester.com/users/sign_up?locale=${locale.value}`,
)
</script>

<style scoped>
.hero__image {
  padding-left: 30px;
}

.hint {
  font-size: 12px;
  opacity: 0.7;
  margin-left: 8px;
  margin-top: 10px;
}

.hero__heading {
  font-size: 48px;
  font-weight: 700;
  line-height: 72px;
}

.hero__subheading {
  font-size: var(--ft-big-body);
  line-height: 30px;
}

@media (max-width: 500px) {
  .hero {
    margin-top: 30px;
    margin-bottom: 20px;
  }

  .hero__heading {
    line-height: 36px;
    font-size: 2.5rem;
  }
}
</style>
