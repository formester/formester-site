<template>
  <div class="jot-visual" aria-hidden="true">
    <div v-for="field in fields" :key="field.label" class="jot-visual__field">
      <span class="jot-visual__label">{{ field.label }}</span>
      <span class="jot-visual__input">
        {{ field.value }}
        <span v-if="field.action" class="jot-visual__action">{{ field.action }}</span>
        <ChevronDown v-else-if="field.select" class="jot-visual__chevron" />
      </span>
    </div>
    <span v-if="button" class="jot-visual__button">{{ button }}</span>
    <div v-for="item in items" :key="item.text" class="jot-visual__item">
      <IconCheckCircleSolid v-if="item.done" :size="18" check-color="#fff" class="jot-visual__done" />
      <IconEditSquare v-else :size="18" class="jot-visual__todo" />
      <span class="jot-visual__text">{{ item.text }}</span>
      <span class="jot-visual__pill" :class="{ 'jot-visual__pill--done': item.done }">{{ item.status }}</span>
    </div>
  </div>
</template>

<script setup>
import ChevronDown from '@/components/icons/ChevronDown.vue'
import IconCheckCircleSolid from '@/components/icons/IconCheckCircleSolid.vue'
import IconEditSquare from '@/components/icons/IconEditSquare.vue'

defineProps({
  // { label, value, action?, select? }
  fields: { type: Array, default: () => [] },
  button: { type: String, default: null },
  // { text, status, done }
  items: { type: Array, default: () => [] },
})
</script>

<style scoped>
.jot-visual {
  container-type: inline-size;
  display: flex;
  flex-direction: column;
  gap: var(--space-3);
  padding: var(--space-4);
  border: 1px solid var(--gray-200);
  border-radius: var(--r-lg);
  background: var(--gray-50);
  color: var(--fg-1);
  font-size: 13px;
  line-height: 1.4;
}

.jot-visual__field {
  display: flex;
  flex-direction: column;
  gap: 6px;
}

.jot-visual__label {
  font-size: 12px;
  font-weight: var(--fw-medium);
  color: var(--fg-2);
}

.jot-visual__input,
.jot-visual__item {
  display: flex;
  align-items: center;
  gap: var(--space-2);
  padding: 10px 12px;
  border: 1px solid var(--gray-200);
  border-radius: 10px;
  background: #fff;
}

.jot-visual__input {
  justify-content: space-between;
}

.jot-visual__action {
  color: var(--violet-600);
  font-weight: var(--fw-semibold);
}

.jot-visual__chevron {
  color: var(--fg-muted);
}

.jot-visual__button {
  align-self: flex-start;
  padding: 9px 16px;
  border-radius: var(--r-full);
  background: var(--violet-500);
  color: #fff;
  font-weight: var(--fw-semibold);
}

.jot-visual__done {
  flex-shrink: 0;
  color: #079455;
}

.jot-visual__todo {
  flex-shrink: 0;
  color: #b54708;
}

.jot-visual__pill {
  margin-left: auto;
  padding: 3px 10px;
  border-radius: var(--r-full);
  background: #fffaeb;
  color: #b54708;
  font-size: 11px;
  font-weight: var(--fw-semibold);
  white-space: nowrap;
}

.jot-visual__pill--done {
  background: #ecfdf3;
  color: #027a48;
}

@media (max-width: 575px) {
  .jot-visual {
    padding: var(--space-3);
  }
}

/* Narrow box: phones, and the two-column layout on tablets. */
@container (max-width: 280px) {
  .jot-visual__item {
    flex-wrap: wrap;
  }

  .jot-visual__text {
    flex: 1 0 calc(100% - 26px);
  }

  .jot-visual__pill {
    margin-left: 26px;
  }
}
</style>
