import { useAsyncData } from "../hooks/useAsyncData";
import { getProductionProjects } from "../services/projectsService";
import PageHeader from "../components/layout/PageHeader";
import ProductionCard from "../components/cards/ProductionCard";
import { CardSkeleton, ErrorState } from "../components/ui/Loader";
import Reveal from "../components/ui/Reveal";

export default function ProductionPage() {
  const { data: production, isLoading, error } = useAsyncData(getProductionProjects, []);

  return (
    <>
      <PageHeader
        eyebrow="Industry Work"
        title="In production"
        sub="Speech and audio systems I've helped design, train, and ship — running against real traffic, real latency budgets, and real users, not just benchmark sets."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {isLoading && <CardSkeleton count={3} />}
          {error && <ErrorState message="Couldn't load production projects right now." />}

          {production && (
            <div className="preview-section__grid">
              {production.map((proj, i) => (
                <Reveal key={proj.id} delay={Math.min(i * 0.07, 0.3)}>
                  <ProductionCard project={proj} />
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
