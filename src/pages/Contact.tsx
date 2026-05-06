import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { Button } from "@/components/ui/button";
import { Mail, MapPin, Phone } from "lucide-react";

export default function Contact() {
  const { lang, t } = useLanguage();

  return (
    <div className="py-20">
      <div className="container mx-auto px-4">
        <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="text-center mb-12">
          <h1 className="text-4xl md:text-5xl font-bold font-display">
            <span className="gradient-text">{t.contact.title[lang]}</span>
          </h1>
          <p className="text-muted-foreground mt-3">{t.contact.subtitle[lang]}</p>
        </motion.div>

        <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          <motion.form
            initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}
            className="glass rounded-2xl p-6 space-y-4"
            onSubmit={(e) => e.preventDefault()}
          >
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t.contact.name[lang]}</label>
              <input className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t.contact.email[lang]}</label>
              <input type="email" className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all" />
            </div>
            <div>
              <label className="text-sm font-medium mb-1.5 block">{t.contact.message[lang]}</label>
              <textarea rows={4} className="w-full px-4 py-2.5 rounded-xl bg-secondary/50 border border-border/50 text-sm focus:outline-none focus:ring-2 focus:ring-primary/50 transition-all resize-none" />
            </div>
            <Button variant="glow" className="w-full">{t.contact.send[lang]}</Button>
          </motion.form>

          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} className="space-y-4">
            {[
              { icon: Mail, label: "info@educenter.com" },
              { icon: Phone, label: "+998 90 123 45 67" },
              { icon: MapPin, label: "Tashkent, Uzbekistan" },
            ].map((item, i) => (
              <div key={i} className="glass rounded-2xl p-5 flex items-center gap-4 hover-glow">
                <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                  <item.icon className="w-5 h-5 text-primary" />
                </div>
                <span className="text-sm">{item.label}</span>
              </div>
            ))}
          </motion.div>
        </div>
      </div>
    </div>
  );
}
