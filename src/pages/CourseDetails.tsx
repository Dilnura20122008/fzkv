import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { coursesData } from "@/data/siteData";
import { Button } from "@/components/ui/button";
import { BookOpen, Users, Star, Clock, CheckCircle, ArrowLeft } from "lucide-react";

export default function CourseDetails() {
  const { id } = useParams();
  const { lang, t } = useLanguage();
  const course = coursesData.find((c) => c.id === id);

  if (!course) return (
    <div className="py-32 text-center">
      <p className="text-muted-foreground">Course not found</p>
      <Link to="/courses" className="text-primary mt-4 inline-block">← Back</Link>
    </div>
  );

  const fakeLessons = Array.from({ length: 8 }, (_, i) => ({
    title: `${lang === "uz" ? "Dars" : lang === "ru" ? "Урок" : "Lesson"} ${i + 1}`,
    duration: `${10 + i * 5} min`,
  }));

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <Link to="/courses" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> {t.courses.title[lang]}
        </Link>

        <div className="grid lg:grid-cols-3 gap-8">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="lg:col-span-2">
            <div className="rounded-2xl overflow-hidden mb-6">
              <img src={course.image} alt="" className="w-full h-64 md:h-80 object-cover" />
            </div>
            <h1 className="text-3xl md:text-4xl font-bold font-display">{course.title[lang]}</h1>
            <p className="text-muted-foreground mt-3">
              {lang === "uz" ? "Bu kurs sizga zamonaviy ko'nikmalarni o'rgatadi." : lang === "ru" ? "Этот курс научит вас современным навыкам." : "This course will teach you modern skills from scratch."}
            </p>

            <div className="flex flex-wrap gap-4 mt-6 text-sm text-muted-foreground">
              <span className="flex items-center gap-1.5"><BookOpen className="w-4 h-4" /> {course.lessons} {t.courses.lessons[lang]}</span>
              <span className="flex items-center gap-1.5"><Users className="w-4 h-4" /> {course.students} {t.courses.students[lang]}</span>
              <span className="flex items-center gap-1.5"><Star className="w-4 h-4 text-yellow-500" /> {course.rating}</span>
              <span className="flex items-center gap-1.5"><Clock className="w-4 h-4" /> 40+ hrs</span>
            </div>

            {/* Lessons */}
            <div className="mt-10">
              <h2 className="text-xl font-bold font-display mb-4">
                {lang === "uz" ? "Darslar" : lang === "ru" ? "Уроки" : "Lessons"}
              </h2>
              <div className="space-y-2">
                {fakeLessons.map((lesson, i) => (
                  <div key={i} className="glass rounded-xl p-4 flex items-center justify-between hover:bg-primary/5 transition-colors">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-4 h-4 text-primary/50" />
                      <span className="text-sm font-medium">{lesson.title}</span>
                    </div>
                    <span className="text-xs text-muted-foreground">{lesson.duration}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Sidebar */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} transition={{ delay: 0.2 }}>
            <div className="glass rounded-2xl p-6 sticky top-24">
              <div className="text-3xl font-bold font-display gradient-text">${course.price}</div>
              <p className="text-sm text-muted-foreground mt-1">{course.instructor}</p>
              <Button variant="glow" className="w-full mt-6">{t.courses.enroll[lang]}</Button>
              <div className="mt-6 space-y-3 text-sm text-muted-foreground">
                <div className="flex justify-between"><span>{t.courses.lessons[lang]}</span><span className="text-foreground">{course.lessons}</span></div>
                <div className="flex justify-between"><span>{t.courses.students[lang]}</span><span className="text-foreground">{course.students}</span></div>
                <div className="flex justify-between"><span>Rating</span><span className="text-foreground">{course.rating}</span></div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}
