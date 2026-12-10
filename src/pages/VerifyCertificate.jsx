import { useParams, useNavigate, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { ShieldCheck, ArrowLeft, Award } from "lucide-react";
import Badge from "../components/ui/Badge";
import Button from "../components/ui/Button";
import CertificateVerification from "../components/buland-parwaz/CertificateVerification";
import BulandParwazLogo from "../assets/BulandParwazLogo.png";
import { usePageMeta } from "../hooks/usePageMeta";
import { PAGE_META } from "../seo/pageMeta";
import { siteUrl } from "../seo/siteConfig";
import {
  CERT_CODE_PLACEHOLDER,
  formatCertificateCode,
} from "../utils/certificateCode";

const VerifyCertificate = () => {
  const { code: urlCode } = useParams();
  const navigate = useNavigate();

  usePageMeta({
    ...PAGE_META.verifyCertificate,
    canonical: urlCode
      ? siteUrl(`/verify-certificate/${encodeURIComponent(formatCertificateCode(urlCode))}`)
      : PAGE_META.verifyCertificate.canonical,
    noindex: Boolean(urlCode),
  });

  const handleVerifyWithNavigation = (certificateCode) => {
    const formatted = formatCertificateCode(certificateCode);
    navigate(`/verify-certificate/${encodeURIComponent(formatted)}`);
  };

  return (
    <div className="min-h-screen pt-20">
      {/* Hero */}
      <section className="section-padding !py-10 sm:!py-12 lg:!py-14 bg-gradient-to-br from-primary-50 via-white to-navy-50 relative overflow-hidden">
        <div aria-hidden="true" className="absolute -right-24 -top-28 h-72 w-72 rounded-full bg-primary-200/30 blur-3xl" />
        <div aria-hidden="true" className="absolute -bottom-32 left-1/4 h-64 w-64 rounded-full bg-emerald-100/40 blur-3xl" />

        <div className="container-custom relative z-10">
          <Link
            to="/buland-parwaz"
            className="inline-flex items-center gap-2 text-sm font-medium text-neutral-600 hover:text-primary-600 transition-colors mb-6"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Buland Parwaz Program
          </Link>

          <div className="max-w-3xl mx-auto text-center mb-8">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="w-36 sm:w-40 md:w-44 mx-auto mb-4">
                <img
                  src={BulandParwazLogo}
                  alt="Buland Parwaz Program"
                  className="w-full h-auto object-contain"
                />
              </div>

              <Badge variant="primary" size="lg" className="mb-4 gap-1.5">
                <ShieldCheck className="w-4 h-4" />
                Official Verification Portal
              </Badge>

              <h1 className="text-3xl sm:text-4xl md:text-5xl font-display font-bold text-neutral-900 mb-4 leading-tight">
                Certificate Verification
              </h1>

              <div className="h-1 w-16 rounded-full bg-gradient-to-r from-primary-500 to-emerald-400 mx-auto mb-4" />
              <p className="text-base sm:text-lg md:text-xl text-neutral-600 leading-relaxed max-w-2xl mx-auto">
                Confirm the authenticity of a Buland Parwaz credential. Enter
                the certificate code from your certificate to view verified
                details.
              </p>
            </motion.div>
          </div>

          <CertificateVerification
            initialCode={urlCode ? formatCertificateCode(urlCode) : ""}
            onSubmitNavigate={handleVerifyWithNavigation}
          />

          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.4 }}
            className="text-center text-sm text-neutral-500 mt-6 max-w-xl mx-auto"
          >
            Direct verification links are supported, e.g.{" "}
            <span className="font-mono text-primary-600">
              /verify-certificate/{CERT_CODE_PLACEHOLDER}
            </span>
          </motion.p>
        </div>
      </section>

      {/* Trust info */}
      <section className="py-12 bg-white border-t border-neutral-100">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto grid sm:grid-cols-3 gap-6 text-center">
            {[
              {
                title: "Official Records",
                text: "Matched against Buland Parwaz program certificates issued by Axiolink Systems (Pvt) Ltd.",
              },
              {
                title: "Secure Lookup",
                text: "Verification is performed instantly against our published certificate registry.",
              },
              {
                title: "Need Help?",
                text: "Contact us if your code is not found or details appear incorrect.",
              },
            ].map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0.9, y: 6 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.3, ease: "easeOut", delay: Math.min(index * 0.04, 0.12) }}
                className="p-5 rounded-xl bg-neutral-50 border border-neutral-100"
              >
                <div className="w-10 h-10 rounded-lg bg-primary-100 flex items-center justify-center mx-auto mb-3">
                  <Award className="w-5 h-5 text-primary-600" />
                </div>
                <h3 className="font-semibold text-neutral-900 mb-2">
                  {item.title}
                </h3>
                <p className="text-sm text-neutral-600 leading-relaxed">
                  {item.text}
                </p>
              </motion.div>
            ))}
          </div>

          <div className="text-center mt-10">
            <Button variant="secondary" onClick={() => navigate("/contact")}>
              Contact Support
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
};

export default VerifyCertificate;
