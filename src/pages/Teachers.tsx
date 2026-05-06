import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { teachersData } from "@/data/siteData";
import { Users, BookOpen, Twitter, Linkedin, Github } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.5 } }),
};

export default function Teachers() {
  const { lang, t } = useLanguage();

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display">
            <span className="gradient-text">{t.teachers.title[lang]}</span>
          </h1>
          <p className="text-muted-foreground mt-3">{t.teachers.subtitle[lang]}</p>
        </motion.div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {teachersData.map((teacher, i) => (
            <motion.div
              key={teacher.id}
              initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
              className="glass rounded-2xl overflow-hidden hover-glow group"
            >
              <div className="relative overflow-hidden h-56">
                <img src={teacher.image} alt={teacher.name} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-end justify-center pb-4 gap-3">
                  {[Twitter, Linkedin, Github].map((Icon, j) => (
                    <a key={j} href="#" className="p-2 rounded-full bg-card/80 backdrop-blur-sm hover:bg-primary/20 transition-colors">
                      <Icon className="w-4 h-4" />
                    </a>
                  ))}
                </div>
              </div>
              <div className="p-5 text-center">
                <h3 className="font-semibold text-lg">{teacher.name}</h3>
                <p className="text-sm text-primary mt-1">{teacher.role[lang]}</p>
                <div className="flex justify-center gap-4 mt-3 text-xs text-muted-foreground">
                  <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {teacher.students}</span>
                  <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {teacher.courses}</span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
