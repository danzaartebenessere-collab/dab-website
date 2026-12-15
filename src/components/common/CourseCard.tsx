import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { ArrowUpRight, Clock, Users, Dumbbell, Music2, Sparkles, CalendarHeart } from "lucide-react";
import type { ComponentType } from "react";
import type { Course } from "../../types";
import { cn } from "../../lib/utils";

type CourseCardProps = {
  course: Course;
  index?: number;
};

const categoryTone: Record<string, string> = {
  "Tonificazione & Benessere": "bg-dab-sage-light text-dab-brown",
  "Balli di coppia": "bg-dab-terracotta-light text-dab-brown",
  "Bambini & Teen": "bg-dab-cream-dark text-dab-brown",
  "Su richiesta": "bg-dab-cream text-dab-brown",
};

// Velatura colorata (in trasparenza) sopra le foto, per categoria
const categoryOverlay: Record<string, string> = {
  "Tonificazione & Benessere": "#7FA88F",
  "Balli di coppia": "#DE683C",
  "Bambini & Teen": "#E9B949",
  "Su richiesta": "#B98A6E",
};

const categoryVisual: Record<string, { gradient: string; icon: ComponentType<{ className?: string; strokeWidth?: number }> }> = {
  "Tonificazione & Benessere": { gradient: "from-dab-sage to-dab-brown", icon: Dumbbell },
  "Balli di coppia": { gradient: "from-dab-terracotta to-dab-brown", icon: Music2 },
  "Bambini & Teen": { gradient: "from-dab-terracotta-soft to-dab-sage", icon: Sparkles },
  "Su richiesta": { gradient: "from-dab-brown-soft to-dab-brown", icon: CalendarHeart },
};

export function CourseCard({ course, index = 0 }: CourseCardProps) {
  const visual = categoryVisual[course.category] ?? categoryVisual["Su richiesta"];
  const Icon = visual.icon;

  return (
    <motion.article
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.5, delay: (index % 4) * 0.08, ease: [0.22, 1, 0.36, 1] }}
      className="group flex flex-col overflow-hidden rounded-3xl border border-dab-border bg-dab-white transition-shadow duration-300 hover:shadow-dab"
    >
      {course.image ? (
        <div className="relative h-48 overflow-hidden bg-dab-cream-dark">
          <img
            src={course.image}
            alt={`Lezione di ${course.name} da DAB`}
            loading="lazy"
            decoding="async"
            className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 mix-blend-soft-light opacity-80"
            style={{ backgroundColor: categoryOverlay[course.category] ?? "#B98A6E" }}
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.16]"
            style={{
              background: `linear-gradient(180deg, transparent 35%, ${categoryOverlay[course.category] ?? "#B98A6E"} 100%)`,
            }}
          />
        </div>
      ) : (
      <div
        className={cn(
          "relative flex h-32 items-center justify-center overflow-hidden bg-gradient-to-br",
          visual.gradient
        )}
      >
        <svg
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 h-full w-full text-dab-white/10"
          preserveAspectRatio="none"
        >
          <defs>
            <pattern id={`diag-${course.id}`} width="26" height="26" patternUnits="userSpaceOnUse" patternTransform="rotate(35)">
              <line x1="0" y1="0" x2="0" y2="26" stroke="currentColor" strokeWidth="10" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill={`url(#diag-${course.id})`} />
        </svg>
        <Icon className="relative h-10 w-10 text-dab-white" strokeWidth={1.5} />
      </div>
      )}

      <div className="flex flex-1 flex-col gap-3 p-6">
        <span
          className={cn(
            "w-fit rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wide",
            categoryTone[course.category] ?? "bg-dab-cream text-dab-brown"
          )}
        >
          {course.category}
        </span>
        <h3 className="text-xl text-dab-brown">{course.name}</h3>
        <p className="flex-1 text-[0.95rem] leading-relaxed text-dab-text-muted">
          {course.shortDescription}
        </p>
        <div className="flex flex-wrap items-center gap-x-4 gap-y-1 pt-1 text-xs text-dab-text-muted">
          {course.duration && (
            <span className="inline-flex items-center gap-1.5">
              <Clock className="h-3.5 w-3.5" strokeWidth={1.75} />
              {course.duration}
            </span>
          )}
          {course.audience && (
            <span className="inline-flex items-center gap-1.5">
              <Users className="h-3.5 w-3.5" strokeWidth={1.75} />
              {course.audience}
            </span>
          )}
        </div>
        <Link
          to="/contatti"
          className="mt-2 inline-flex items-center gap-1.5 text-sm font-semibold text-dab-terracotta transition-colors group-hover:text-dab-brown"
        >
          Richiedi informazioni
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </div>
    </motion.article>
  );
}
