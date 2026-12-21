/**
 * 19.01 · Privacy Policy document (Figma 67:73573), verbatim. Format (see LegalDocument):
 * "## " heading · "- " bullet · "! title :: body" callout · "| a | b" table row · other lines = paragraphs.
 * Bracketed text and drafting notes are from the Figma draft and must be resolved before publication.
 */
export default {
  title: 'Privacy Policy',
  meta: 'Effective date: 1 January 2026 | Last updated: 21 December 2026',
  body: `This Privacy Policy explains how Acumeet AI Technologies Limited (Acumeet, we, us or our) collects, uses, discloses, stores and protects personal data when you visit our website, create an account, use Acumeet AI, contact us or otherwise interact with our Services.

## 2.1 Who we are and our roles
Acumeet AI Technologies Limited is the provider of the Acumeet AI meeting intelligence platform. Our address is 1 Bosun Adekoya Street, Oniru, Lekki Phase 1, Lagos State, Nigeria. For account administration, billing, website enquiries, recruitment and our own business operations, Acumeet generally acts as a data controller or equivalent. When an organisation uses Acumeet to process meeting content and personal data on its behalf, that organisation generally acts as controller and Acumeet acts as processor. In those cases, the organisation’s privacy notice and instructions govern the processing, and our DPA applies.

## 2.2 Personal data we may process
- Account and identity data, such as name, business email, organisation, role, user identifier and authentication records.
- Meeting content, such as audio, video, transcripts, speaker labels, timestamps, chat, notes, files, summaries, decisions, questions and action items.
- Usage and technical data, such as log-in events, feature usage, IP address, browser/device information, diagnostics, error reports and application activity.
- Billing and transaction data, such as subscription plan, invoice details, transaction references, payment status and billing contact details. Payment card details may be handled by payment providers depending on the payment integration.
- Support and communications data, such as enquiries, correspondence, feedback, support tickets and training requests.
- Website and marketing data, such as cookie identifiers, form submissions, campaign source and preference records, subject to applicable consent requirements.

## 2.3 How we use personal data
- To provide meeting capture, transcription, summarisation, action-item extraction, search and productivity features.
- To create and administer accounts, workspaces, subscriptions, permissions and customer support.
- To authenticate users, protect accounts, detect misuse and investigate security incidents.
- To operate, maintain, troubleshoot and improve reliability, performance and security.
- To process payments, issue invoices and maintain financial and business records.
- To communicate service notices, respond to enquiries and send marketing communications where permitted.
- To comply with legal obligations and establish, exercise or defend legal claims.

## 2.4 Meeting content and AI processing
When a customer connects Acumeet to a meeting platform or uploads meeting content, the Services may process audio, video, chat and related metadata to generate transcripts, summaries, speaker-attributed records, decisions, action items and other insights. Meeting content may contain personal data about participants and other individuals. The customer organisation is responsible for determining the purpose and lawful basis for capturing and processing that content, giving required notices and obtaining consent where required.
AI outputs may be incomplete or inaccurate and should be reviewed by a human before being relied on. Acumeet must confirm its actual model and speech-processing providers, the categories of data sent to them, their retention and training settings, and the locations in which processing occurs before this policy is published. Do not represent that meeting data is never used for model training unless this is contractually and technically verified across all providers.

## 2.5 Legal bases
Where applicable law requires a lawful basis, Acumeet may rely on performance of a contract, compliance with a legal obligation, legitimate interests assessed against individual rights, consent, or another basis permitted by law. Where Acumeet acts as processor, the customer is responsible for selecting and documenting the lawful basis for the customer’s processing. Where consent is used, it may be withdrawn, subject to the lawfulness of processing before withdrawal.

## 2.6 Sharing and recipients
We may disclose personal data to hosting, storage, communications, security, analytics, payment, customer support and other service providers that support the Services, subject to appropriate contractual safeguards. We may also disclose information to professional advisers, regulators, courts, law enforcement or other persons where required by law or necessary to protect rights, safety and security. The current list of providers that may act as subprocessors is published at /legal/subprocessors. The list must be reconciled with production reality before publication.

## 2.7 International transfers
Acumeet is based in Nigeria and may use providers or infrastructure located in other countries. Personal data may therefore be accessed, stored or processed outside the country in which it was collected. Acumeet will implement a transfer mechanism and safeguards required by applicable law, which may include an adequacy decision, approved contractual instrument, standard contractual clauses, UK IDTA or Addendum, or another lawful derogation where applicable. The exact countries, transfer routes and safeguards must be documented in the DPA and internal transfer register.

## 2.8 Retention
We retain personal data for no longer than reasonably necessary for the purpose for which it was collected, to provide the Services, comply with legal obligations, resolve disputes and enforce agreements. Retention depends on the data category, customer configuration, contract, legal requirements and technical backup lifecycle. Customers may be able to configure retention for certain meeting data. Exact retention periods for recordings, transcripts, summaries, chat, account records, support data, security logs and backups must be published only after the retention schedule is approved.

## 2.9 Security
Acumeet uses technical and organisational measures designed to protect personal data against accidental or unlawful destruction, loss, alteration, unauthorised disclosure or access. The supplied SOC 2 draft describes encryption at rest using AES-256, TLS 1.2 or higher in transit, Azure network segmentation, role-based access controls, MFA for core infrastructure access, logging, monitoring, incident response and backup/recovery controls. These are draft-report descriptions and must be verified against current production controls before being presented as definitive public commitments.

## 2.10 Individual rights
Depending on applicable law, individuals may have rights to request access, correction, deletion, restriction, objection, portability, withdrawal of consent, or review of certain automated decisions, and to complain to a supervisory authority. If Acumeet processes information on behalf of an organisation, the individual should normally direct the request to that organisation. Acumeet will assist the customer as required by the DPA and applicable law.

## 2.11 Children and sensitive data
The Services are designed for business use and are not intended for use by children. Customers must not submit children’s data or special-category/sensitive personal data unless the processing is lawful, necessary, expressly permitted by the applicable Order Form and supported by appropriate safeguards. Acumeet must confirm minimum-age rules and product controls before publication.

## 2.12 Slack integration and data processing
When you connect your Slack workspace to Acumeet, we may collect, receive, process, and store certain information from your Slack account and the channels you authorise Acumeet to access.

### Information we collect
Depending on the permissions granted during Slack authorisation and how you use the integration, the information processed may include:
- Slack workspace name and identifier.
- Channel names and identifiers for channels connected to Acumeet.
- Messages and their associated content from channels that Acumeet is authorised to access, where applicable.
- Message timestamps, sender names or identifiers, and related metadata.
- Meeting transcripts, recordings, summaries, notes, and other content delivered to or shared through Slack using Acumeet.
- Information necessary to authenticate and maintain the Slack integration.
Acumeet only accesses information permitted by the permissions granted when you connect Slack and the integration features you choose to use.

### How we use Slack data
We process Slack data to provide and improve the functionality of Acumeet, including:
- Delivering meeting summaries, transcripts, recordings, and notifications to Slack channels selected by users.
- Enabling authorised users to access and share meeting intelligence within their team's collaboration workspace.
- Supporting integration functionality, synchronisation, and related service operations.
- Maintaining the security, reliability, and proper functioning of the integration.
We do not sell Slack data or use it for targeted advertising. Slack data is not used to train public or shared AI models.

### Data storage and security
Slack data received by Acumeet is processed and stored within our service infrastructure where necessary to provide the integration and associated features.
We apply appropriate technical and organisational security measures to protect information against unauthorised access, disclosure, alteration, or loss. These measures include access controls, encryption, and other safeguards consistent with our security practices.

### Data retention
Acumeet retains Slack-related information only for as long as necessary to provide the requested services, fulfil the purposes described in this Privacy Policy, and meet applicable legal, regulatory, contractual, or legitimate business requirements.
Where applicable, Slack-related content may be subject to the data retention settings configured by your organisation or the retention policies applicable to your Acumeet account.

### Disconnecting Slack and deleting data
You may disconnect your Slack workspace from Acumeet at any time through your account's integration settings or by revoking Acumeet's authorisation through Slack.
Disconnecting Slack prevents further access through that authorisation but does not automatically mean that information previously received and stored by Acumeet has been deleted.
To request access to, correction of, export of, or deletion of personal data obtained through the Slack integration, you may contact us at info@acumeet.ai. Please identify the relevant Slack workspace and the information involved so that we can locate and process your request.
We will review and respond to requests in accordance with applicable data protection laws and our data retention obligations. Where deletion is approved, the relevant information will be deleted or anonymised, subject to applicable legal and contractual retention requirements.

### Third-party services
Your use of Slack remains subject to Slack's own Terms of Service and Privacy Policy. Acumeet does not control Slack's independent processing of information within its platform. You can review Slack's privacy practices at https://slack.com/trust/privacy/privacy-policy.

## 2.13 Changes and contact
We may update this Privacy Policy to reflect changes in law, technology or our processing practices. We will update the effective date and provide notice where required. Privacy and general contact: info@acumeet.ai.`,
};
