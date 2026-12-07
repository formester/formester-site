<template>
  <div class="container">
    <div class="upper-margin">
      <h1>Security</h1>
      <p>
        As a form builder and management service, we recognize the importance of excellent security practices for such
        critical infrastructure. While we are a small team, we take security very seriously.
      </p>

      <h2>General security practices</h2>
      <ul>
        <li>
          Access to servers, datastores, source code, and third-party tools are secured with strong non-SMS two-factor
          authentication when possible.
        </li>
        <li>We use strong, randomly-generated passwords that are never re-used.</li>
        <li>We have strong 2FA policies for all Formester personnel</li>
        <li>All Formester personnel are required to use 2FA on all first- and third-party services when possible</li>
        <li>
          Employees and the contractors we hire are given the lowest level of access that allows them to get their work
          done
        </li>
        <li>
          We use automatic security vulnerability detection tools to alert us when our dependencies have known security
          issues
        </li>
        <li>We regularly perform internal and external vulnerability scans and application penetration tests</li>
        <li>We prefer third-party tools with strong privacy and security postures that align with our goals</li>
        <li>We have strong rate-limiting measures in place to reduce API abuse</li>
        <li>We have extensive integration test coverage on our API code base</li>
        <li>We never copy production data to external devices</li>
      </ul>

      <h2>Infrastructure</h2>
      <p>
        Our servers and datastores are hosted on Amazon Web Services (AWS), under a Business Associate Agreement with
        AWS. We also use Cloudflare for DNS and security.
      </p>

      <h2>Authentication</h2>
      <p>
        At sign-up, each admin sets up a new profile with their email and password. Passwords are securely hashed using
        industry-standard bcrypt, and all secrets are securely encrypted in-transit and at-rest. We never store
        passwords or secrets as plain text.
      </p>

      <h2>Encryption</h2>
      <p>
        All communication between the Formester service and our backend service is encrypted with TLS 1.2 or higher. We
        use Automated Certificate Management provided by Let's Encrypt and Cloudflare. User data is stored in Amazon RDS
        for PostgreSQL, encrypted at rest.
      </p>

      <h2>Payments</h2>
      <p>
        Credit card and bank information is encrypted, stored, and processed by Stripe with AES-256 encryption.
        Formester stores a transient token provided by Stripe to reference a customer's credit card through the Stripe
        API. Credit cards are not stored on Formester servers.
      </p>

      <h2>Backups and recovery</h2>
      <p>
        Amazon RDS takes automated, encrypted backups of our database, kept for 14 days, so we can restore it to any
        point in that window after hardware failures, data corruption, or significant service interruptions.
      </p>

      <h2>FAQs</h2>

      <h3>What user data do you collect?</h3>
      <p>
        We're not in the business of making money off of data. However, we do collect information about how who is
        interacting with the system so we can monitor and improve the product, and provide faster, more effective
        support when issues arise. These events include API requests, sign-ins, sign-outs, etc. More information on the
        type of data we collect can be found in our <a href="/privacy/">privacy policy</a>.
      </p>

      <h3>How long is data retained and can I have it removed?</h3>
      <p>
        Server and application logs are retained for a maximum of 30 days, after which they are permanently deleted.
        Retention of account analytics can span up to 90 days, but can be permanently deleted on request. On request for
        account deletion, we delete all the data for the user and it is irrecoverable.
      </p>

      <h3>Will you fill out our security questionnaire?</h3>
      <p>
        Due to our small team size, we do not have the bandwidth to fill out security questionnaires for customers on
        our standard tiers. Please
        <a href="mailto:support@formester.com">email us</a> if you do not see one of your specific questions answered on
        this page and we can add it. For customers on an Enterprise tier, we do make an exception.
      </p>

      <h3>Do you support HIPAA and sign a BAA?</h3>
      <p>
        Yes. HIPAA is available on the Enterprise plan, and we sign a Business Associate Agreement with you. Our HIPAA
        compliance program is verified by Accountable, and you can see its current status on our
        <a href="https://app.accountablehq.com/trust/formester" target="_blank" rel="noopener noreferrer"
          >Trust Center</a
        >. See our <NuxtLink to="/hipaa-compliant-form-builder/">HIPAA page</NuxtLink> for details.
      </p>

      <h3>Do you hold SOC 2 or ISO 27001 certifications?</h3>
      <p>
        Not at this time. Please
        <a href="mailto:support@formester.com">email us</a> if you'd like to discuss your security requirements.
      </p>

      <h3>Is your system HA?</h3>
      <p>
        Yes, our infrastructure and datastores are highly available (HA). For infrastructure, we have auto scaling and
        health checks in place. For datastores, we have primary standbys in place with automatic failover. Standbys are
        always hosted in a different availability zone (AZ).
      </p>

      <h3>How do I report a potential vulnerability or security concern?</h3>
      <p>
        Please email us at
        <a href="mailto:support@formester.com">support@formester.com</a>, which will notify, and we'll get back to you
        ASAP. If you have a discovery, please discretely reach out to a member of the team via email for verification,
        vulnerability acceptance, and remediation timeline. We believe in — and participate in — responsible disclosure.
        At this time we do not have a bug-bounty program in place, but would like one in the future.
      </p>

      <h3>Any further questions?</h3>
      <p>Please <a href="mailto:support@formester.com">email us</a> and we'll happily update this doc.</p>
    </div>
  </div>
</template>

<script setup>
import { computed } from 'vue'
import getSiteMeta from '@/utils/getSiteMeta'

const meta = computed(() => {
  const metaData = {
    type: 'website',
    url: 'https://formester.com/security/',
    title: 'Security - Formester',
    description:
      "Learn about Formester's security practices, infrastructure, encryption, and compliance. We take security seriously to protect your form data.",
    mainImage: 'https://formester.com/formester-logo-meta-image.png',
    mainImageAlt: 'Formester Logo',
  }
  return getSiteMeta(metaData)
})

useHead({
  title: 'Security - Formester',
  meta: computed(() => [...meta.value]),
  link: [
    {
      hid: 'canonical',
      rel: 'canonical',
      href: 'https://formester.com/security/',
    },
  ],
})
</script>

<style scoped>
.container {
  margin-top: 24px;
  margin-bottom: 64px;
  font-family:
    'Inter',
    system-ui,
    -apple-system,
    BlinkMacSystemFont,
    'Segoe UI',
    Roboto,
    Oxygen,
    Ubuntu,
    Cantarell,
    'Open Sans',
    'Helvetica Neue',
    sans-serif;
}

.upper-margin {
  margin: 8rem auto 0;
  max-width: 900px;
  font-size: 17px;
  line-height: 1.75;
  color: #344054;
}

a {
  color: #6434d0;
  text-decoration: underline;
  text-underline-offset: 2px;
}

h1 {
  font-weight: 700;
  font-size: 34px;
  line-height: 1.2;
  margin-bottom: 20px;
  color: #101828;
}
h2 {
  font-weight: 700;
  font-size: 26px;
  line-height: 1.3;
  margin-top: 36px;
  margin-bottom: 14px;
  color: #101828;
}
h3 {
  font-weight: 600;
  font-size: 20px;
  line-height: 1.35;
  margin-top: 26px;
  margin-bottom: 10px;
  color: #101828;
}

p {
  margin: 0 0 1.15em;
}
ul {
  margin: 0 0 1.15em;
  padding-left: 1.5em;
}
li {
  margin: 0.4em 0;
}

@media (max-width: 992px) {
  .upper-margin {
    margin-top: 6rem;
  }
}
</style>
