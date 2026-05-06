import { useState } from "react";
import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { coursesData } from "@/data/siteData";
import { Search, BookOpen, Users, Star } from "lucide-react";

const categories = ["all", "development", "design", "marketing"];

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i: number) => ({ opacity: 1, y: 0, transition: { delay: i * 0.05, duration: 0.5 } }),
};

export default function Courses() {
  const { lang, t } = useLanguage();
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");

  const filtered = coursesData.filter((c) => {
    const matchSearch = c.title[lang].toLowerCase().includes(search.toLowerCase());
    const matchCat = category === "all" || c.category === category;
    return matchSearch && matchCat;
  });

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display">
            <span className="gradient-text">{t.courses.title[lang]}</span>
          </h1>
          <p className="text-muted-foreground mt-3">{t.courses.subtitle[lang]}</p>
        </motion.div>

        {/* Search & Filter */}
        <div className="flex flex-col sm:flex-row gap-4 mb-8 max-w-2xl mx-auto">
          <div className="relative flex-1">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
            <input
              type="text"
              placeholder={t.courses.search[lang]}
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl glass border-border/50 bg-card/60 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all"
            />
          </div>
          <div className="flex gap-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setCategory(cat)}
                className={`px-4 py-2 rounded-xl text-sm font-medium transition-all duration-200 ${
                  category === cat ? "bg-primary text-primary-foreground" : "glass hover:bg-primary/10"
                }`}
              >
                {cat === "all" ? t.courses.all[lang] : cat.charAt(0).toUpperCase() + cat.slice(1)}
              </button>
            ))}
          </div>
        </div>

        {/* Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map((course, i) => (
            <motion.div key={course.id} initial="hidden" animate="visible" custom={i} variants={fadeUp}>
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
      </div>
    </div>
  );
}
