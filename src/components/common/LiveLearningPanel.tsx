import { Check, Radio } from "lucide-react";
import Link from "next/link";
import home from "@/content/home.json";
import trainersContent from "@/content/trainers.json";
import type { TrainerContent } from "@/types/content";

const trainers = trainersContent as TrainerContent[];

export function LiveLearningPanel({ compact = false }: { compact?: boolean }) {
  const trainer = trainers[0];

  return (
    <section className={`live-learning ${compact ? "live-learning-compact" : ""}`}>
      <div className="container live-learning-layout">
        <div className="live-learning-copy">
          <span className="eyebrow eyebrow-light">{home.liveLearning.eyebrow}</span>
          <h2>{home.liveLearning.title}</h2>
          <p className="live-learning-description">{home.liveLearning.description}</p>
          <ul className="live-learning-points">
            {home.liveLearning.points.map((point) => (
              <li key={point}><Check size={18} /><span>{point}</span></li>
            ))}
          </ul>
        </div>
        <aside className="live-learning-card">
          <span className="live-learning-badge"><Radio size={16} /> Live class experience</span>
          <div className="strategy-count">
            <strong>{String(home.liveLearning.strategyCount).padStart(2, "0")}</strong>
            <span>{home.liveLearning.strategyLabel}</span>
          </div>
          <p className="strategy-caption">Discussed through market studies and live setup walkthroughs.</p>
          {trainer && (
            <Link className="trainer-profile" href="/about#trainer" aria-label={`View ${trainer.name}'s trainer profile on About Us`}>
              <span className="trainer-avatar" aria-hidden="true">RW</span>
              <div>
                <strong>{trainer.name}</strong>
                {trainer.designation && <span>{trainer.designation}</span>}
                {trainer.experience && <small>{trainer.experience} of experience</small>}
              </div>
            </Link>
          )}
        </aside>
      </div>
    </section>
  );
}
