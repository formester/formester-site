<template>
  <JotformAlternativeSection id="jot-compare-heading" :heading="heading" :intro="intro">
    <div class="jot-table__frame">
      <table class="jot-table">
        <thead>
          <tr>
            <th scope="col">{{ columns.feature }}</th>
            <th v-for="side in SIDES" :key="side" scope="col" :class="`jot-table__${side}`">
              <span class="jot-table__brand">
                <img :src="columns[side].logo" alt="" width="24" height="24" />
                {{ columns[side].name }}
              </span>
            </th>
          </tr>
        </thead>
        <tbody v-for="group in groups" :key="group.title">
          <tr class="jot-table__group">
            <th colspan="3" scope="colgroup">{{ group.title }}</th>
          </tr>
          <tr v-for="row in group.rows" :key="row.label">
            <th scope="row">{{ row.label }}</th>
            <td v-for="side in SIDES" :key="side" :class="`jot-table__${side}`" :data-label="columns[side].name">
              <div class="jot-table__cell">
                <IconCheckCircleSolid
                  v-if="side === 'ours' && row.oursIsBetter"
                  :size="18"
                  check-color="#fff"
                  class="jot-table__check"
                />
                <span>
                  <span v-if="side === 'ours' && row.oursIsBetter" class="visually-hidden">{{ betterLabel }}</span>
                  <JotformAlternativeRichText :content="row[side]" />
                </span>
              </div>
            </td>
          </tr>
        </tbody>
      </table>
    </div>
    <p v-for="(note, index) in notes" :key="index" class="jot-table__note">
      <JotformAlternativeRichText :content="note" />
    </p>
  </JotformAlternativeSection>
</template>

<script setup>
import IconCheckCircleSolid from '@/components/icons/IconCheckCircleSolid.vue'

const SIDES = ['ours', 'theirs']

defineProps({
  heading: { type: String, required: true },
  intro: { type: String, default: null },
  // { feature, ours: { name, logo }, theirs: { name, logo } }
  columns: { type: Object, required: true },
  // { title, rows: { label, ours, theirs, oursIsBetter? }[] }
  // ours and theirs are RichText content; oursIsBetter adds a check mark to our cell
  groups: { type: Array, required: true },
  // Read out by screen readers in place of the check mark
  betterLabel: { type: String, required: true },
  notes: { type: Array, default: () => [] },
})
</script>

<style scoped>
.jot-table__frame {
  border: 1px solid var(--gray-200);
  border-radius: var(--r-2xl);
  overflow: hidden;
  background: #fff;
}

.jot-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: var(--fs-sm);
  line-height: 1.5;
}

.jot-table th,
.jot-table td {
  padding: var(--space-4) var(--space-5);
  border-bottom: 1px solid var(--gray-200);
  text-align: left;
  vertical-align: top;
  overflow-wrap: break-word;
}

.jot-table tbody:last-child tr:last-child > * {
  border-bottom: 0;
}

.jot-table th {
  color: var(--fg-1);
  font-weight: var(--fw-semibold);
}

.jot-table thead th:first-child {
  width: 22%;
}

.jot-table__brand {
  display: inline-flex;
  align-items: center;
  gap: var(--space-2);
  font-size: 16px;
}

.jot-table__brand img {
  border-radius: 6px;
}

.jot-table__ours {
  background: var(--bg-violet-25);
}

.jot-table__group th {
  padding-block: var(--space-3);
  background: var(--gray-50);
  color: var(--violet-600);
  font-size: var(--fs-xs);
  letter-spacing: 0.06em;
  text-transform: uppercase;
}

.jot-table__cell {
  display: flex;
  align-items: flex-start;
  gap: var(--space-2);
}

.jot-table__check {
  flex-shrink: 0;
  margin-top: 1px;
  color: var(--violet-500);
}

.jot-table__note {
  margin: var(--space-4) 0 0;
  font-size: var(--fs-sm);
  line-height: 1.6;
}

/* Each row becomes a card on phones, with the column name above each cell. */
@media (max-width: 640px) {
  .jot-table__frame {
    border: 0;
    border-radius: 0;
    overflow: visible;
  }

  .jot-table,
  .jot-table tbody,
  .jot-table tr,
  .jot-table th,
  .jot-table td {
    display: block;
  }

  .jot-table thead {
    display: none;
  }

  .jot-table tr {
    margin-bottom: var(--space-4);
    border: 1px solid var(--gray-200);
    border-radius: var(--r-lg);
    overflow: hidden;
  }

  .jot-table .jot-table__group {
    margin-top: var(--space-6);
    border: 0;
  }

  .jot-table th,
  .jot-table td {
    padding: var(--space-3) var(--space-4);
  }

  .jot-table tr > *:last-child {
    border-bottom: 0;
  }

  .jot-table td::before {
    content: attr(data-label);
    display: block;
    color: var(--fg-1);
    font-weight: var(--fw-semibold);
  }
}
</style>
