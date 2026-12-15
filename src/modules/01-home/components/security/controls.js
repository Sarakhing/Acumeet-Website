import { ROUTES } from '@/constants/routes';

/**
 * The five data controls in the home "Your data. Your rules." section, in dial order. `setting`
 * is how the control reads on one meeting's settings, shown at the centre of the dial.
 */
export const CONTROLS = [
  {
    title: 'Access control',
    detail:
      'Choose who can open each meeting, its recording and its notes, by person, team or role.',
    setting: { label: 'Who can open this meeting', value: 'Risk committee, 4 people' },
    to: ROUTES.securityPage.identityAccess,
  },
  {
    title: 'Retention',
    detail:
      'Set how long recordings, transcripts and notes are kept, and have them deleted automatically after that.',
    setting: { label: 'Keep recording, transcript and notes for', value: '90 days, then delete' },
    to: ROUTES.securityPage.dataLifecycle,
  },
  {
    title: 'Model training',
    detail: 'Your meeting data is never used to train public AI models.',
    setting: { label: 'Use to train public AI models', value: 'Off, cannot be turned on' },
    to: ROUTES.securityPage.aiSecurity,
  },
  {
    title: 'SSO and audit logs',
    detail:
      'Sign in through your identity provider on Enterprise plans, with a history of who viewed, shared or changed what.',
    setting: { label: 'Sign-in and activity', value: 'Entra ID single sign-on' },
    to: ROUTES.securityPage.auditMonitoring,
  },
  {
    title: 'Storage and keys',
    detail:
      'On Enterprise plans, keep meeting data in your own storage, encrypted with keys you control.',
    setting: { label: 'Stored in', value: 'Your Azure storage, your key' },
    to: ROUTES.securityPage.dataSecurity,
  },
];
