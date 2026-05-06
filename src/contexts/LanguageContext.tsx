import React, { createContext, useContext, useState } from "react";

export type Lang = "uz" | "ru" | "en";

const translations = {
  nav: {
    home: { uz: "Bosh sahifa", ru: "Главная", en: "Home" },
    courses: { uz: "Kurslar", ru: "Курсы", en: "Courses" },
    about: { uz: "Biz haqimizda", ru: "О нас", en: "About" },
    teachers: { uz: "O'qituvchilar", ru: "Преподаватели", en: "Teachers" },
    pricing: { uz: "Narxlar", ru: "Цены", en: "Pricing" },
    blog: { uz: "Blog", ru: "Блог", en: "Blog" },
    contact: { uz: "Aloqa", ru: "Контакты", en: "Contact" },
    login: { uz: "Kirish", ru: "Войти", en: "Login" },
    register: { uz: "Ro'yxatdan o'tish", ru: "Регистрация", en: "Register" },
    dashboard: { uz: "Kabinet", ru: "Кабинет", en: "Dashboard" },
  },
  hero: {
    title: {
      uz: "Ta'limning kelajagini",
      ru: "Откройте будущее",
      en: "Unlock the Future of",
    },
    titleHighlight: {
      uz: "bugun kashf eting",
      ru: "образования сегодня",
      en: "Education Today",
    },
    subtitle: {
      uz: "Dunyo miqyosidagi ekspertlardan zamonaviy ko'nikmalarni o'rganing. Interaktiv kurslar, jonli mentorlik va sertifikatlar.",
      ru: "Изучайте современные навыки у мировых экспертов. Интерактивные курсы, живое наставничество и сертификаты.",
      en: "Learn cutting-edge skills from world-class experts. Interactive courses, live mentorship, and certifications.",
    },
    cta: { uz: "Kurslarni ko'rish", ru: "Смотреть курсы", en: "Explore Courses" },
    ctaSecondary: { uz: "Batafsil", ru: "Подробнее", en: "Learn More" },
  },
  stats: {
    students: { uz: "Talabalar", ru: "Студентов", en: "Students" },
    courses: { uz: "Kurslar", ru: "Курсов", en: "Courses" },
    successRate: { uz: "Muvaffaqiyat", ru: "Успех", en: "Success Rate" },
    experts: { uz: "Ekspertlar", ru: "Экспертов", en: "Experts" },
  },
  courses: {
    title: { uz: "Mashhur kurslar", ru: "Популярные курсы", en: "Popular Courses" },
    subtitle: { uz: "Karyerangizni boshlash uchun eng yaxshi kurslarni tanlang", ru: "Выберите лучшие курсы для старта карьеры", en: "Choose the best courses to kickstart your career" },
    search: { uz: "Kurslarni qidirish...", ru: "Поиск курсов...", en: "Search courses..." },
    enroll: { uz: "Ro'yxatdan o'tish", ru: "Записаться", en: "Enroll Now" },
    lessons: { uz: "dars", ru: "уроков", en: "lessons" },
    students: { uz: "talaba", ru: "студентов", en: "students" },
    all: { uz: "Barchasi", ru: "Все", en: "All" },
  },
  about: {
    title: { uz: "Biz haqimizda", ru: "О нас", en: "About Us" },
    subtitle: { uz: "Biz ta'lim sohasida inqilob qilmoqdamiz", ru: "Мы революционизируем образование", en: "We are revolutionizing education" },
    mission: { uz: "Bizning missiyamiz — har bir inson uchun sifatli ta'limni qulay qilish.", ru: "Наша миссия — сделать качественное образование доступным каждому.", en: "Our mission is to make quality education accessible to everyone." },
  },
  teachers: {
    title: { uz: "Bizning o'qituvchilar", ru: "Наши преподаватели", en: "Our Teachers" },
    subtitle: { uz: "Soha mutaxassislari bilan o'rganing", ru: "Учитесь у отраслевых экспертов", en: "Learn from industry experts" },
  },
  pricing: {
    title: { uz: "Narx rejalar", ru: "Тарифные планы", en: "Pricing Plans" },
    subtitle: { uz: "O'zingizga mos rejani tanlang", ru: "Выберите подходящий план", en: "Choose the plan that fits you" },
    monthly: { uz: "/oy", ru: "/мес", en: "/mo" },
    popular: { uz: "Mashhur", ru: "Популярный", en: "Popular" },
    choose: { uz: "Tanlash", ru: "Выбрать", en: "Choose Plan" },
  },
  blog: {
    title: { uz: "Blog", ru: "Блог", en: "Blog" },
    subtitle: { uz: "Eng so'nggi yangiliklar va maqolalar", ru: "Последние новости и статьи", en: "Latest news and articles" },
    readMore: { uz: "Batafsil", ru: "Подробнее", en: "Read More" },
  },
  contact: {
    title: { uz: "Biz bilan bog'laning", ru: "Свяжитесь с нами", en: "Get in Touch" },
    subtitle: { uz: "Savollaringiz bormi? Biz yordam beramiz!", ru: "Есть вопросы? Мы поможем!", en: "Have questions? We're here to help!" },
    name: { uz: "Ism", ru: "Имя", en: "Name" },
    email: { uz: "Email", ru: "Email", en: "Email" },
    message: { uz: "Xabar", ru: "Сообщение", en: "Message" },
    send: { uz: "Yuborish", ru: "Отправить", en: "Send Message" },
  },
  auth: {
    loginTitle: { uz: "Tizimga kirish", ru: "Войти в систему", en: "Welcome Back" },
    registerTitle: { uz: "Ro'yxatdan o'tish", ru: "Создать аккаунт", en: "Create Account" },
    email: { uz: "Email", ru: "Email", en: "Email" },
    password: { uz: "Parol", ru: "Пароль", en: "Password" },
    name: { uz: "To'liq ism", ru: "Полное имя", en: "Full Name" },
    login: { uz: "Kirish", ru: "Войти", en: "Sign In" },
    register: { uz: "Ro'yxatdan o'tish", ru: "Зарегистрироваться", en: "Sign Up" },
    noAccount: { uz: "Akkauntingiz yo'qmi?", ru: "Нет аккаунта?", en: "Don't have an account?" },
    hasAccount: { uz: "Akkauntingiz bormi?", ru: "Есть аккаунт?", en: "Already have an account?" },
  },
  dashboard: {
    title: { uz: "Kabinet", ru: "Панель управления", en: "Dashboard" },
    welcome: { uz: "Xush kelibsiz!", ru: "Добро пожаловать!", en: "Welcome back!" },
    myCourses: { uz: "Mening kurslarim", ru: "Мои курсы", en: "My Courses" },
    progress: { uz: "Jarayon", ru: "Прогресс", en: "Progress" },
    settings: { uz: "Sozlamalar", ru: "Настройки", en: "Settings" },
    overview: { uz: "Umumiy", ru: "Обзор", en: "Overview" },
  },
  footer: {
    description: { uz: "Zamonaviy ta'lim platformasi — kelajakni bugun boshlang.", ru: "Современная образовательная платформа — начните будущее сегодня.", en: "Modern education platform — start your future today." },
    quickLinks: { uz: "Tezkor havolalar", ru: "Быстрые ссылки", en: "Quick Links" },
    support: { uz: "Yordam", ru: "Поддержка", en: "Support" },
    rights: { uz: "Barcha huquqlar himoyalangan.", ru: "Все права защищены.", en: "All rights reserved." },
  },
};

type Translations = typeof translations;

interface LanguageContextType {
  lang: Lang;
  setLang: (lang: Lang) => void;
  t: Translations;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export const LanguageProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [lang, setLang] = useState<Lang>("en");
  return (
    <LanguageContext.Provider value={{ lang, setLang, t: translations }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const ctx = useContext(LanguageContext);
  if (!ctx) throw new Error("useLanguage must be used within LanguageProvider");
  return ctx;
};
