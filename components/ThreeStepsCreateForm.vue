<template>
  <div class="container py-5 px-2">
    <div class="row">
      <div class="heading d-flex flex-column align-items-center text-center">
        <h2 class="section__heading">{{ m.threeSteps.heading }}</h2>
        <p class="hero__subheading">{{ m.threeSteps.subheading }}</p>
      </div>
      <div id="stepsSlider" class="carousel slide" data-bs-ride="carousel" style="min-height: 535px">
        <ol class="carousel-indicators">
          <li
            data-bs-target="#stepsSlider"
            data-bs-slide-to="0"
            class="active"
            aria-current="true"
            :aria-label="m.threeSteps.step(1)"
          ></li>
          <li data-bs-target="#stepsSlider" data-bs-slide-to="1" :aria-label="m.threeSteps.step(2)"></li>
          <li data-bs-target="#stepsSlider" data-bs-slide-to="2" :aria-label="m.threeSteps.step(3)"></li>
        </ol>
        <div class="carousel-inner px-3 py-5">
          <div class="carousel-item active">
            <div class="d-flex flex-column-reverse flex-lg-row">
              <div class="col-lg-6 me-lg-5 mt-5 mt-lg-0">
                <span class="step__heading">{{ m.threeSteps.step(1) }}</span>
                <h3 class="step__section-heading">{{ m.threeSteps.step1Title }}</h3>
                <span class="step__description">{{ m.threeSteps.step1Description }}</span>
              </div>
              <div class="col-lg-5 m-auto">
                <nuxt-img
                  src="/features/three-steps-create-form/step1.svg"
                  class="w-lg-40 d-block img-fluid my-auto"
                  :alt="m.threeSteps.step1Alt"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <div class="carousel-item">
            <div class="d-flex flex-column-reverse flex-lg-row flex-lg-row-reverse">
              <div class="col-lg-6 ms-lg-5 mt-5 mt-lg-0">
                <span class="step__heading">{{ m.threeSteps.step(2) }}</span>
                <h3 class="step__section-heading">{{ m.threeSteps.step2Title }}</h3>
                <span class="step__description">{{ m.threeSteps.step2Description }}</span>
              </div>
              <div class="col-lg-5 m-auto">
                <nuxt-img
                  src="/features/three-steps-create-form/step2.svg"
                  class="w-lg-40 d-block img-fluid my-auto"
                  :alt="m.threeSteps.step2Alt"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
          <div class="carousel-item">
            <div class="d-flex flex-column-reverse flex-lg-row">
              <div class="col-lg-6 me-lg-5 mt-5 mt-lg-0">
                <span class="step__heading">{{ m.threeSteps.step(3) }}</span>
                <h3 class="step__section-heading">{{ m.threeSteps.step3Title }}</h3>
                <span class="step__description">{{ m.threeSteps.step3Description }}</span>
              </div>
              <div class="col-lg-5 m-auto">
                <nuxt-img
                  src="/features/three-steps-create-form/step3.svg"
                  class="w-lg-40 d-block img-fluid my-auto"
                  :alt="m.threeSteps.step3Alt"
                  loading="lazy"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
const m = useMessages()
</script>

<style scoped>
.subheading__text {
  font-size: 16px;
  margin-top: 12px;
}
.step__heading {
  color: var(--clr-primary);
  font-weight: 700;
  margin-bottom: 8px;
}
.step__description {
  font-size: 15px;
  font-weight: 500;
}
.step__section-heading {
  font-size: 28px;
  font-weight: 600;
}
.step__circle {
  position: absolute;
  top: 50%;
  right: 50%;
}
.carousel-indicators li {
  background-color: var(--clr-primary);
}
</style>
