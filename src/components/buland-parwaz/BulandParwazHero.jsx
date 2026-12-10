import { motion } from "framer-motion";
import { ArrowRight, GraduationCap, ShieldCheck } from "lucide-react";
import Button from "../ui/Button";
import BulandParwazLogo from "../../assets/BulandParwazLogo.png";
import { COMPANY_NAME } from "../../data/company";

const BulandParwazHero = ({ onExploreCourses, onVerifyCertificate }) => {
  return (
    <section
      className="relative pt-24 sm:pt-28 pb-12 sm:pb-16 overflow-hidden bg-gradient-to-br from-emerald-50/70 via-white to-primary-50/60"
      aria-labelledby="buland-parwaz-heading"
    >
      <div aria-hidden="true" className="absolute -right-24 -top-24 h-72 w-72 rounded-full bg-emerald-200/35 blur-3xl pointer-events-none" />
      <div aria-hidden="true" className="absolute -left-24 bottom-0 h-64 w-64 rounded-full bg-primary-100/50 blur-3xl pointer-events-none" />

      <div className="container-custom relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="mb-4 sm:mb-5"
          >
            <div className="inline-flex w-full justify-center px-4 sm:px-8">
              <div className="w-full max-w-[8rem] sm:max-w-[9rem] md:max-w-[10rem] bg-white/80 rounded-2xl p-2 shadow-lg shadow-emerald-900/5 ring-1 ring-white">
                <img
                  src={BulandParwazLogo}
                  alt="Buland Parwaz Program"
                  className="w-full h-auto object-contain"
                />
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <p className="text-xs sm:text-sm font-semibold uppercase tracking-[0.16em] text-emerald-700 mb-3">
              {COMPANY_NAME}
            </p>

            <h1
              id="buland-parwaz-heading"
              className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-4 leading-tight"
            >
              Buland Parwaz Program
            </h1>

            <div className="h-1 w-16 rounded-full bg-gradient-to-r from-emerald-500 to-primary-500 mx-auto mb-4" />
            <p className="text-base sm:text-lg md:text-xl text-neutral-600 max-w-2xl mx-auto leading-relaxed mb-7">
              A structured professional training initiative offering bootcamps,
              courses, workshops, and mentorship to build industry-ready skills.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Button size="lg" className="group w-full sm:w-auto" onClick={onExploreCourses}>
                <GraduationCap className="mr-2 w-5 h-5" />
                View Programs
                <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="secondary"
                className="w-full sm:w-auto"
                onClick={onVerifyCertificate}
              >
                <ShieldCheck className="mr-2 w-5 h-5" />
                Verify Certificate
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};

export default BulandParwazHero;
