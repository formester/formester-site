<template>
  <span
    ref="trigger"
    class="ftooltip"
    @mouseenter="show"
    @mouseleave="hide"
    @focusin="show"
    @focusout="hide"
    @keydown.esc="hide"
  >
    <slot />
    <!-- In the body, so a card with hidden overflow doesn't cut it off. -->
    <Teleport v-if="position" to="body">
      <span :class="['ftooltip__bubble', `ftooltip__bubble--${size}`]" role="tooltip" :style="position">
        {{ text }}
        <span v-if="hint" class="ftooltip__hint">{{ hint }}</span>
      </span>
    </Teleport>
  </span>
</template>

<script setup>
const props = defineProps({
  text: { type: String, required: true },
  // Shows only when the slot's element is cut off with an ellipsis.
  whenCutOff: { type: Boolean, default: false },
  // A second line under the text, e.g. "Click to use this prompt".
  hint: { type: String, default: null },
  // sm: short centred text. lg: wider, left-aligned, for a sentence or two.
  size: { type: String, default: 'sm' },
  // Milliseconds to wait before showing, so passing the mouse over doesn't flash it, e.g. 500.
  delay: { type: Number, default: 0 },
  // Turns the tooltip off, e.g. once the hint it gives no longer applies.
  disabled: { type: Boolean, default: false },
})

const GAP = 6
// Half of each size's max width plus a small margin, so the bubble stays inside the screen's edges.
const EDGE_BY_SIZE = { sm: 138, lg: 158 }

const trigger = useTemplateRef('trigger')
// Where the open tooltip sits in the document, e.g. {left: "320px", top: "540px"}; null while closed.
const position = ref(null)

const isCutOff = () => {
  const content = trigger.value.firstElementChild
  return content.scrollWidth > content.clientWidth
}

// Phones fire a fake mouseenter on tap, which would leave the tooltip stuck open.
const isTouchScreen = () => window.matchMedia('(hover: none)').matches

let showTimer = null

const show = () => {
  if (props.disabled || isTouchScreen()) return
  if (props.whenCutOff && !isCutOff()) return

  showTimer = setTimeout(open, props.delay)
}

// Measures on open, not on hover, in case the page scrolled during the delay.
const open = () => {
  position.value = positionAbove(trigger.value.getBoundingClientRect())
}

const hide = () => {
  clearTimeout(showTimer)
  position.value = null
}

onBeforeUnmount(() => clearTimeout(showTimer))

function positionAbove(rect) {
  const center = rect.left + rect.width / 2
  const edge = EDGE_BY_SIZE[props.size]
  const left = Math.max(edge, Math.min(center, document.documentElement.clientWidth - edge))
  return { left: `${left + window.scrollX}px`, top: `${rect.top + window.scrollY - GAP}px` }
}
</script>

<style scoped>
.ftooltip {
  display: inline-flex;
  min-width: 0;
  max-width: 100%;
}

.ftooltip__bubble {
  position: absolute;
  z-index: 1100;
  width: max-content;
  max-width: 260px;
  padding: var(--space-1) var(--space-2);
  border-radius: var(--r-lg);
  border: 1px solid var(--border-dark);
  background: var(--bg-primary);
  color: var(--fg-2);
  box-shadow: var(--shadow-md);
  font-size: var(--fs-xs);
  line-height: var(--lh-sm);
  text-align: center;
  pointer-events: none;
  transform: translate(-50%, -100%);
}

.ftooltip__bubble--lg {
  max-width: 300px;
  padding: var(--space-2) var(--space-3);
  border-color: var(--border-light);
  border-radius: var(--r-xl);
  box-shadow: var(--shadow-lg);
  color: var(--fg-strong);
  font-size: 13px;
  text-align: left;
}

.ftooltip__hint {
  display: block;
  margin-top: var(--space-1);
  color: var(--violet-500);
  font-size: var(--fs-xs);
  font-weight: var(--fw-semibold);
}
</style>
