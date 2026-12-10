import { useState, useMemo, useRef } from "react";
import { motion, useInView, useReducedMotion } from "framer-motion";
import { Search, Filter, ArrowRight, Wrench } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import Input from "../components/ui/Input";
import ServiceCard from "../components/ServiceCard";
import {
  getServicesByPopularity,
  serviceCategories,
  toProductCard,
} from "../data/services";
import { usePageMeta } from "../hooks/usePageMeta";
import { PAGE_META } from "../seo/pageMeta";
import { useJsonLd } from "../hooks/useJsonLd";
import { buildBreadcrumbSchema, buildWebPageSchema } from "../seo/schemas";

const Services = () => {
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { amount: 0.1 });
  usePageMeta(PAGE_META.services);
  useJsonLd([
    buildWebPageSchema({
      name: PAGE_META.services.title,
      description: PAGE_META.services.description,
      url: PAGE_META.services.canonical,
    }),
    buildBreadcrumbSchema([
      { name: "Home", href: "/" },
      { name: "Services", href: "/services" },
    ]),
  ]);

  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  const filteredServices = useMemo(() => {
    return getServicesByPopularity().filter((service) => {
      const matchesSearch =
        service.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
        service.description.toLowerCase().includes(searchTerm.toLowerCase());
      const matchesCategory =
        selectedCategory === "all" || service.category === selectedCategory;
      return matchesSearch && matchesCategory;
    });
  }, [searchTerm, selectedCategory]);

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative overflow-hidden bg-gradient-to-br from-neutral-50 via-white to-primary-50/40 py-16 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-80"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 78% 24%, rgba(96,165,250,0.58), transparent 38%), radial-gradient(ellipse at 58% 100%, rgba(99,102,241,0.28), transparent 42%), linear-gradient(rgba(59,130,246,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(59,130,246,0.055) 1px, transparent 1px)",
            backgroundSize: "auto, auto, 44px 44px, 44px 44px",
          }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 h-[28rem] w-[28rem] rounded-full bg-primary-300/35 blur-3xl"
          animate={
            prefersReducedMotion || !isHeroInView
              ? { opacity: 1 }
              : { x: [0, -24, 0], y: [0, 18, 0], scale: [1, 1.1, 1] }
          }
          transition={
            prefersReducedMotion || !isHeroInView
              ? { duration: 0 }
              : { duration: 15, repeat: Infinity, ease: "easeInOut" }
          }
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 right-[22%] h-72 w-72 rounded-full bg-navy-200/30 blur-3xl"
          animate={
            prefersReducedMotion || !isHeroInView
              ? { opacity: 1 }
              : { x: [0, 18, 0], y: [0, -24, 0] }
          }
          transition={
            prefersReducedMotion || !isHeroInView
              ? { duration: 0 }
              : { duration: 19, repeat: Infinity, ease: "easeInOut" }
          }
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[13%] top-1/2 hidden h-56 w-56 -translate-y-1/2 rounded-full border border-primary-300/30 lg:block"
        >
          <div className="absolute inset-6 rounded-full border border-primary-300/25" />
          <div className="absolute -right-2 top-1/3 h-3 w-3 rounded-full bg-primary-400/70 shadow-[0_0_22px_rgba(59,130,246,0.6)]" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-4xl">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-5"
            >
              <Badge variant="primary" size="lg" className="gap-1.5">
                <Wrench className="w-4 h-4" />
                Our Services
              </Badge>
            </motion.div>
            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="mb-5 max-w-4xl text-3xl font-display font-bold leading-tight tracking-tight text-neutral-900 sm:text-4xl md:text-5xl lg:text-6xl"
            >
              Professional{" "}
              <span className="bg-gradient-to-r from-navy-600 via-primary-600 to-emerald-600 bg-clip-text text-transparent">
                Technology Services
              </span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="max-w-3xl text-base leading-relaxed text-neutral-600 sm:text-lg md:text-xl"
            >
              From web and mobile to AI and gaming — sorted by what teams request
              most, so you find the right fit faster.
            </motion.p>
          </div>
        </div>
      </section>

      {/* Search & Filter — sticky on scroll */}
      <section className="sticky top-16 md:top-20 z-30 py-4 bg-white/95 border-b border-neutral-100 shadow-sm">
        <div className="container-custom">
          <div className="flex flex-col lg:flex-row gap-3 lg:gap-4 items-stretch lg:items-center">
            <div className="relative w-full min-w-0 flex-1 lg:max-w-xl">
              <Search
                aria-hidden="true"
                className="absolute left-4 top-1/2 -translate-y-1/2 text-neutral-400 w-5 h-5 pointer-events-none"
              />
              <Input
                aria-label="Search services"
                placeholder="Search services..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="h-11 px-4 py-0 pl-11 leading-5 bg-neutral-50 border-neutral-200 focus:border-primary-500 rounded-xl"
              />
            </div>
            <div className="flex flex-wrap gap-2">
              {serviceCategories.map((category) => (
                <button
                  key={category.id}
                  onClick={() => setSelectedCategory(category.id)}
                  aria-pressed={selectedCategory === category.id}
                  className={`inline-flex h-11 items-center justify-center whitespace-nowrap px-4 rounded-xl text-sm font-medium transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary-500 focus-visible:ring-offset-2 ${
                    selectedCategory === category.id
                      ? "bg-primary-600 text-white shadow-md shadow-primary-500/25"
                      : "bg-neutral-100 text-neutral-600 hover:bg-neutral-200"
                  }`}
                >
                  {category.name}
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Grid */}
      <section className="section-padding bg-gradient-to-b from-neutral-50 to-white">
        <div className="container-custom">
          <div className="flex items-end justify-between mb-10 gap-4">
            <div>
              <h2 className="text-2xl md:text-3xl font-display font-bold text-neutral-900">
                {selectedCategory === "all"
                  ? "All Services"
                  : serviceCategories.find((c) => c.id === selectedCategory)
                      ?.name}
              </h2>
              <p className="text-neutral-500 mt-1 text-sm">
                {selectedCategory === "all"
                  ? "Ordered by most commonly requested"
                  : `${filteredServices.length} service${filteredServices.length !== 1 ? "s" : ""} available`}
              </p>
            </div>
            <span className="text-sm font-medium text-neutral-400 tabular-nums">
              {filteredServices.length} results
            </span>
          </div>

          {filteredServices.length > 0 ? (
            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {filteredServices.map((service, index) => (
                <ServiceCard
                  key={service.slug}
                  service={toProductCard(service)}
                  index={index}
                />
              ))}
            </div>
          ) : (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="text-center py-20 rounded-2xl bg-white border border-neutral-200"
            >
              <Filter className="w-14 h-14 mx-auto text-neutral-300 mb-4" />
              <h3 className="text-xl font-semibold text-neutral-700 mb-2">
                No services found
              </h3>
              <p className="text-neutral-500 mb-6">
                Try adjusting your search or category filter.
              </p>
              <Button
                variant="secondary"
                onClick={() => {
                  setSearchTerm("");
                  setSelectedCategory("all");
                }}
              >
                Clear Filters
              </Button>
            </motion.div>
          )}
        </div>
      </section>

      {/* Portfolio preview */}
      <section className="section-padding bg-white">
        <div className="container-custom">
          <motion.div
            initial={{ opacity: 0.9, y: 6 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="mx-auto flex max-w-5xl flex-col items-center justify-between gap-6 rounded-3xl border border-primary-100 bg-gradient-to-br from-primary-50 via-white to-navy-50 p-8 text-center shadow-sm md:flex-row md:p-10 md:text-left"
            transition={{ duration: 0.3, ease: "easeOut" }}
          >
            <div>
              <Badge variant="primary" className="mb-4">
                Selected projects
              </Badge>
              <h2 className="mb-3 text-2xl font-display font-bold text-neutral-900 sm:text-3xl">
                See our work in action
              </h2>
              <p className="max-w-2xl leading-relaxed text-neutral-600">
                Explore applications and business systems we&apos;ve built,
                including Waqas Foodies and Adelaide Mart.
              </p>
            </div>
            <Button
              variant="primary"
              size="lg"
              onClick={() => navigate("/portfolio")}
              className="shrink-0"
            >
              View Our Portfolio
              <ArrowRight className="ml-2 h-5 w-5" aria-hidden="true" />
            </Button>
          </motion.div>
        </div>
      </section>

      {/* CTA */}
      <section className="section-padding bg-gradient-to-br from-primary-600 via-primary-700 to-navy-600">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.div
              initial={{ opacity: 0.9, y: 6 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6">
                Ready to Start Your Project?
              </h2>
              <p className="text-xl text-white/90 mb-8 leading-relaxed">
                Tell us about your goals — we&apos;ll recommend the right service
                and build a plan together.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate("/contact")}
                  className="bg-white text-primary-600 hover:bg-neutral-100"
                >
                  Get a Quote
                  <ArrowRight className="ml-2 w-5 h-5" />
                </Button>
                <Button
                  variant="secondary"
                  size="lg"
                  onClick={() => navigate("/contact")}
                  className="border-2 border-white text-white hover:bg-white hover:text-primary-600"
                >
                  Schedule Consultation
                </Button>
              </div>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;
