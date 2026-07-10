import { useMemo, useState } from "react";
import { useAsyncData } from "../hooks/useAsyncData";
import { getPublications } from "../services/publicationsService";
import PageHeader from "../components/layout/PageHeader";
import PublicationCard from "../components/cards/PublicationCard";
import FilterBar from "../components/ui/FilterBar";
import { CardSkeleton, ErrorState } from "../components/ui/Loader";
import Reveal from "../components/ui/Reveal";

export default function PublicationsPage() {
  const { data: publications, isLoading, error } = useAsyncData(getPublications, []);
  const [filter, setFilter] = useState("All");

  const statuses = useMemo(() => {
    if (!publications) return ["All"];
    return ["All", ...new Set(publications.map((p) => p.status))];
  }, [publications]);

  const filtered = useMemo(() => {
    if (!publications) return [];
    if (filter === "All") return publications;
    return publications.filter((p) => p.status === filter);
  }, [publications, filter]);

  return (
    <>
      <PageHeader
        eyebrow="Research Output"
        title="Publications"
        sub="Conference papers, workshop papers, preprints, and theses — spanning speech recognition, speaker representation, and efficient on-device models."
      />

      <section className="section" style={{ paddingTop: 0 }}>
        <div className="container">
          {isLoading && <CardSkeleton count={4} />}
          {error && <ErrorState message="Couldn't load publications right now." />}

          {publications && (
            <>
              <FilterBar options={statuses} active={filter} onChange={setFilter} />
              <div className="preview-section__grid">
                {filtered.map((pub, i) => (
                  <Reveal key={pub.id} delay={Math.min(i * 0.05, 0.3)}>
                    <PublicationCard publication={pub} />
                  </Reveal>
                ))}
              </div>
              {filtered.length === 0 && (
                <p style={{ color: "var(--paper-dimmer)" }}>No publications match this filter.</p>
              )}
            </>
          )}
        </div>
      </section>
    </>
  );
}
