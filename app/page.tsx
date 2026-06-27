import { FadeIn } from '@/components/animations';
import {
  MainLayout,
  PageWrapper,
} from '@/components/layout';
import {
  Badge,
  Button,
  Card,
} from '@/components/ui';

export default function HomePage() {
  return (
    <MainLayout>
      <PageWrapper>
        <section className="flex min-h-screen items-center justify-center">
          <FadeIn>
            <Card className="space-y-6 p-10 text-center">
              <Badge>Digital Intelligence Atelier</Badge>

              <h1 className="text-gradient text-6xl font-bold">
                Samuel Kakou
              </h1>

              <p className="text-text-secondary">
                Full Stack Developer · AI · Machine Learning · Data
              </p>

              <Button>
                Enter the Atelier
              </Button>
            </Card>
          </FadeIn>
        </section>
      </PageWrapper>
    </MainLayout>
  );
}