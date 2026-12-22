<template>
  <JotformAlternativeSection id="jot-compare-heading" :heading="heading" :intro="intro">
    <table class="jot-table">
      <thead>
        <tr>
          <th scope="col">{{ columns.feature }}</th>
          <th scope="col" class="jot-table__ours">{{ columns.ours }}</th>
          <th scope="col">{{ columns.theirs }}</th>
        </tr>
      </thead>
      <tbody>
        <tr v-for="row in rows" :key="row.label">
          <th scope="row">{{ row.label }}</th>
          <td class="jot-table__ours" :data-label="columns.ours">
            <JotformAlternativeRichText :content="row.ours" />
          </td>
          <td :data-label="columns.theirs">
            <JotformAlternativeRichText :content="row.theirs" />
          </td>
        </tr>
      </tbody>
    </table>
    <p v-for="(note, index) in notes" :key="index" class="jot-table__note">
      <JotformAlternativeRichText :content="note" />
    </p>
  </JotformAlternativeSection>
</template>

<script setup>
defineProps({
  heading: { type: String, required: true },
  intro: { type: String, default: null },
  // { feature, ours, theirs }
  columns: { type: Object, required: true },
  // { label, ours, theirs }, where ours and theirs are RichText content
  rows: { type: Array, required: true },
  notes: { type: Array, default: () => [] },
})
</script>

<style scoped>
.jot-table {
  width: 100%;
  border-collapse: collapse;
  table-layout: fixed;
  font-size: var(--fs-sm);
  line-height: 1.5;
}

.jot-table th,
.jot-table td {
  padding: var(--space-3) var(--space-4);
  border-bottom: 1px solid var(--border-light);
  text-align: left;
  vertical-align: top;
  overflow-wrap: break-word;
}

.jot-table thead th,
.jot-table tbody th {
  color: var(--fg-1);
  font-weight: var(--fw-semibold);
}

.jot-table thead th:first-child {
  width: 22%;
}

.jot-table__ours {
  background: var(--bg-violet-25);
}

.jot-table__note {
  margin: var(--space-4) 0 0;
  font-size: var(--fs-sm);
  line-height: 1.6;
}

/* Each row becomes a card on phones, with the column name above each cell. */
@media (max-width: 640px) {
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
    border: 1px solid var(--border-light);
    border-radius: var(--r-lg);
    overflow: hidden;
  }

  .jot-table td::before {
    content: attr(data-label);
    display: block;
    color: var(--fg-1);
    font-weight: var(--fw-semibold);
  }
}
</style>
