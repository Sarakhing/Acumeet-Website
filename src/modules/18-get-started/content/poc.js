import { EMAIL, gsBreadcrumb, heroForm, NAME, ORG, role, textarea } from './getStarted';

/**
 * 18.05 · Request a PoC (Figma 49:196527), the site's only PoC page. The steps and coverage
 * sections come from the former Enterprise PoC pages (11.16 and 11.17).
 */
export default {
  breadcrumb: gsBreadcrumb('Request a PoC'),
  sections: [
    heroForm(
      {
        eyebrow: 'Request a proof of concept',
        title: 'Evaluate Acumeet in your real business context',
        lead: 'A proof of concept gives your team a structured way to test Acumeet against agreed use cases and success criteria before a wider rollout.',
        value: { title: 'Define what success looks like before you start', body: null },
      },
      {
        fields: [
          NAME,
          EMAIL,
          ORG,
          role('e.g. Head of Operations'),
          textarea(
            'useCase',
            'What use case do you want to evaluate?',
            'e.g. Credit committee meetings',
          ),
          {
            name: 'scope',
            label: 'Which teams or meeting types are in scope?',
            placeholder: 'Teams, meeting types, number of users',
          },
          textarea(
            'requirements',
            'What requirements should we consider?',
            'Integration, security, governance, operational',
          ),
          textarea(
            'success',
            'What would a successful PoC prove for your organisation?',
            'Your success criteria',
          ),
        ],
        formId: 'poc',
        submit: 'Request a PoC',
        thanks:
          'Thanks. We have your PoC request. We will review your use case, scope and requirements before confirming next steps.',
      },
    ),
    {
      type: 'index',
      variant: 'steps',
      title: 'How the PoC runs',
      lead: 'Four steps from defining success to reviewing results.',
      items: [
        { title: 'Define the problem' },
        { title: 'Configure the environment' },
        { title: 'Test the workflow' },
        { title: 'Review the results' },
      ],
    },
    {
      type: 'index',
      title: 'What the PoC can cover',
      lead: 'Choose the capabilities to test against your real workflows.',
      tone: 'white',
      items: [
        { title: 'Meeting capture', icon: 'video-camera' },
        { title: 'Transcription and summaries', icon: 'file-text' },
        { title: 'Decisions and actions', icon: 'list-checks' },
        { title: 'Search', icon: 'magnifying-glass' },
        { title: 'Redaction', icon: 'eye-slash' },
        { title: 'Access controls', icon: 'lock-key' },
        { title: 'Selected integrations', icon: 'plugs-connected' },
        { title: 'Deployment needs', icon: 'cloud' },
      ],
    },
  ],
};
