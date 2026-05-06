import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Check } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

const plans = [
  {
    name: { uz: "Boshlang'ich", ru: "Базовый", en: "Starter" },
    price: 19,
    features: ["5 courses", "Email support", "Certificate", "Community access"],
    popular: false,
  },
  {
    name: { uz: "Professional", ru: "Профессионал", en: "Professional" },
    price: 49,
    features: ["All courses", "Priority support", "Certificate", "Live mentorship", "Projects review"],
    popular: true,
  },
  {
    name: { uz: "Premium", ru: "Премиум", en: "Premium" },
    price: 99,
    features: ["Everything in Pro", "1-on-1 coaching", "Career guidance", "Job placement", "Lifetime access"],
    popular: false,
  },
];

export default function Pricing() {
  const { lang, t } = useLanguage();

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display">
            <span className="gradient-text">{t.pricing.title[lang]}</span>
          </h1>
          <p className="text-muted-foreground mt-3">{t.pricing.subtitle[lang]}</p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {plans.map((plan, i) => (
            <motion.div
              key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
              className={`glass rounded-2xl p-6 relative hover-glow ${plan.popular ? "ring-2 ring-primary neon-glow" : ""}`}
            >
              {plan.popular && (
                <span className="absolute -top-3 left-1/2 -translate-x-1/2 gradient-bg text-primary-foreground text-xs font-semibold px-3 py-1 rounded-full">
                  {t.pricing.popular[lang]}
                </span>
              )}
              <h3 className="text-xl font-bold font-display">{plan.name[lang]}</h3>
              <div className="mt-4">
                <span className="text-4xl font-bold font-display gradient-text">${plan.price}</span>
                <span className="text-muted-foreground text-sm">{t.pricing.monthly[lang]}</span>
              </div>
              <ul className="mt-6 space-y-3">
                {plan.features.map((f, j) => (
                  <li key={j} className="flex items-center gap-2 text-sm">
                    <Check className="w-4 h-4 text-primary flex-shrink-0" />
                    <span>{f}</span>
                  </li>
                ))}
              </ul>
              <Button variant={plan.popular ? "glow" : "glow-outline"} className="w-full mt-6">
                {t.pricing.choose[lang]}
              </Button>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
