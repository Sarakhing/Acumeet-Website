import Button from '@/components/ui/Button';
import Container from '@/components/ui/Container';
import { ROUTES } from '@/constants/routes';
import { usePageTitle } from '@/hooks/usePageMeta';

/** Any address that isn't a page. */
export default function NotFound() {
  usePageTitle('Page not found');
  return (
    <Container className="flex min-h-[60vh] flex-col items-center justify-center gap-4 py-24 text-center">
      <meta name="robots" content="noindex" />
      <h1 className="text-display-3 text-ink-900">We can’t find that page</h1>
      <p className="max-w-md text-body text-ink-600">
        The address may be wrong, or the page may have moved.
      </p>
      <div className="mt-2 flex flex-wrap justify-center gap-3">
        <Button to={ROUTES.home}>Go to homepage</Button>
        <Button to={ROUTES.helpCenter} intent="secondary">
          Visit the Help Center
        </Button>
      </div>
    </Container>
  );
}
