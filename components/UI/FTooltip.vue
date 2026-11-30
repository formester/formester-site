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
      <span class="ftooltip__bubble" role="tooltip" :style="position">{{ text }}</span>
    </Teleport>
  </span>
</template>

<script setup>
const props = defineProps({
  text: { type: String, required: true },
  // Shows only when the slot's element is cut off with an ellipsis.
  whenCutOff: { type: Boolean, default: false },
})

const GAP = 6
// Half the bubble's max width plus a small margin, so it stays inside the screen's edges.
const EDGE = 138

const trigger = useTemplateRef('trigger')
// Where the open tooltip sits in the document, e.g. {left: "320px", top: "540px"}; null while closed.
const position = ref(null)

const isCutOff = () => {
  const content = trigger.value.firstElementChild
  return content.scrollWidth > content.clientWidth
}

const show = () => {
  if (props.whenCutOff && !isCutOff()) return

  position.value = positionAbove(trigger.value.getBoundingClientRect())
}

const hide = () => {
  position.value = null
}

function positionAbove(rect) {
  const center = rect.left + rect.width / 2
  const left = Math.max(EDGE, Math.min(center, document.documentElement.clientWidth - EDGE))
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
</style>
