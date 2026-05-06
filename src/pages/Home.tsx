import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { useLanguage } from "@/contexts/LanguageContext";
import { useCountUp } from "@/hooks/useCountUp";
import { coursesData, testimonialsData } from "@/data/siteData";
import { ArrowRight, BookOpen, Users, Trophy, Star, ChevronLeft, ChevronRight } from "lucide-react";
import { useState } from "react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.1, duration: 0.6 } }),
};

function StatsSection() {
  const { lang, t } = useLanguage();
  const s1 = useCountUp(15000);
  const s2 = useCountUp(200);
  const s3 = useCountUp(98);
  const s4 = useCountUp(50);

  const stats = [
    { ...s1, label: t.stats.students[lang], suffix: "+" },
    { ...s2, label: t.stats.courses[lang], suffix: "+" },
    { ...s3, label: t.stats.successRate[lang], suffix: "%" },
    { ...s4, label: t.stats.experts[lang], suffix: "+" },
  ];

  return (
    <section className="py-16">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          {stats.map((s, i) => (
            <motion.div
              key={i}
              ref={s.ref}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              custom={i}
              variants={fadeUp}
              className="text-center glass rounded-2xl p-6 hover-glow cursor-default"
            >
              <div className="text-3xl md:text-4xl font-bold font-display gradient-text">
                {s.count}{s.suffix}
              </div>
              <div className="text-sm text-muted-foreground mt-1">{s.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  const { lang } = useLanguage();
  const [current, setCurrent] = useState(0);

  return (
    <section className="py-20">
      <div className="container mx-auto px-4">
        <motion.h2
          initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeUp} custom={0}
          className="text-3xl md:text-4xl font-bold font-display text-center mb-12"
        >
          <span className="gradient-text">Testimonials</span>
        </motion.h2>
        <div className="max-w-2xl mx-auto relative">
          <motion.div
            key={current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl p-8 text-center"
          >
            <img src={testimonialsData[current].avatar} alt="" className="w-16 h-16 rounded-full mx-auto mb-4 object-cover border-2 border-primary/30" />
            <p className="text-lg mb-4 italic text-foreground/90">"{testimonialsData[current].text[lang]}"</p>
            <p className="font-semibold">{testimonialsData[current].name}</p>
            <p className="text-sm text-muted-foreground">{testimonialsData[current].role[lang]}</p>
          </motion.div>
          <div className="flex justify-center gap-3 mt-6">
            <button onClick={() => setCurrent((current - 1 + testimonialsData.length) % testimonialsData.length)} className="p-2 rounded-full glass hover:bg-primary/10 transition-colors">
              <ChevronLeft className="w-5 h-5" />
            </button>
            {testimonialsData.map((_, i) => (
              <button key={i} onClick={() => setCurrent(i)} className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? "bg-primary" : "bg-muted-foreground/30"}`} />
            ))}
            <button onClick={() => setCurrent((current + 1) % testimonialsData.length)} className="p-2 rounded-full glass hover:bg-primary/10 transition-colors">
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

export default function Home() {
  const { lang, t } = useLanguage();

  return (
    <div>
      {/* Hero */}
      <section className="relative overflow-hidden py-24 md:py-36">
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute top-1/4 -left-32 w-96 h-96 bg-primary/10 rounded-full blur-3xl animate-float" />
          <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-neon-cyan/10 rounded-full blur-3xl animate-float" style={{ animationDelay: "1.5s" }} />
        </div>
        <div className="container mx-auto px-4 relative z-10">
          <motion.div
            initial="hidden" animate="visible"
            className="text-center max-w-4xl mx-auto"
          >
            <motion.h1
              variants={fadeUp} custom={0}
              className="text-4xl sm:text-5xl md:text-7xl font-bold font-display leading-tight"
            >
              {t.hero.title[lang]}{" "}
              <span className="gradient-text">{t.hero.titleHighlight[lang]}</span>
            </motion.h1>
            <motion.p
              variants={fadeUp} custom={1}
              className="mt-6 text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto"
            >
              {t.hero.subtitle[lang]}
            </motion.p>
            <motion.div variants={fadeUp} custom={2} className="mt-8 flex flex-wrap gap-4 justify-center">
              <Link to="/courses">
                <Button variant="glow" size="lg" className="text-base gap-2">
                  {t.hero.cta[lang]} <ArrowRight className="w-4 h-4" />
                </Button>
              </Link>
              <Link to="/about">
                <Button variant="glow-outline" size="lg" className="text-base">
                  {t.hero.ctaSecondary[lang]}
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        </div>
      </section>

      <StatsSection />

      {/* Featured Courses */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} className="text-center mb-12">
            <motion.h2 variants={fadeUp} custom={0} className="text-3xl md:text-4xl font-bold font-display">
              <span className="gradient-text">{t.courses.title[lang]}</span>
            </motion.h2>
            <motion.p variants={fadeUp} custom={1} className="text-muted-foreground mt-3">{t.courses.subtitle[lang]}</motion.p>
          </motion.div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {coursesData.slice(0, 3).map((course, i) => (
              <motion.div
                key={course.id}
                initial="hidden" whileInView="visible" viewport={{ once: true }} custom={i} variants={fadeUp}
              >
                <Link to={`/courses/${course.id}`} className="block glass rounded-2xl overflow-hidden hover-glow group">
                  <div className="relative overflow-hidden h-48">
                    <img src={course.image} alt="" className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                    <div className="absolute inset-0 bg-gradient-to-t from-card/80 to-transparent" />
                    <span className="absolute top-3 right-3 bg-primary/90 text-primary-foreground text-xs font-semibold px-2.5 py-1 rounded-full">${course.price}</span>
                  </div>
                  <div className="p-5">
                    <h3 className="font-semibold text-lg group-hover:text-primary transition-colors">{course.title[lang]}</h3>
                    <p className="text-sm text-muted-foreground mt-1">{course.instructor}</p>
                    <div className="flex items-center justify-between mt-3 text-xs text-muted-foreground">
                      <span className="flex items-center gap-1"><BookOpen className="w-3.5 h-3.5" /> {course.lessons} {t.courses.lessons[lang]}</span>
                      <span className="flex items-center gap-1"><Users className="w-3.5 h-3.5" /> {course.students}</span>
                      <span className="flex items-center gap-1"><Star className="w-3.5 h-3.5 text-yellow-500" /> {course.rating}</span>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/courses">
              <Button variant="glow-outline" className="gap-2">
                {t.courses.title[lang]} <ArrowRight className="w-4 h-4" />
              </Button>
            </Link>
          </div>
        </div>
      </section>

      <TestimonialsSection />
    </div>
  );
}
