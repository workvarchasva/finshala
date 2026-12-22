import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function CourseCard({ course, index = 0 }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.6, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
      data-testid={`course-card-${course.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-forest/10 bg-white text-ink transition-all duration-300 hover:-translate-y-1.5 hover:border-mint/50 hover:shadow-[0_18px_45px_rgba(0,0,0,0.2)]"
    >
      <div className="relative h-48 overflow-hidden bg-cream">
        <img
          src={course.image}
          alt={course.imageAlt}
          loading="lazy"
          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
        />
        <div
          className="absolute inset-0 bg-gradient-to-t from-forest/85 via-forest/15 to-transparent"
          aria-hidden="true"
        />
        <span className="absolute left-4 top-4 max-w-[75%] truncate whitespace-nowrap rounded-full border border-white/25 bg-forest/75 px-3 py-1.5 text-[10px] font-extrabold uppercase tracking-wide text-white backdrop-blur-sm">
          {course.category}
        </span>
        <span className="absolute bottom-4 left-4 right-4 text-sm font-bold text-white">
          {course.duration || course.level}
        </span>
      </div>
      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-xl font-extrabold tracking-tight text-ink">{course.title}</h3>
        <p className="mt-1 text-sm font-bold text-mint-dark">{course.subtitle}</p>
        <p className="mt-3 flex-1 text-sm leading-relaxed text-sage">{course.desc}</p>
        <div className="mt-6 border-t border-forest/10 pt-4">
          <Link
            to={`/courses/${course.id}`}
            data-testid={`course-view-btn-${course.id}`}
            className="inline-flex items-center gap-2 text-sm font-extrabold text-forest transition-colors hover:text-mint-dark"
          >
            Explore program
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-1" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
