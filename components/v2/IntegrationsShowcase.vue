<template>
  <V2DualMarquee
    :badge="resolvedBadge"
    :heading="resolvedHeading"
    :description="resolvedDescription"
    :integrations="resolvedIntegrations"
    :cta="resolvedCta"
    :background="background"
  />
</template>

<script setup>
import { computed } from 'vue'

const DEFAULT_INTEGRATIONS = [
  { name: 'Airtable',        imageUrl: '/icons/airtable.svg' },
  { name: 'Notion',          imageUrl: '/icons/notion.svg' },
  { name: 'Google Sheets',   imageUrl: '/icons/googlesheets.svg' },
  { name: 'Gmail',           imageUrl: '/icons/gmail.svg' },
  { name: 'Outlook',         imageUrl: '/icons/ms_outlook.svg' },
  { name: 'Mailchimp',       imageUrl: '/icons/mailchimp.svg' },
  { name: 'Trello',          imageUrl: '/icons/trello.svg' },
  { name: 'Asana',           imageUrl: '/icons/asana.svg' },
  { name: 'ClickUp',         imageUrl: '/icons/clickup.svg' },
  { name: 'HubSpot',         imageUrl: '/icons/hubspot.svg' },
  { name: 'Salesforce',      imageUrl: '/icons/salesforce.svg' },
  { name: 'Zoho CRM',        imageUrl: '/icons/zoho.svg' },
  { name: 'Google Calendar', imageUrl: '/icons/g-calendar.svg' },
  { name: 'Calendly',        imageUrl: '/icons/calendly.svg' },
  { name: 'Google Docs',     imageUrl: '/icons/googledocs.svg' },
  { name: 'PDF.co',          imageUrl: '/icons/pdfco.svg' },
  { name: 'Google Drive',    imageUrl: '/icons/googledrive.svg' },
  { name: 'Dropbox',         imageUrl: '/icons/dropbox.svg' },
  { name: 'OneDrive',        imageUrl: '/icons/ms_onedrive.svg' },
  { name: 'DocuSign',        imageUrl: '/icons/docusign.svg' },
  { name: 'Adobe Sign',      imageUrl: '/icons/adobesign.svg' },
  { name: 'ConvertKit',      imageUrl: '/icons/convertkit.svg' },
  { name: 'ActiveCampaign',  imageUrl: '/icons/activecampaign.svg' },
]

const props = defineProps({
  // badge, heading, description and cta default to the locale's messages when left out.
  badge:        { type: String, default: undefined },
  title:        { type: [String, Array], default: null },
  heading:      { type: String, default: undefined },
  description:  { type: String, default: undefined },
  integrations: { type: Array,  default: () => [] },
  cta:          { type: Object, default: undefined },
  background:   { type: String, default: '' },
})

const m = useMessages()
const localePath = useLocalePath()
const orDefault = (value, fallback) => (value === undefined ? fallback : value)

const resolvedBadge = computed(() => orDefault(props.badge, m.value.integrations.badge))
const resolvedDescription = computed(() => orDefault(props.description, m.value.integrations.description))
const resolvedCta = computed(() =>
  orDefault(props.cta, { link: localePath('/integrations/'), text: m.value.integrations.browseAll })
)

const resolvedHeading = computed(() => {
  if (props.title) {
    if (Array.isArray(props.title)) return props.title.map(t => t.text).join('')
    return props.title
  }
  return orDefault(props.heading, m.value.integrations.heading)
})

const resolvedIntegrations = computed(() =>
  props.integrations.length ? props.integrations : DEFAULT_INTEGRATIONS
)
</script>
