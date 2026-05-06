import { useState } from "react";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { coursesData } from "@/data/siteData";
import { LayoutDashboard, BookOpen, Settings, User, LogOut, TrendingUp } from "lucide-react";
import { Progress } from "@/components/ui/progress";
import { Link } from "react-router-dom";

const tabs = [
  { id: "overview", icon: LayoutDashboard },
  { id: "courses", icon: BookOpen },
  { id: "settings", icon: Settings },
];

export default function Dashboard() {
  const { lang, t } = useLanguage();
  const [activeTab, setActiveTab] = useState("overview");

  const enrolledCourses = coursesData.slice(0, 3).map((c, i) => ({
    ...c,
    progress: [65, 30, 90][i],
  }));

  const tabLabels: Record<string, string> = {
    overview: t.dashboard.overview[lang],
    courses: t.dashboard.myCourses[lang],
    settings: t.dashboard.settings[lang],
  };

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <h1 className="text-3xl font-bold font-display mb-1">
            <span className="gradient-text">{t.dashboard.title[lang]}</span>
          </h1>
          <p className="text-muted-foreground">{t.dashboard.welcome[lang]}</p>
        </motion.div>

        <div className="grid lg:grid-cols-[240px_1fr] gap-6 mt-8">
          {/* Sidebar */}
          <motion.aside initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} className="glass rounded-2xl p-4">
            <div className="flex items-center gap-3 p-3 mb-4">
              <div className="w-10 h-10 rounded-full bg-primary/20 flex items-center justify-center">
                <User className="w-5 h-5 text-primary" />
              </div>
              <div>
                <p className="font-semibold text-sm">John Doe</p>
                <p className="text-xs text-muted-foreground">john@email.com</p>
              </div>
            </div>
            <nav className="space-y-1">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium transition-all duration-200 ${
                    activeTab === tab.id ? "bg-primary/10 text-primary" : "text-muted-foreground hover:bg-secondary"
                  }`}
                >
                  <tab.icon className="w-4 h-4" />
                  {tabLabels[tab.id]}
                </button>
              ))}
              <Link to="/" className="w-full flex items-center gap-2.5 px-3 py-2.5 rounded-xl text-sm font-medium text-muted-foreground hover:bg-secondary transition-colors">
                <LogOut className="w-4 h-4" />
                {lang === "uz" ? "Chiqish" : lang === "ru" ? "Выйти" : "Logout"}
              </Link>
            </nav>
          </motion.aside>

          {/* Content */}
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.1 }}>
            {activeTab === "overview" && (
              <div className="space-y-6">
                <div className="grid sm:grid-cols-3 gap-4">
                  {[
                    { label: t.dashboard.myCourses[lang], value: "3", icon: BookOpen },
                    { label: t.dashboard.progress[lang], value: "62%", icon: TrendingUp },
                    { label: lang === "uz" ? "Soatlar" : lang === "ru" ? "Часов" : "Hours", value: "128", icon: LayoutDashboard },
                  ].map((stat, i) => (
                    <div key={i} className="glass rounded-2xl p-5 hover-glow">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm text-muted-foreground">{stat.label}</span>
                        <stat.icon className="w-4 h-4 text-primary" />
                      </div>
                      <span className="text-2xl font-bold font-display gradient-text">{stat.value}</span>
                    </div>
                  ))}
                </div>

                <div className="glass rounded-2xl p-6">
                  <h2 className="font-semibold font-display mb-4">{t.dashboard.myCourses[lang]}</h2>
                  <div className="space-y-4">
                    {enrolledCourses.map((course) => (
                      <div key={course.id} className="flex items-center gap-4 p-3 rounded-xl hover:bg-secondary/50 transition-colors">
                        <img src={course.image} alt="" className="w-16 h-12 rounded-lg object-cover" />
                        <div className="flex-1 min-w-0">
                          <p className="text-sm font-medium truncate">{course.title[lang]}</p>
                          <div className="flex items-center gap-2 mt-1.5">
                            <Progress value={course.progress} className="h-1.5 flex-1" />
                            <span className="text-xs text-muted-foreground">{course.progress}%</span>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            )}

            {activeTab === "courses" && (
              <div className="glass rounded-2xl p-6">
                <h2 className="font-semibold font-display mb-4">{t.dashboard.myCourses[lang]}</h2>
                <div className="grid sm:grid-cols-2 gap-4">
                  {enrolledCourses.map((course) => (
                    <Link key={course.id} to={`/courses/${course.id}`} className="glass rounded-xl p-4 hover-glow group">
                      <img src={course.image} alt="" className="w-full h-32 rounded-lg object-cover mb-3" />
                      <h3 className="font-medium text-sm group-hover:text-primary transition-colors">{course.title[lang]}</h3>
                      <div className="flex items-center gap-2 mt-2">
                        <Progress value={course.progress} className="h-1.5 flex-1" />
                        <span className="text-xs text-muted-foreground">{course.progress}%</span>
                      </div>
                    </Link>
                  ))}
                </div>
              </div>
            )}

            {activeTab === "settings" && (
              <div className="glass rounded-2xl p-6">
                <h2 className="font-semibold font-display mb-4">{t.dashboard.settings[lang]}</h2>
                <div className="space-y-4 max-w-md">
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">{t.auth.name[lang]}</label>
                    <input defaultValue="John Doe" className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                  </div>
                  <div>
                    <label className="text-sm font-medium mb-1.5 block">{t.auth.email[lang]}</label>
                    <input defaultValue="john@email.com" className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
                  </div>
                </div>
              </div>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
