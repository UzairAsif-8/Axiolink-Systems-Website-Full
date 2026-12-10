import { motion, useInView, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import { Users, Target, Award, TrendingUp } from "lucide-react";
import { useNavigate } from "react-router-dom";
import Card from "../components/ui/Card";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import CEOSection from "../components/CEOSection";
import BulandParwazCard from "../components/buland-parwaz/BulandParwazCard";
import Logo from "../assets/LogoSimple.png";
import { stockImages } from "../data/stockImages";
import { COMPANY_NAME } from "../data/company";
import { usePageMeta } from "../hooks/usePageMeta";
import { PAGE_META } from "../seo/pageMeta";
import { useJsonLd } from "../hooks/useJsonLd";
import { buildAboutPageSchema, buildBreadcrumbSchema } from "../seo/schemas";
import { usePageLoad } from "../context/PageLoadContext";

const About = () => {
  const { isPageReady } = usePageLoad();
  const prefersReducedMotion = useReducedMotion();
  const heroRef = useRef(null);
  const isHeroInView = useInView(heroRef, { amount: 0.1 });
  usePageMeta(PAGE_META.about);
  useJsonLd([
    buildAboutPageSchema(),
    buildBreadcrumbSchema([
      { name: "Home", href: "/" },
      { name: "About", href: "/about" },
    ]),
  ]);

  const navigate = useNavigate();
  const values = [
    {
      icon: Target,
      title: "Mission-Driven",
      description:
        "We are committed to delivering solutions that drive real business value and measurable outcomes for our clients.",
    },
    {
      icon: Users,
      title: "Client-Focused",
      description:
        "Our success is measured by our clients' success. We build lasting partnerships based on trust and results.",
    },
    {
      icon: Award,
      title: "Excellence",
      description:
        "We maintain the highest standards in everything we do, from code quality to customer service.",
    },
    {
      icon: TrendingUp,
      title: "Innovation",
      description:
        "We stay at the forefront of technology, continuously learning and adapting to deliver cutting-edge solutions.",
    },
  ];

  const stats = [
    { number: "50+", label: "Enterprise Clients" },
    { number: "2+", label: "Years Experience" },
    { number: "99.9%", label: "Client Satisfaction" },
    { number: "24/7", label: "Support Coverage" },
  ];

  return (
    <div className="min-h-screen pt-20">
      {/* Hero Section */}
      <section
        ref={heroRef}
        className="relative overflow-hidden border-b border-neutral-100 bg-gradient-to-br from-primary-50 via-white to-navy-50 py-16 sm:py-20 lg:py-24"
      >
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-90"
          style={{
            backgroundImage:
              "radial-gradient(ellipse at 82% 24%, rgba(96,165,250,0.58), transparent 38%), radial-gradient(ellipse at 14% 92%, rgba(99,102,241,0.28), transparent 42%), radial-gradient(circle at 1px 1px, rgba(59,130,246,0.12) 1px, transparent 0)",
            backgroundSize: "auto, auto, 30px 30px",
          }}
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-32 h-[26rem] w-[26rem] rounded-full bg-primary-300/45 blur-3xl"
          animate={
            prefersReducedMotion || !isHeroInView
              ? { opacity: 1 }
              : { x: [0, -24, 0], y: [0, 20, 0], scale: [1, 1.08, 1] }
          }
          transition={
            prefersReducedMotion || !isHeroInView
              ? { duration: 0 }
              : { duration: 14, repeat: Infinity, ease: "easeInOut" }
          }
        />
        <motion.div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-40 left-[14%] h-80 w-80 rounded-full bg-navy-200/40 blur-3xl"
          animate={
            prefersReducedMotion || !isHeroInView
              ? { opacity: 1 }
              : { x: [0, 20, 0], y: [0, -16, 0] }
          }
          transition={
            prefersReducedMotion || !isHeroInView
              ? { duration: 0 }
              : { duration: 18, repeat: Infinity, ease: "easeInOut" }
          }
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-[10%] top-1/2 hidden h-64 w-64 -translate-y-1/2 rounded-full border border-primary-200/50 lg:block"
        >
          <div className="absolute inset-5 rounded-full border border-primary-200/40" />
          <div className="absolute right-8 top-10 h-3 w-3 rounded-full bg-primary-400/70 shadow-[0_0_24px_rgba(59,130,246,0.55)]" />
        </div>
        <div className="container-custom relative z-10">
          <div className="max-w-5xl">
            <div>
              <motion.div
                initial={{ opacity: 0.62, y: 12 }}
                animate={isPageReady ? { opacity: 1, y: 0 } : { opacity: 0.62, y: 12 }}
                transition={{ duration: 0.3 }}
              >
                <Badge variant="primary" size="lg" className="mb-5">
                  About {COMPANY_NAME}
                </Badge>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0.62, y: 14 }}
                animate={isPageReady ? { opacity: 1, y: 0 } : { opacity: 0.62, y: 14 }}
                transition={{ duration: 0.3, delay: 0.06 }}
                className="mb-5 max-w-4xl text-3xl font-display font-bold leading-tight tracking-tight text-neutral-900 sm:text-4xl md:text-5xl lg:text-6xl"
              >
                Building the Future of{" "}
                <span className="gradient-text">Enterprise Technology</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0.65, y: 12 }}
                animate={isPageReady ? { opacity: 1, y: 0 } : { opacity: 0.65, y: 12 }}
                transition={{ duration: 0.3, delay: 0.12 }}
                className="max-w-3xl text-base leading-relaxed text-neutral-600 sm:text-lg md:text-xl"
              >
                For over 15 years, we've been helping enterprises transform
                their digital infrastructure with innovative solutions that
                drive growth, enhance security, and streamline operations.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0.62, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut", delay: Math.min(index * 0.04, 0.12) }}
                className="text-center"
                viewport={{ once: true }}
              >
                <div className="text-3xl md:text-4xl font-bold text-primary-600 mb-2">
                  {stat.number}
                </div>
                <div className="text-sm md:text-base text-neutral-600">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="section-padding bg-neutral-50">
        <div className="container-custom">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0.62, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              viewport={{ once: true }}
            >
              <h2 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-6">
                Our Mission
              </h2>
              <p className="text-lg text-neutral-600 mb-6">
                To empower enterprises with cutting-edge technology solutions
                that drive innovation, enhance security, and accelerate growth.
                We believe that technology should be an enabler, not a barrier,
                to business success.
              </p>
              <p className="text-lg text-neutral-600">
                Our vision is to be the trusted partner that enterprises turn to
                when they need to transform their digital infrastructure and
                stay ahead of the competition in an ever-evolving technological
                landscape.
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0.62, y: 12 }}
              whileInView={{ opacity: 1, x: 0, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut", delay: 0.12 }}
              className="relative space-y-6"
              viewport={{ once: true }}
            >
              <div className="rounded-2xl overflow-hidden shadow-lg">
                <img
                  src={stockImages.techWorkspace}
                  alt="Modern technology workspace"
                  className="w-full h-56 md:h-64 object-cover"
                />
              </div>
              <div className="rounded-2xl flex items-center justify-center bg-neutral-50 p-6">
                <img src={Logo} alt={COMPANY_NAME} className="h-32 sm:h-28 md:h-24 w-auto" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="section-padding">
        <div className="container-custom">
          <div className="text-center mb-16">
            <motion.h2
              initial={{ opacity: 0.62, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-6"
              viewport={{ once: true }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              Our Values
            </motion.h2>
            <motion.p
              initial={{ opacity: 0.62, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut", delay: 0.1 }}
              className="text-xl text-neutral-600 max-w-3xl mx-auto"
              viewport={{ once: true }}
            >
              These core values guide everything we do and shape how we work
              with our clients.
            </motion.p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {values.map((value, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0.62, y: 12 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, ease: "easeOut", delay: Math.min(index * 0.04, 0.12) }}
                whileHover={{ y: -4 }}
                viewport={{ once: true }}
              >
                <Card className="text-center h-full">
                  <div className="w-12 h-12 bg-primary-100 rounded-xl flex items-center justify-center mx-auto mb-4">
                    <value.icon className="w-6 h-6 text-primary-600" />
                  </div>
                  <h3 className="text-xl font-semibold text-neutral-900 mb-3">
                    {value.title}
                  </h3>
                  <p className="text-neutral-600">{value.description}</p>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CEO Section */}
      <CEOSection />

      {/* Buland Parwaz Program */}
      <BulandParwazCard />

      {/* CTA Section */}
      <section className="section-padding bg-gradient-to-br from-primary-600 to-navy-600">
        <div className="container-custom">
          <div className="max-w-4xl mx-auto text-center">
            <motion.h2
              initial={{ opacity: 0.62, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-white mb-6"
              viewport={{ once: true }}
              transition={{ duration: 0.3, ease: "easeOut" }}
            >
              Ready to Work With Us?
            </motion.h2>
            <motion.p
              initial={{ opacity: 0.62, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut", delay: 0.1 }}
              className="text-xl text-primary-100 mb-8 max-w-2xl mx-auto"
              viewport={{ once: true }}
            >
              Let's discuss how we can help transform your business with our
              innovative technology solutions.
            </motion.p>
            <motion.div
              initial={{ opacity: 0.62, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, ease: "easeOut", delay: 0.12 }}
              className="flex flex-col sm:flex-row gap-4 justify-center"
              viewport={{ once: true }}
            >
              <Button
                size="lg"
                variant="secondary"
                onClick={() => navigate("/contact")}
                className="bg-white text-primary-600 hover:bg-primary-50"
              >
                Get in Touch
              </Button>
              <Button
                size="lg"
                variant="ghost"
                onClick={() => navigate("/services")}
                className="text-white border-white hover:bg-white/10"
              >
                View Our Solutions
              </Button>
            </motion.div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;
