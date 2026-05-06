import { motion } from "framer-motion";
import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { GraduationCap } from "lucide-react";

export default function Register() {
  const { lang, t } = useLanguage();

  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center py-12">
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        className="glass rounded-2xl p-8 w-full max-w-md mx-4"
      >
        <div className="text-center mb-8">
          <GraduationCap className="w-10 h-10 text-primary mx-auto mb-3" />
          <h1 className="text-2xl font-bold font-display">{t.auth.registerTitle[lang]}</h1>
        </div>

        <form onSubmit={(e) => e.preventDefault()} className="space-y-4">
          <div>
            <label className="text-sm font-medium mb-1.5 block">{t.auth.name[lang]}</label>
            <input className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">{t.auth.email[lang]}</label>
            <input type="email" className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
          </div>
          <div>
            <label className="text-sm font-medium mb-1.5 block">{t.auth.password[lang]}</label>
            <input type="password" className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
          </div>
          <Button variant="glow" className="w-full">{t.auth.register[lang]}</Button>
        </form>

        <p className="text-sm text-center text-muted-foreground mt-6">
          {t.auth.hasAccount[lang]}{" "}
          <Link to="/login" className="text-primary hover:underline">{t.auth.login[lang]}</Link>
        </p>
      </motion.div>
    </div>
  );
}
