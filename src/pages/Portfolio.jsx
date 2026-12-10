import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Layers3,
  Sparkles,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import PortfolioProjectCard from "../components/portfolio/PortfolioProjectCard";
import { ownProducts, productionProjects } from "../data/portfolioProjects";
import { usePageMeta } from "../hooks/usePageMeta";
import { PAGE_META } from "../seo/pageMeta";
import { useJsonLd } from "../hooks/useJsonLd";
import { buildBreadcrumbSchema, buildWebPageSchema } from "../seo/schemas";

const Portfolio = () => {
  const navigate = useNavigate();

  usePageMeta(PAGE_META.portfolio);
  useJsonLd([
    buildWebPageSchema({
      name: PAGE_META.portfolio.title,
      description: PAGE_META.portfolio.description,
      url: PAGE_META.portfolio.canonical,
    }),
    buildBreadcrumbSchema([
      { name: "Home", href: "/" },
      { name: "Services", href: "/services" },
      { name: "Portfolio", href: "/portfolio" },
    ]),
  ]);

  return (
    <div className="min-h-screen pt-20">
      <section className="relative overflow-hidden border-b border-neutral-100 bg-gradient-to-br from-neutral-50 via-white to-primary-50/50 py-16 sm:py-20 lg:py-24">
        <div
          className="pointer-events-none absolute -right-32 -top-32 h-96 w-96 rounded-full bg-primary-100/60 blur-3xl"
          aria-hidden="true"
        />
        <div
          className="pointer-events-none absolute -bottom-40 -left-32 h-96 w-96 rounded-full bg-navy-100/50 blur-3xl"
          aria-hidden="true"
        />
        <div className="container-custom relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="max-w-4xl"
          >
            <Badge variant="primary" size="lg" className="mb-5 gap-2">
              <Briefcase className="h-4 w-4" aria-hidden="true" />
              Selected Work
            </Badge>
            <h1 className="mb-5 max-w-3xl text-3xl font-display font-bold leading-tight tracking-tight text-neutral-900 sm:text-4xl md:text-5xl lg:text-6xl">
              Solutions made{" "}
              <span className="bg-gradient-to-r from-navy-600 via-primary-600 to-emerald-600 bg-clip-text text-transparent">
                real
              </span>
            </h1>
            <p className="max-w-3xl text-base leading-relaxed text-neutral-600 sm:text-lg md:text-xl">
              Explore production-ready software and the digital products we
              create at Axiolink Systems.
            </p>
          </motion.div>
        </div>
      </section>

      <section
        className="section-padding bg-white"
        aria-labelledby="production-heading"
      >
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0.9, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Badge variant="secondary" className="mb-4 gap-2">
              <Layers3 className="h-4 w-4" aria-hidden="true" />
              Shipped solutions
            </Badge>
            <h2
              id="production-heading"
              className="mb-4 text-3xl font-display font-bold text-neutral-900 sm:text-4xl"
            >
              Apps &amp; Software in Production
            </h2>
            <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
              Explore the applications and software solutions we&apos;ve
              developed, deployed, and brought to life.
            </p>
          </motion.div>

          <div className="space-y-8 lg:space-y-10">
            {productionProjects.map((project, index) => (
              <PortfolioProjectCard
                key={project.id}
                project={project}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      <section
        className="section-padding bg-gradient-to-b from-neutral-50 to-white"
        aria-labelledby="own-products-heading"
      >
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0.9, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto mb-12 max-w-3xl text-center md:mb-16"
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <Badge variant="primary" className="mb-4 gap-2">
              <Sparkles className="h-4 w-4" aria-hidden="true" />
              Made by us
            </Badge>
            <h2
              id="own-products-heading"
              className="mb-4 text-3xl font-display font-bold text-neutral-900 sm:text-4xl"
            >
              Our Own Products
            </h2>
            <p className="text-base leading-relaxed text-neutral-600 sm:text-lg">
              Beyond client solutions, we continuously build and experiment
              with our own digital products, exploring new technologies and
              creating solutions that address real-world problems.
            </p>
          </motion.div>

          {ownProducts.length > 0 ? (
            <div className="space-y-8 lg:space-y-10">
              {ownProducts.map((product, index) => (
                <PortfolioProjectCard
                  key={product.id}
                  project={product}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0.9, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="relative mx-auto max-w-5xl overflow-hidden rounded-3xl border border-primary-100 bg-white p-8 shadow-[0_8px_36px_-12px_rgba(15,23,42,0.12)] sm:p-12 lg:p-16"
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <div
                className="pointer-events-none absolute -right-16 -top-24 h-72 w-72 rounded-full bg-primary-100/70 blur-3xl"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute -bottom-28 -left-16 h-72 w-72 rounded-full bg-navy-100/60 blur-3xl"
                aria-hidden="true"
              />
              <div className="relative z-10 mx-auto max-w-2xl text-center">
                <div className="relative mx-auto mb-7 flex h-20 w-20 items-center justify-center rounded-3xl border border-primary-100 bg-gradient-to-br from-primary-50 to-white text-primary-600 shadow-sm">
                  <Layers3 className="h-9 w-9" aria-hidden="true" />
                  <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-full bg-primary-600 text-white shadow-md">
                    <Sparkles className="h-4 w-4" aria-hidden="true" />
                  </span>
                </div>
                <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-primary-700">
                  In the works
                </p>
                <h3 className="mb-4 text-2xl font-display font-bold text-neutral-900 sm:text-3xl">
                  Something Exciting Is in the Works
                </h3>
                <p className="mx-auto max-w-xl leading-relaxed text-neutral-600 sm:text-lg">
                  We&apos;re building our next generation of digital products.
                  Stay tuned as we bring new ideas to life.
                </p>
                <div className="mx-auto mt-8 flex max-w-xs items-center justify-center gap-2">
                  <span className="h-1 w-full rounded-full bg-gradient-to-r from-primary-200 via-primary-500 to-emerald-400" />
                  <Sparkles
                    className="h-4 w-4 shrink-0 text-primary-500"
                    aria-hidden="true"
                  />
                  <span className="h-1 w-full rounded-full bg-gradient-to-r from-emerald-400 via-primary-500 to-primary-200" />
                </div>
              </div>
            </motion.div>
          )}
        </div>
      </section>

      <section className="section-padding bg-gradient-to-br from-primary-600 via-primary-700 to-navy-600">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0.9, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto max-w-4xl text-center"
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <h2 className="mb-6 text-3xl font-display font-bold text-white sm:text-4xl md:text-5xl">
              Have a project in mind?
            </h2>
            <p className="mb-8 text-lg leading-relaxed text-white/90 sm:text-xl">
              Tell us what you want to build, and let&apos;s explore how we can
              help bring it to life.
            </p>
            <Button
              variant="secondary"
              size="lg"
              onClick={() => navigate("/contact")}
              className="bg-white text-primary-600 hover:bg-neutral-100"
            >
              Talk to our team
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
};

export default Portfolio;
