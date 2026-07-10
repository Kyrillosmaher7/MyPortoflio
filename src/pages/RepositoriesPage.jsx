import { useMemo, useState } from "react";
import { useAsyncData } from "../hooks/useAsyncData";
import { getRepositories } from "../services/projectsService";
import PageHeader from "../components/layout/PageHeader";
import RepoCard from "../components/cards/RepoCard";
import FilterBar from "../components/ui/FilterBar";
import { CardSkeleton, ErrorState } from "../components/ui/Loader";
import Reveal from "../components/ui/Reveal";

export default function RepositoriesPage() {
  const { data: repos, isLoading, error } = useAsyncData(getRepositories, []);
  const [filter, setFilter] = useState("All");

  const languages = useMemo(() => {
    if (!repos) return ["All"];
    return ["All", ...new Set(repos.map((r) => r.language))];
  }, [repos]);

  const filtered = useMemo(() => {
    if (!repos) return [];
    if (filter === "All") return repos;
    return repos.filter((r) => r.language === filter);
  }, [repos, filter]);

  return (
    <>
      <PageHeader
        eyebrow="Open Source"
        title="Repositories"
        sub="Training pipelines, benchmarks, and tooling I maintain in the open — mostly speech and audio ML, with a few visualization and embedded tools."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {isLoading && <CardSkeleton count={6} />}
          {error && <ErrorState message="Couldn't load repositories right now." />}

          {repos && (
            <>
              <FilterBar options={languages} active={filter} onChange={setFilter} />
              <div className="preview-section__grid">
                {filtered.map((repo, i) => (
                  <Reveal key={repo.id} delay={Math.min(i * 0.05, 0.3)}>
                    <RepoCard repo={repo} />
                  </Reveal>
                ))}
              </div>
            </>
          )}
        </div>
      </section>
    </>
  );
}
