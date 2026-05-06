import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Target, Eye, Lightbulb, Award } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

export default function About() {
  const { lang, t } = useLanguage();

  const values = [
    { icon: Target, title: { uz: "Missiya", ru: "Миссия", en: "Mission" }, desc: t.about.mission[lang] },
    { icon: Eye, title: { uz: "Ko'rish", ru: "Видение", en: "Vision" }, desc: lang === "uz" ? "Global ta'lim yetakchisi bo'lish." : lang === "ru" ? "Стать лидером глобального образования." : "To become a global education leader." },
    { icon: Lightbulb, title: { uz: "Innovatsiya", ru: "Инновации", en: "Innovation" }, desc: lang === "uz" ? "Zamonaviy texnologiyalar bilan ta'lim." : lang === "ru" ? "Обучение с современными технологиями." : "Education powered by modern technology." },
    { icon: Award, title: { uz: "Sifat", ru: "Качество", en: "Quality" }, desc: lang === "uz" ? "Eng yuqori sifatli kurslar." : lang === "ru" ? "Курсы высочайшего качества." : "Highest quality courses and content." },
  ];

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-16">
          <h1 className="text-4xl md:text-5xl font-bold font-display">
            <span className="gradient-text">{t.about.title[lang]}</span>
          </h1>
          <p className="text-muted-foreground mt-3 max-w-xl mx-auto">{t.about.subtitle[lang]}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-6 max-w-4xl mx-auto">
          {values.map((v, i) => (
            <motion.div
              key={i}
              initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
              className="glass rounded-2xl p-6 hover-glow group"
            >
              <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-colors">
                <v.icon className="w-6 h-6 text-primary" />
              </div>
              <h3 className="text-lg font-semibold font-display">{v.title[lang]}</h3>
              <p className="text-sm text-muted-foreground mt-2">{v.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
