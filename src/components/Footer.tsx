import { Link } from "react-router-dom";
import { useLanguage } from "@/contexts/LanguageContext";
import { GraduationCap, Github, Twitter, Linkedin } from "lucide-react";

export default function Footer() {
  const { lang, t } = useLanguage();

  return (
    <footer className="border-t border-border/50 bg-card/30 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <GraduationCap className="w-6 h-6 text-primary" />
              <span className="font-display text-xl font-bold gradient-text">EduCenter</span>
            </div>
            <p className="text-muted-foreground text-sm max-w-md">{t.footer.description[lang]}</p>
            <div className="flex gap-3 mt-4">
              {[Github, Twitter, Linkedin].map((Icon, i) => (
                <a key={i} href="#" className="p-2 rounded-lg bg-secondary hover:bg-primary/10 hover:text-primary transition-all duration-200">
                  <Icon className="w-4 h-4" />
                </a>
              ))}
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t.footer.quickLinks[lang]}</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/courses" className="hover:text-primary transition-colors">{t.nav.courses[lang]}</Link>
              <Link to="/about" className="hover:text-primary transition-colors">{t.nav.about[lang]}</Link>
              <Link to="/teachers" className="hover:text-primary transition-colors">{t.nav.teachers[lang]}</Link>
              <Link to="/pricing" className="hover:text-primary transition-colors">{t.nav.pricing[lang]}</Link>
            </div>
          </div>
          <div>
            <h4 className="font-semibold mb-4">{t.footer.support[lang]}</h4>
            <div className="flex flex-col gap-2 text-sm text-muted-foreground">
              <Link to="/contact" className="hover:text-primary transition-colors">{t.nav.contact[lang]}</Link>
              <Link to="/blog" className="hover:text-primary transition-colors">{t.nav.blog[lang]}</Link>
            </div>
          </div>
        </div>
        <div className="border-t border-border/50 mt-8 pt-6 text-center text-sm text-muted-foreground">
          © 2026 EduCenter. {t.footer.rights[lang]}
        </div>
      </div>
    </footer>
  );
}
