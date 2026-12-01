import type { PropsWithChildren } from 'react'
import { Link } from 'react-router-dom'

function LegalPage({ title, children }: PropsWithChildren<{ title: string }>) {
  return (
    <article className="mx-auto max-w-3xl space-y-6 px-4 py-16 leading-relaxed sm:px-6">
      <h1 className="text-4xl font-bold text-slate-900 dark:text-white">{title}</h1>
      <p className="text-sm">Last updated: November 30, 2026</p>
      {children}
    </article>
  )
}
function Section({ title, children }: PropsWithChildren<{ title: string }>) {
  return <section className="space-y-3"><h2 className="text-2xl font-semibold text-slate-900 dark:text-white">{title}</h2>{children}</section>
}
function ContactEmail() {
  return <a className="underline underline-offset-4" href="mailto:sales@vektas.com">sales@vektas.com</a>
}
export function PrivacyPage() {
  return <LegalPage title="Privacy Policy">
    <p>This policy describes how Vektas handles information from visitors to vektas.com. Separate written agreements govern information processed for client projects.</p>
    <Section title="Information we collect">
      <p>Contact inquiries may include your name, organization, email address, phone number, business problem and message. Newsletter requests include your email address and consent. Please do not submit passwords, sensitive personal information or confidential client records through public forms.</p>
      <p>Our hosting and security providers may process IP addresses, request information and device or browser information. When visitor analytics is enabled, our database records page paths, timestamps, response status, referring domain, browser user agent, approximate city, region and country, network organization and network identifier, and an estimated traffic classification. The custom analytics database does not store raw IP addresses, query strings, cookies, request bodies or complete referrer URLs. IP addresses are used for rate limiting and may also be processed by hosting and security systems.</p>
    </Section>
    <Section title="How information is used">
      <p>We use information to respond to inquiries, evaluate potential engagements, administer newsletter requests, maintain security, prevent abuse, understand site traffic and improve the website. Newsletter signup requests are recorded pending confirmation; contact us to withdraw a request or unsubscribe.</p>
    </Section>
    <Section title="Service providers and disclosures">
      <p>Cloudflare provides hosting, database storage, security, logging and Turnstile form verification. Email and scheduling providers may process information when you communicate with us or choose to schedule a meeting. External websites and providers have their own privacy practices. Information may also be disclosed when legally required or necessary to protect rights, security or safety.</p>
      <p>The website's custom analytics implementation is intended for first-party traffic analysis, not advertising profiles or cross-site tracking. Third-party security services may independently process browser or device information. See <a className="underline" href="https://www.cloudflare.com/privacypolicy/">Cloudflare's privacy policy</a>.</p>
    </Section>
    <Section title="Cookies, local storage and browser signals">
      <p>We use browser storage for preferences such as your theme and dismissal of the privacy notice. Cloudflare security services may use cookies or similar technologies. The website does not currently implement a separate response to legacy Do Not Track signals. Global Privacy Control signals are recognized by the custom visitor logging code to suppress that optional logging; this does not disable essential security or hosting logs.</p>
    </Section>
    <Section title="Retention and security">
      <p>Custom visitor logs are targeted for deletion after 30 days through scheduled cleanup; backlogs may extend this period. Inquiries and newsletter records are retained as reasonably needed for communication, business administration, legal obligations and suppression of unwanted messages. Hosting provider logs and backups may follow different retention schedules. We use technical and organizational safeguards, but no system can guarantee absolute security.</p>
    </Section>
    <Section title="Your privacy choices">
      <p>To request access, correction, deletion, withdrawal of newsletter consent, or to exercise other applicable privacy rights, email <ContactEmail />. We may need to verify your identity before acting. You may also use this address to appeal a denied request where applicable. Applicable rights vary by jurisdiction.</p>
    </Section>
    <Section title="Children and policy changes">
      <p>This business website is not directed to children under 13. If you believe a child has submitted personal information, please contact us. Changes to this policy will be posted here with a revised update date; additional notice will be provided when required by law.</p>
    </Section>
    <Section title="Contact"><p>For privacy questions, email <ContactEmail /> or visit our <Link className="underline" to="/contact">contact page</Link>.</p></Section>
  </LegalPage>
}
export function TermsPage() {
  return <LegalPage title="Terms and Conditions">
    <p>These terms apply to use of the Vektas public website. By using the website, you agree to these terms to the extent permitted by applicable law.</p>
    <Section title="Website use"><p>Use this website lawfully. Do not interfere with its operation, bypass security, submit malicious content, impersonate others or attempt unauthorized access. You may view and share links to publicly available information for lawful purposes.</p></Section>
    <Section title="Intellectual property"><p>Website content and branding are owned by Vektas or their respective rights holders. Except where expressly permitted or allowed by law, no license is granted to reproduce, redistribute or commercially exploit protected content.</p></Section>
    <Section title="Consulting and services"><p>Website information, estimates, demonstrations and inquiries do not create a client relationship or binding project commitment. Scope, pricing, delivery, ownership, confidentiality and other project obligations are governed by separately agreed written contracts. Do not send confidential project material until appropriate arrangements are in place.</p></Section>
    <Section title="Information and AI demonstrations"><p>Website content is provided for general informational purposes. Examples and AI-generated results may be incomplete, inaccurate or unsuitable for a particular use. Independently verify important information before relying on it. Demonstrations are not promises of specific outcomes.</p></Section>
    <Section title="Third-party services"><p>Links and integrations may lead to services operated by others. Their terms and privacy policies apply to their services. Vektas does not control their availability or content.</p></Section>
    <Section title="Availability and liability"><p>To the extent permitted by applicable law, the public website is provided as available without warranties of uninterrupted operation, accuracy or fitness for a particular purpose. Vektas is not responsible for indirect or consequential losses arising from use of the public website to the extent such limitations are lawful. Nothing in these terms limits rights or remedies that cannot lawfully be excluded.</p></Section>
    <Section title="Applicable law and changes"><p>Applicable law governs these terms and any dispute will be handled by a court or other forum with lawful jurisdiction. We may update these terms by posting a revised version here. Changes do not override separately signed agreements or non-waivable legal rights.</p></Section>
    <Section title="Contact and privacy"><p>Questions may be sent to <ContactEmail />. See our <Link className="underline" to="/privacy">Privacy Policy</Link> for information about personal data.</p></Section>
  </LegalPage>
}
export function AccessibilityPage() {
  return <LegalPage title="Accessibility Statement">
    <p>Vektas aims to make its public website usable by people with disabilities. Our technical accessibility target is WCAG 2.2 Level AA. This is a goal, not a certification or a claim of complete conformance.</p>
    <Section title="Accessibility features"><p>We aim to provide meaningful headings, keyboard navigation, visible focus indicators, labeled forms and readable content. We are working to identify and address barriers, including those in third-party verification tools and demonstration pages.</p></Section>
    <Section title="Feedback and alternative access"><p>If you encounter a barrier, cannot complete a form or need information in another format, email <ContactEmail />. Please describe the page, the difficulty you encountered and your preferred contact method. You do not need to disclose a disability or medical information. We will work with you to identify a practical alternative.</p></Section>
    <Section title="Ongoing improvements"><p>Accessibility is an ongoing effort. We welcome feedback and aim to review accessibility as the website changes. Independent conformance testing has not yet been completed.</p></Section>
  </LegalPage>
}
