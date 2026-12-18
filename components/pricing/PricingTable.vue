<template>
  <div>
    <!-- desktop -->
    <div class="table-responsive mt-5 d-none d-md-block">
      <table class="table text-start">
        <thead>
          <tr class="plan-header">
            <td></td>
            <td>
              <div class="plan__name mb-3">{{ m.pricing.plans.free }}</div>
              <div class="d-flex align-items-baseline mt-2 mb-3">
                <span class="pricing__amount">{{ pricingPlansMonthly.free }}</span>
                <span class="pricing__timeline ms-1 text-nowrap"
                  >{{ m.pricing.perMonth }}</span
                >
              </div>
              <a
                :href="m.links.signup"
                class="table__button muted d-block text-center"
              >
                {{ m.pricing.startForFree }}</a
              >
            </td>
            <td>
              <div class="plan__name mb-3">{{ m.pricing.plans.personal }}</div>
              <div class="d-flex align-items-baseline mt-2 mb-3">
                <span class="pricing__amount" v-show="!isYearly" :aria-hidden="isYearly">{{ pricingPlansMonthly.personal }}</span>
                <span class="pricing__amount" v-show="isYearly" :aria-hidden="!isYearly">{{ pricingPlansYearly.personal }}</span>
                <span class="pricing__timeline ms-1 text-nowrap"
                  >{{ m.pricing.perMonth }}</span
                >
              </div>
              <a
                :href="m.links.signup"
                class="table__button d-block text-center"
                >{{ m.pricing.getStartedTable }}</a
              >
            </td>
            <td>
              <div class="plan__name mb-3">
                {{ m.pricing.plans.business }}<span class="badge ms-2">{{ m.pricing.popular }}</span>
              </div>
              <div class="d-flex align-items-baseline mt-2 mb-3">
                <span class="pricing__amount" v-show="!isYearly" :aria-hidden="isYearly">{{ pricingPlansMonthly.business }}</span>
                <span class="pricing__amount" v-show="isYearly" :aria-hidden="!isYearly">{{ pricingPlansYearly.business }}</span>
                <span class="pricing__timeline ms-1 text-nowrap"
                  >{{ m.pricing.perMonth }}</span
                >
              </div>
              <a
                :href="m.links.signup"
                class="table__button hglt d-block text-center"
                >{{ m.pricing.getStartedTable }}</a
              >
            </td>
          </tr>
        </thead>
        <tbody>
          <template v-for="category in comparisonTableFeatures" :key="`${category.category}`">
            <tr class="category-header">
              <th colspan="4" class="category-title">{{ category.category }}</th>
            </tr>
            <tr v-for="feature in category.features" :key="`${category.category}-${feature.name}`">
              <th class="feature">
                <div class="feature-with-tooltip">
                  <template v-if="feature.link">
                    <a :href="feature.link" target="_blank" rel="noopener noreferrer" class="feature-link">
                      <span>{{ feature.name }}</span>
                      <svg
                        class="feature-link__icon"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M14 6L14 2M14 2H10M14 2L8.66667 7.33333M6.66667 3.33333H5.2C4.0799 3.33333 3.51984 3.33333 3.09202 3.55132C2.71569 3.74307 2.40973 4.04903 2.21799 4.42535C2 4.85318 2 5.41323 2 6.53333V10.8C2 11.9201 2 12.4802 2.21799 12.908C2.40973 13.2843 2.71569 13.5903 3.09202 13.782C3.51984 14 4.0799 14 5.2 14H9.46667C10.5868 14 11.1468 14 11.5746 13.782C11.951 13.5903 12.2569 13.2843 12.4487 12.908C12.6667 12.4802 12.6667 11.9201 12.6667 10.8V9.33333"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </a>
                  </template>
                  <template v-else>
                    {{ feature.name }}
                  </template>
                  <div class="info-icon-container" v-if="feature.description">
                    <img
                      class="question__icon"
                      src="@/assets/images/icons/question.svg"
                      :alt="m.pricing.infoIconAlt"
                    />
                    <div class="tooltip">{{ feature.description }}</div>
                  </div>
                </div>
              </th>
              <td>
                <template v-if="isIncluded(feature.free)">
                  <nuxt-img src="check-violet.svg" :alt="m.pricing.included" />
                </template>
                <template v-else>
                  {{ feature.free }}
                </template>
              </td>
              <td>
                <template v-if="isIncluded(feature.pro)">
                  <nuxt-img src="check-violet.svg" :alt="m.pricing.included" />
                </template>
                <template v-else>
                  {{ feature.pro }}
                </template>
              </td>
              <td>
                <template v-if="isIncluded(feature.business)">
                  <nuxt-img src="check-violet.svg" :alt="m.pricing.included" />
                </template>
                <template v-else>
                  {{ feature.business }}
                </template>
              </td>
            </tr>
          </template>
        </tbody>
        <tfoot>
          <tr class="plan-header">
            <td></td>
            <td>
              <a
                :href="m.links.signup"
                class="table__button muted d-block text-center"
                >{{ m.pricing.startForFree }}</a
              >
            </td>
            <td>
              <a
                :href="m.links.signup"
                class="table__button d-block text-center"
                >{{ m.pricing.getStartedTable }}</a
              >
            </td>
            <td>
              <a
                :href="m.links.signup"
                class="table__button hglt d-block text-center"
              >
                {{ m.pricing.getStartedTable }}
              </a>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>

    <!-- mobile -->
    <div class="d-md-none d-flex flex-column text-start">
      <!-- free -->
      <div class="mt-4">
        <div class="plan__name mb-3">{{ m.pricing.plans.free }}</div>
        <div class="d-flex align-items-baseline mt-3 mb-4">
          <span class="pricing__amount">{{ pricingPlansMonthly.free }}</span>
          <span class="pricing__timeline ms-1 text-nowrap">{{ m.pricing.perMonth }}</span>
        </div>
        <a
          :href="m.links.signup"
          class="table__button muted d-block text-center"
        >
          {{ m.pricing.startForFree }}
        </a>
      </div>
      <table class="table text-start">
        <tbody>
          <template v-for="category in comparisonTableFeatures" :key="`${category.category}-free`">
            <tr class="category-header">
              <th colspan="2" class="category-title">{{ category.category }}</th>
            </tr>
            <tr v-for="feature in category.features" :key="`${category.category}-${feature.name}-free`">
              <th class="feature">
                <div class="feature-with-tooltip">
                  <template v-if="feature.link">
                    <a :href="feature.link" target="_blank" rel="noopener noreferrer" class="feature-link">
                      <span>{{ feature.name }}</span>
                       <svg
                        class="feature-link__icon"
                        width="16"
                        height="16"
                        viewBox="0 0 16 16"
                        fill="none"
                        xmlns="http://www.w3.org/2000/svg"
                        aria-hidden="true"
                      >
                        <path
                          d="M14 6L14 2M14 2H10M14 2L8.66667 7.33333M6.66667 3.33333H5.2C4.0799 3.33333 3.51984 3.33333 3.09202 3.55132C2.71569 3.74307 2.40973 4.04903 2.21799 4.42535C2 4.85318 2 5.41323 2 6.53333V10.8C2 11.9201 2 12.4802 2.21799 12.908C2.40973 13.2843 2.71569 13.5903 3.09202 13.782C3.51984 14 4.0799 14 5.2 14H9.46667C10.5868 14 11.1468 14 11.5746 13.782C11.951 13.5903 12.2569 13.2843 12.4487 12.908C12.6667 12.4802 12.6667 11.9201 12.6667 10.8V9.33333"
                          stroke="currentColor"
                          stroke-width="1.5"
                          stroke-linecap="round"
                          stroke-linejoin="round"
                        />
                      </svg>
                    </a>
                  </template>
                  <template v-else>
                    {{ feature.name }}
                  </template>
                  <div class="info-icon-container" v-if="feature.description">
                    <img
                      class="question__icon"
                      src="@/assets/images/icons/question.svg"
                      :alt="m.pricing.infoIconAlt"
                    />
                    <div class="tooltip">{{ feature.description }}</div>
                  </div>
                </div>
              </th>
              <td>
                <template v-if="isIncluded(feature.free)">
                  <nuxt-img src="check-violet.svg" :alt="m.pricing.included" />
                </template>
                <template v-else>
                  {{ feature.free }}
                </template>
              </td>
            </tr>
          </template>
        </tbody>
        <tfoot>
          <tr>
            <td colspan="2">
              <a
                :href="m.links.signup"
                class="table__button muted d-block text-center"
              >
                {{ m.pricing.startForFree }}
              </a>
            </td>
          </tr>
        </tfoot>
      </table>
      <!-- personal -->
      <div class="mt-5">
        <div class="plan__name mb-3">{{ m.pricing.plans.personal }}</div>
        <div class="d-flex align-items-baseline mt-3 mb-4">
          <span class="pricing__amount" v-show="!isYearly" :aria-hidden="isYearly">{{ pricingPlansMonthly.personal }}</span>
          <span class="pricing__amount" v-show="isYearly" :aria-hidden="!isYearly">{{ pricingPlansYearly.personal }}</span>
          <span class="pricing__timeline ms-1 text-nowrap">{{ m.pricing.perMonth }}</span>
        </div>
        <a
          :href="m.links.signup"
          class="table__button d-block text-center"
        >
          {{ m.pricing.getStarted }}
        </a>
      </div>
      <table class="table text-start">
        <tbody>
          <template v-for="category in comparisonTableFeatures" :key="`${category.category}-personal`">
            <tr class="category-header">
              <th colspan="2" class="category-title">{{ category.category }}</th>
            </tr>
            <tr v-for="feature in category.features" :key="`${category.category}-${feature.name}-personal`">
              <th class="feature">
                <div class="feature-with-tooltip">
                  <template v-if="feature.link">
                    <a :href="feature.link" target="_blank" rel="noopener noreferrer" class="feature-link">
                      {{ feature.name }}
                    </a>
                  </template>
                  <template v-else>
                    {{ feature.name }}
                  </template>
                  <div class="info-icon-container" v-if="feature.description">
                    <img
          class="question__icon"
          src="@/assets/images/icons/question.svg"
          :alt="m.pricing.infoIconAlt"
        />
                    <div class="tooltip">{{ feature.description }}</div>
                  </div>
                </div>
              </th>
              <td>
                <template v-if="isIncluded(feature.pro)">
                  <nuxt-img src="check-violet.svg" :alt="m.pricing.included" />
                </template>
                <template v-else>
                  {{ feature.pro }}
                </template>
              </td>
            </tr>
          </template>
        </tbody>
        <tfoot>
          <tr>
            <td colspan="2">
              <a
                :href="m.links.signup"
                class="table__button d-block text-center"
              >
                {{ m.pricing.getStarted }}
              </a>
            </td>
          </tr>
        </tfoot>
      </table>
      <!-- business -->
      <div class="mt-5">
        <div class="plan__name mb-3">
          {{ m.pricing.plans.business }}<span class="badge ms-2">{{ m.pricing.popular }}</span>
        </div>
        <div class="d-flex align-items-baseline mt-3 mb-4">
          <span class="pricing__amount" v-show="!isYearly" :aria-hidden="isYearly">{{ pricingPlansMonthly.business }}</span>
          <span class="pricing__amount" v-show="isYearly" :aria-hidden="!isYearly">{{ pricingPlansYearly.business }}</span>
          <span class="pricing__timeline ms-1 text-nowrap">{{ m.pricing.perMonth }}</span>
        </div>
        <a
          :href="m.links.signup"
          class="table__button hglt d-block text-center"
        >
          {{ m.pricing.getStarted }}
        </a>
      </div>
      <table class="table text-start">
        <tbody>
          <template v-for="category in comparisonTableFeatures" :key="`${category.category}-business`">
            <tr class="category-header">
              <th colspan="2" class="category-title">{{ category.category }}</th>
            </tr>
            <tr v-for="feature in category.features" :key="`${category.category}-${feature.name}-business`">
              <th class="feature">
                <div class="feature-with-tooltip">
                  <template v-if="feature.link">
                    <a :href="feature.link" target="_blank" rel="noopener noreferrer" class="feature-link">
                      {{ feature.name }}
                    </a>
                  </template>
                  <template v-else>
                    {{ feature.name }}
                  </template>
                  <div class="info-icon-container" v-if="feature.description">
                    <img
                      class="question__icon"
                      src="@/assets/images/icons/question.svg"
                      :alt="m.pricing.infoIconAlt"
                    />
                    <div class="tooltip">{{ feature.description }}</div>
                  </div>
                </div>
              </th>
              <td>
                <template v-if="isIncluded(feature.business)">
                  <nuxt-img src="check-violet.svg" :alt="m.pricing.included" />
                </template>
                <template v-else>
                  {{ feature.business }}
                </template>
              </td>
            </tr>
          </template>
        </tbody>
        <tfoot>
          <tr>
            <td colspan="2">
              <a
                :href="m.links.signup"
                class="table__button hglt d-block text-center"
              >
                {{ m.pricing.getStarted }}
              </a>
            </td>
          </tr>
        </tfoot>
      </table>
    </div>
  </div>
</template>

<script setup>
defineProps({
  comparisonTableFeatures: {
    type: Array,
    required: true,
  },
  pricingPlansMonthly: {
    type: Object,
    required: true,
  },
  pricingPlansYearly: {
    type: Object,
    required: true,
  },
  isYearly: {
    type: Boolean,
    required: true,
  },
})

const m = useMessages()

// A plan includes a feature when the table value is true or the 'Yes' the English data uses.
const isIncluded = (value) => value === true || value === 'Yes'
</script>

<style scoped>
/* TABLE */
thead tr td {
  border: none;
}

tr td,
tr th {
  padding-block: 12px;
  font-size: 14px;
  border: none;
}

tr td,
thead tr td {
  padding-inline: 20px;
}

table td {
  text-align: center;
  min-width: 169px;
}

/* comparison checkmarks — legible but proportionate to the 14px row text */
table td img {
  width: 18px;
  height: 18px;
}

table tr:nth-child(even) {
  background: #f9fafb;
}

.plan__name {
  font-size: 18px;
  font-weight: 600;
  text-align: start;
}

.table__button {
  padding: 9px 14px;
  background-color: var(--clr-primary-light);
  color: var(--clr-primary);
  border-radius: 8px;
  font-weight: 600;
  transition: background 160ms ease, color 160ms ease;
  white-space: nowrap;
}

.table__button:hover {
  color: #371d72;
  background: #d1ceff;
}

.table__button.hglt {
  background-color: var(--clr-primary);
  color: white;
}

.table__button.hglt:hover {
  background: var(--clr-primary-hover);
}

.table__button.muted {
  color: var(--clr-text-secondary);
  border: 1px solid #d0d5dd;
  background: white;
  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
}

.table__button.muted:hover {
  border: 1px solid #d0d5dd;
  background: #f9fafb;
  box-shadow: 0px 1px 2px 0px rgba(16, 24, 40, 0.05);
}

.feature {
  font-weight: 500;
}

.category-header {
  background: white !important;
}

.category-title {
  font-weight: 600;
  font-size: 16px;
  color: var(--clr-primary);
  padding-inline: 8px ;
  padding-top: 32px;
  padding-bottom: 16px;
  border-bottom: 1px solid #eaecf0;
}

/* Tooltip Styles */
.feature-with-tooltip {
  display: flex;
  align-items: center;
  gap: 8px;
}

.info-icon-container {
  position: relative;
  display: inline-flex;
  align-items: center;
}

.info-icon {
  opacity: 0.6;
  transition: opacity 0.2s ease;
}

.info-icon:hover {
  opacity: 1;
}

.tooltip {
  position: absolute;
  top: 50%;
  left: 100%;
  transform: translateY(-50%);
  margin-left: 12px;
  padding: 8px 12px;
  background: #1f2937;
  color: white;
  font-size: 12px;
  font-weight: 400;
  line-height: 1.4;
  border-radius: 6px;
  width: fit-content;
  max-width: none;
  white-space: nowrap;
  word-wrap: break-word;
  text-align: left;
  opacity: 0;
  visibility: hidden;
  transition: opacity 0.2s ease, visibility 0.2s ease;
  z-index: 10;
  box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
}

.tooltip::after {
  content: '';
  position: absolute;
  top: 50%;
  left: -4px;
  transform: translateY(-50%);
  border: 4px solid transparent;
  border-right-color: #1f2937;
}

.info-icon-container:hover .tooltip {
  opacity: 1;
  visibility: visible;
}

@media screen and (max-width: 768px) {
  .tooltip {
    position: fixed;
    bottom: auto;
    top: 50%;
    left: 50%;
    transform: translate(-50%, -50%);
    margin: 0;
    max-width: calc(100% - 32px);
    white-space: normal;
    z-index: 1000;
  }

  .tooltip::after {
    display: none;
  }
}

.plan__name:has(.badge) {
  white-space: nowrap;
}

.badge {
  color: var(--clr-primary);
  font-size: 11px;
  font-weight: 700;
  line-height: 1;
  letter-spacing: 0.03em;
  text-transform: uppercase;
  background: #f4ebff;
  border-radius: 999px;
  padding: 4px 9px;
}

.pricing__amount {
  color: var(--clr-text-primary);
  font-size: 48px;
  font-weight: 600;
  line-height: 60px;
  letter-spacing: -0.96px;
}

.pricing__timeline {
  color: var(--clr-text-secondary);
  font-size: 16px;
  font-weight: 500;
  line-height: 24px;
}

.feature-link {
  display: inline-flex;
  align-items: center;
  gap: 6px;
  color: var(--clr-text-primary);
  transition: color 0.2s ease;
  text-decoration: none;
}

.feature-link:hover {
  color: var(--clr-primary);
}

.feature-link__icon {
  width: 16px;
  height: 16px;
  color: #98A2B3;
}

.feature-link:hover .feature-link__icon {
  color: var(--clr-primary);
}

@media screen and (max-width: 768px) {
  table td {
    text-align: right;
  }
}
</style>
