import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import { useLanguage } from "@/contexts/LanguageContext";
import { blogData } from "@/data/siteData";
import { ArrowLeft, Calendar } from "lucide-react";

export default function BlogDetails() {
  const { id } = useParams();
  const { lang, t } = useLanguage();
  const post = blogData.find((p) => p.id === id);

  if (!post) return (
    <div className="py-32 text-center">
      <p className="text-muted-foreground">Post not found</p>
      <Link to="/blog" className="text-primary mt-4 inline-block">← Back</Link>
    </div>
  );

  const content = lang === "uz"
    ? "Bu maqola sizga foydali ma'lumotlar beradi. Zamonaviy texnologiyalar va ta'lim haqida batafsil o'qing. Har bir talaba uchun muhim bo'lgan bilimlar va ko'nikmalar haqida so'z yuritamiz."
    : lang === "ru"
    ? "Эта статья предоставит вам полезную информацию. Подробнее о современных технологиях и образовании. Мы обсудим знания и навыки, важные для каждого студента."
    : "This article provides valuable insights into the topic. We explore modern technologies and their impact on education. Every student should understand these key concepts and skills for success.";

  return (
    <div className="py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <Link to="/blog" className="inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-primary transition-colors mb-8">
          <ArrowLeft className="w-4 h-4" /> {t.blog.title[lang]}
        </Link>

        <motion.article initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }}>
          <img src={post.image} alt="" className="w-full h-64 md:h-80 object-cover rounded-2xl mb-6" />
          <div className="flex items-center gap-3 text-sm text-muted-foreground mb-4">
            <span className="bg-primary/10 text-primary px-2.5 py-0.5 rounded-full text-xs font-medium">{post.category}</span>
            <span className="flex items-center gap-1"><Calendar className="w-3.5 h-3.5" /> {post.date}</span>
          </div>
          <h1 className="text-3xl md:text-4xl font-bold font-display">{post.title[lang]}</h1>
          <p className="text-muted-foreground mt-4 leading-relaxed">{content}</p>
          <p className="text-muted-foreground mt-4 leading-relaxed">{content}</p>
        </motion.article>
      </div>
    </div>
  );
}
