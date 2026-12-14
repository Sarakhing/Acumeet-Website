import googleCalendar from '@/assets/logos/integrations/google-calendar.svg';
import outlook from '@/assets/logos/integrations/outlook.png';
import zoom from '@/assets/logos/integrations/zoom.png';
import teams from '@/assets/logos/integrations/microsoft-teams.png';
import meet from '@/assets/logos/integrations/google-meet.png';
import slack from '@/assets/logos/integrations/slack.png';
import asana from '@/assets/images/solutions/logo-asana.svg';
import jira from '@/assets/images/solutions/logo-jira.svg';
import toDo from '@/assets/logos/integrations/microsoft-to-do.svg';
import googleTasks from '@/assets/logos/integrations/google-tasks.svg';
import s3 from '@/assets/logos/integrations/amazon-s3.svg';
import googleCloud from '@/assets/logos/integrations/google-cloud.svg';
import azure from '@/assets/logos/integrations/microsoft-azure.svg';
import { ROUTES } from '@/constants/routes';

const guide = (slug, collection = 'integrations') => `${ROUTES.helpCenter}/${collection}/${slug}`;
const OUTLOOK = guide('connect-outlook-calendar-and-microsoft-teams');
const TASKS = guide('connect-microsoft-to-do-or-google-tasks');
const STORAGE = guide('store-recordings-in-your-own-cloud-byos', 'security-and-privacy');

export const CATEGORIES = ['All', 'Calendars', 'Meetings', 'Messaging', 'Tasks', 'Storage'];

/**
 * Tools Acumeet connects to today: only those with a Help Center setup guide. When a new one
 * ships, write its guide first, then add it here.
 * { name, category, body, logo, to (setup guide), note? }
 */
export const TOOLS = [
  {
    name: 'Google Calendar',
    category: 'Calendars',
    logo: googleCalendar,
    body: 'Acumeet finds the meeting links in your calendar and joins at the right time.',
    to: guide('connect-google-meet'),
  },
  {
    name: 'Outlook Calendar',
    category: 'Calendars',
    logo: outlook,
    body: 'Connect your Microsoft 365 calendar so Acumeet knows which meetings to join.',
    to: OUTLOOK,
  },
  {
    name: 'Microsoft Teams',
    category: 'Meetings',
    logo: teams,
    body: 'Record, transcribe and summarise the Teams meetings in your Outlook calendar.',
    to: OUTLOOK,
  },
  {
    name: 'Zoom',
    category: 'Meetings',
    logo: zoom,
    body: 'Let Acumeet join Zoom calls without waiting for someone to admit it.',
    to: guide('connect-zoom'),
  },
  {
    name: 'Google Meet',
    category: 'Meetings',
    logo: meet,
    body: 'Get transcripts, summaries and action items from your Google Meet calls.',
    to: guide('connect-google-meet'),
  },
  {
    name: 'Slack',
    category: 'Messaging',
    logo: slack,
    body: 'Share summaries and action items in the channels your team already uses.',
    to: guide('connect-slack'),
  },
  {
    name: 'Asana',
    category: 'Tasks',
    logo: asana,
    body: 'Send action items to an Asana project, with a link back to the transcript.',
    to: guide('connect-asana'),
  },
  {
    name: 'Jira',
    category: 'Tasks',
    logo: jira,
    body: 'Turn what was agreed in a meeting into Jira issues in the right project.',
    to: guide('connect-jira'),
  },
  {
    name: 'Microsoft To Do',
    category: 'Tasks',
    logo: toDo,
    body: 'Add your meeting action items to the Microsoft To Do list you choose.',
    to: TASKS,
  },
  {
    name: 'Google Tasks',
    category: 'Tasks',
    logo: googleTasks,
    body: 'Add your meeting action items to the Google Tasks list you choose.',
    to: TASKS,
  },
  {
    name: 'Amazon S3',
    category: 'Storage',
    logo: s3,
    body: 'Keep meeting recordings in your own Amazon S3 bucket.',
    note: 'Enterprise',
    to: STORAGE,
  },
  {
    name: 'Google Cloud Storage',
    category: 'Storage',
    logo: googleCloud,
    body: 'Keep meeting recordings in your own Google Cloud Storage bucket.',
    note: 'Enterprise',
    to: STORAGE,
  },
  {
    name: 'Azure Blob Storage',
    category: 'Storage',
    logo: azure,
    body: 'Keep meeting recordings in your own Azure storage.',
    note: 'Enterprise',
    to: STORAGE,
  },
];
