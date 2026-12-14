import BlockPage from '@/components/blocks/BlockPage';
import StepCards from '@/components/blocks/StepCards';
import SupportWays from '@/modules/15-support/components/SupportWays';
import IntegrationIndex from '../components/IntegrationIndex';
import ToolDirectory from '../components/ToolDirectory';

/** Integrations-only section types on top of BlockPage's shared ones. */
const SECTIONS = {
  index: IntegrationIndex,
  tools: ToolDirectory,
  steps: StepCards,
  ways: SupportWays,
};

/**
 * Integrations pages: the integrations home, and topic pages 09.02–09.10 (Figma 48:383882).
 * Each is a BlockPage: hero (+ carousel) → `sections` → optional FAQ → optional related row → CTA.
 * Builders live in content/integrations.js.
 */
export default function IntegrationsPage(props) {
  return <BlockPage {...props} sections={SECTIONS} />;
}
