<template>
  <div class="comparison-option-select__card">
    <button
      v-if="selectedOption"
      type="button"
      class="comparison__clear"
      :aria-label="`Remove ${selectedOption} from the comparison`"
      @click="emit('change', '', cardNumber)"
    >
      <IconsX :size="12" />
    </button>
    <div
      class="comparison__logo-wrapper d-flex justify-content-center align-items-center"
    >
      <img
        class="form-builder-logo"
        v-if="selectedOption"
        :src="formBuildersLogoSrc[selectedOption]"
      />
      <nuxt-img v-else src="/form-building-platforms/plus.svg" />
    </div>
    <div class="comparison__dropdown-wrapper">
      <select
        class="form-select"
        :value="selectedOption"
        @change="emit('change', $event.target.value, cardNumber)"
      >
        <option disabled value="">Select a tool</option>
        <option v-for="option in options" :key="option" :value="option">
          {{ option }}
        </option>
      </select>
    </div>
  </div>
</template>

<script setup>
defineProps({
  cardNumber: { type: Number, required: true },
  options: { type: Array, required: true },
  selectedOption: { type: String, default: '' },
  formBuildersLogoSrc: { type: Object, required: true },
})

// Emits the picked tool's name, or '' when the card is cleared.
const emit = defineEmits(['change'])
</script>

<style scoped>
.comparison-option-select__card {
  position: relative;
  border-radius: 4px;
  border: 1px solid #eaecf0;
  box-shadow: var(--box-shadow-lg);
}

.comparison__clear {
  position: absolute;
  top: 12px;
  right: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  width: 28px;
  height: 28px;
  border: 1px solid #eaecf0;
  border-radius: 50%;
  background: #fff;
  color: #475467;
  cursor: pointer;
  transition: background 140ms ease, color 140ms ease;
}

.comparison__clear:hover {
  background: #f2f4f7;
  color: #101828;
}

.comparison__clear:focus-visible {
  outline: 2px solid #6938ef;
  outline-offset: 2px;
}

.comparison__logo-wrapper {
  padding: 48px 24px 12px;
  min-height: 154px;
}

.form-builder-logo {
  max-height: 40px;
}

.comparison__dropdown-wrapper {
  border-top: 1px solid #eaecf0;
  padding: 40px 24px 72px;
}
</style>
