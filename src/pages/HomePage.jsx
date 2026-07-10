import { useAsyncData } from "../hooks/useAsyncData";
import { getPublications } from "../services/publicationsService";
import { getProductionProjects, getRepositories } from "../services/projectsService";

import Hero from "../components/sections/Hero";
import PreviewSection from "../components/sections/PreviewSection";
import SkillsSection from "../components/sections/SkillsSection";
import ContactCta from "../components/sections/ContactCta";
import SectionDivider from "../components/sections/SectionDivider";

import PublicationCard from "../components/cards/PublicationCard";
import ProductionCard from "../components/cards/ProductionCard";
import RepoCard from "../components/cards/RepoCard";

import { CardSkeleton, ErrorState } from "../components/ui/Loader";
import Reveal from "../components/ui/Reveal";

export default function HomePage() {
  const { data: publications, isLoading: pubsLoading, error: pubsError } = useAsyncData(getPublications, []);
  const { data: production, isLoading: prodLoading, error: prodError } = useAsyncData(getProductionProjects, []);
  const { data: repos, isLoading: reposLoading, error: reposError } = useAsyncData(getRepositories, []);

  return (
    <>
      <Hero />
      <SectionDivider />

      <PreviewSection
        eyebrow="Research"
        title="Selected publications"
        sub="Peer-reviewed and in-progress work on speech recognition, speaker representation, and low-resource audio."
        viewAllHref="/publications"
        viewAllLabel="All publications"
      >
        {pubsLoading && <CardSkeleton count={3} />}
        {pubsError && <ErrorState message="Couldn't load publications." />}
        {publications?.slice(0, 3).map((pub, i) => (
          <Reveal key={pub.id} delay={i * 0.08}>
            <PublicationCard publication={pub} />
          </Reveal>
        ))}
      </PreviewSection>

      <PreviewSection
        eyebrow="Industry"
        title="In production"
        sub="Research that shipped — systems running against real traffic, real latency budgets, and real users."
        viewAllHref="/production"
        viewAllLabel="All production work"
      >
        {prodLoading && <CardSkeleton count={3} />}
        {prodError && <ErrorState message="Couldn't load production projects." />}
        {production?.slice(0, 3).map((proj, i) => (
          <Reveal key={proj.id} delay={i * 0.08}>
            <ProductionCard project={proj} />
          </Reveal>
        ))}
      </PreviewSection>

      <PreviewSection
        eyebrow="Open Source"
        title="Repositories"
        sub="Code I maintain in the open — training pipelines, benchmarks, and tooling for speech ML."
        viewAllHref="/repositories"
        viewAllLabel="All repositories"
      >
        {reposLoading && <CardSkeleton count={3} />}
        {reposError && <ErrorState message="Couldn't load repositories." />}
        {repos?.slice(0, 3).map((repo, i) => (
          <Reveal key={repo.id} delay={i * 0.08}>
            <RepoCard repo={repo} />
          </Reveal>
        ))}
      </PreviewSection>

      <SkillsSection />
      <ContactCta />
    </>
  );
}
