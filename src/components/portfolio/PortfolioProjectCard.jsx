import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDownRight, ArrowUpRight, Check, ChevronDown } from "lucide-react";
import Badge from "../ui/Badge";

const PortfolioProjectCard = ({ project, index = 0 }) => {
  const [isExpanded, setIsExpanded] = useState(false);

  return (
    <motion.article
      initial={{ opacity: 0.9, y: 6 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-40px" }}
      transition={{ duration: 0.3, ease: "easeOut", delay: Math.min(index * 0.04, 0.12) }}
      className="group overflow-hidden rounded-3xl border border-neutral-200/80 bg-white shadow-[0_8px_36px_-12px_rgba(15,23,42,0.16)] transition-all duration-300 hover:-translate-y-1 hover:border-primary-200/70 hover:shadow-xl"
    >
      <div
        className={`grid items-stretch lg:grid-cols-2 ${
          index % 2 === 1 ? "lg:[&>div:first-child]:order-2" : ""
        }`}
      >
        <div className="relative flex items-center overflow-hidden bg-neutral-950">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1344}
            height={756}
            loading="lazy"
            decoding="async"
            className="aspect-video w-full object-contain transition-transform duration-700 ease-out group-hover:scale-[1.02]"
          />
        </div>

        <div className="flex flex-col p-6 sm:p-8 lg:p-10">
          <div className="mb-5 flex flex-wrap items-center gap-2">
            {project.categories.map((category) => (
              <Badge key={category} variant="primary">
                {category}
              </Badge>
            ))}
          </div>

          <h3 className="mb-4 text-2xl font-display font-bold text-neutral-900 sm:text-3xl">
            {project.title}
          </h3>
          <p className="mb-6 leading-relaxed text-neutral-600">
            {project.description}
          </p>

          <div className="mb-6">
            <h4 className="mb-3 text-sm font-semibold text-neutral-900">
              Key highlights
            </h4>
            <ul className="grid gap-2 sm:grid-cols-2">
              {project.highlights.map((highlight) => (
                <li
                  key={highlight}
                  className="flex items-start gap-2 text-sm leading-relaxed text-neutral-600"
                >
                  <Check
                    className="mt-0.5 h-4 w-4 shrink-0 text-emerald-600"
                    aria-hidden="true"
                  />
                  {highlight}
                </li>
              ))}
            </ul>
          </div>

          <div className="mb-6">
            <h4 className="mb-3 text-sm font-semibold text-neutral-900">
              Technology stack
            </h4>
            <div className="flex flex-wrap gap-2">
              {project.technologies.map((technology) => (
                <span
                  key={technology}
                  className="rounded-lg border border-neutral-200 bg-neutral-50 px-3 py-1.5 text-xs font-medium text-neutral-700"
                >
                  {technology}
                </span>
              ))}
            </div>
          </div>

          {project.detailSections?.length > 0 && (
            <div className="mb-5 border-t border-neutral-100 pt-4">
              <button
                type="button"
                onClick={() => setIsExpanded((expanded) => !expanded)}
                aria-expanded={isExpanded}
                className="flex w-full items-center justify-between gap-3 rounded text-left text-sm font-semibold text-primary-700 transition-colors hover:text-primary-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2"
              >
                {isExpanded ? "Hide Project Details" : "View Project Details"}
                <ChevronDown
                  className={`h-5 w-5 shrink-0 transition-transform duration-300 ${
                    isExpanded ? "rotate-180" : ""
                  }`}
                  aria-hidden="true"
                />
              </button>

              <AnimatePresence initial={false}>
                {isExpanded && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25, ease: "easeInOut" }}
                    className="overflow-hidden"
                  >
                    <div className="space-y-5 pt-5">
                      {project.detailSections.map((section) => (
                        <div
                          key={section.title}
                          className="rounded-2xl border border-neutral-100 bg-neutral-50/70 p-4"
                        >
                          <h4 className="mb-1 font-semibold text-neutral-900">
                            {section.title}
                          </h4>
                          <p className="mb-3 text-sm leading-relaxed text-neutral-600">
                            {section.description}
                          </p>
                          <ul className="space-y-2">
                            {section.highlights.map((highlight) => (
                              <li
                                key={highlight}
                                className="flex items-start gap-2 text-sm leading-relaxed text-neutral-600"
                              >
                                <ArrowDownRight
                                  className="mt-0.5 h-4 w-4 shrink-0 text-primary-600"
                                  aria-hidden="true"
                                />
                                {highlight}
                              </li>
                            ))}
                          </ul>
                        </div>
                      ))}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          )}

          {project.links.length > 0 && (
            <div className="mt-auto flex flex-wrap items-center gap-3 border-t border-neutral-100 pt-5">
              {project.links.map((link) =>
                link.primary ? (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary-600 px-5 py-3 text-sm font-semibold text-white shadow-md transition-all duration-200 hover:bg-primary-700 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                ) : (
                  <a
                    key={link.href}
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-sm font-semibold text-primary-700 transition-colors hover:bg-primary-50 hover:text-primary-800"
                  >
                    {link.label}
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                )
              )}
            </div>
          )}
        </div>
      </div>
    </motion.article>
  );
};

export default PortfolioProjectCard;
