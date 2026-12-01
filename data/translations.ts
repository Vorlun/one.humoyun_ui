import { Language } from "@/providers/LanguageProvider";

export interface Translations {
  navbar: {
    solarCore: string;
    projects: string;
    certifications: string;
    experience: string;
    education: string;
    aboutMe: string;
    skills: string;
    timeline: string;
    contact: string;
    downloadCv: string;
    interactiveCv: string;
    systemSubtitle: string;
  };
  hero: {
    overviewBadge: string;
    readyForLaunch: string;
    tourComplete: string;
    systemDescription: string;
    resumeDownloads: string;
    downloadAts: string;
    downloadFs: string;
    interactiveCv: string;
    inspectNodes: string;
    scrollHint: string;
    overview: string;
    prev: string;
    next: string;
    contacts: string;
    node: string;
    keyCompetencies: string;
    traversed: string;
    languages: string;
    pauseSimulation: string;
    resumeSimulation: string;
    solarPanorama: string;
    statusAvailable: string;
    tagline: string;
    scrollPrompt: string;
  };
  commandPalette: {
    placeholder: string;
    noResults: string;
    navigation: string;
    actions: string;
  };
  cvModal: {
    badge: string;
    downloadAts: string;
    downloadVisual: string;
    print: string;
  };
  footer: {
    allSystems: string;
    prodUptime: string;
    returnToTop: string;
    allRightsReserved: string;
  };
}

export const translations: Record<Language, Translations> = {
  en: {
    navbar: {
      solarCore: "Solar Core",
      projects: "Projects",
      certifications: "Certifications",
      experience: "Experience",
      education: "Education",
      aboutMe: "About Me",
      skills: "System Matrix",
      timeline: "Credentials",
      contact: "Contact",
      downloadCv: "Download CV",
      interactiveCv: "Interactive CV",
      systemSubtitle: "SOLAR ORBITAL SYSTEM",
    },
    hero: {
      overviewBadge: "SOLAR SYSTEM OVERVIEW // DEVELOPER DOSSIER",
      readyForLaunch: "READY FOR LAUNCH",
      tourComplete: "TOUR COMPLETE",
      systemDescription:
        "Interactive 3D Solar System: click any planet or the Sun to zoom in and inspect engineering nodes. Click “Overview” or close the card to return to the global view.",
      resumeDownloads: "Resume Downloads:",
      downloadAts: "Download ATS Resume",
      downloadFs: "Download Full Resume",
      interactiveCv: "Interactive CV",
      inspectNodes: "Inspect Nodes (Sun & 8 Planets)",
      scrollHint: "Scroll down or click planets to zoom-in",
      overview: "Overview",
      prev: "Prev",
      next: "Next",
      contacts: "Contacts",
      node: "NODE",
      keyCompetencies: "Key Competencies & Details:",
      traversed: "Traversed",
      languages: "Languages:",
      pauseSimulation: "Pause Orbit Simulation",
      resumeSimulation: "Resume Orbit Simulation",
      solarPanorama: "Solar System Panorama",
      statusAvailable: "Available for Senior Fullstack & AI Roles",
      tagline: "Engineering scalable distributed architectures, enterprise fullstack systems, and autonomous AI automation pipelines.",
      scrollPrompt: "Scroll to explore orbits",
    },
    commandPalette: {
      placeholder: "Search commands, systems, stack or contacts... (Esc to exit)",
      noResults: "No matching commands found.",
      navigation: "Navigation",
      actions: "Actions",
    },
    cvModal: {
      badge: "Interactive Executive CV // Humoyun Ruzimuratov",
      downloadAts: "Download ATS CV",
      downloadVisual: "Download Full CV",
      print: "Print / Save PDF",
    },
    footer: {
      allSystems: "ALL SYSTEMS NOMINAL",
      prodUptime: "PROD UPTIME",
      returnToTop: "RETURN TO TOP",
      allRightsReserved: "All rights reserved.",
    },
  },

  uz: {
    navbar: {
      solarCore: "Solar Core",
      projects: "Loyihalar",
      certifications: "Sertifikatlar",
      experience: "Tajriba",
      education: "Ta'lim (TATU & Najot)",
      aboutMe: "Men Haqimda",
      skills: "Ko'nikmalar",
      timeline: "Tajriba va Ta'lim",
      contact: "Bog'lanish",
      downloadCv: "CV Yuklab Olish",
      interactiveCv: "Interaktiv CV",
      systemSubtitle: "QUYOSH ORBITAL TIZIMI",
    },
    hero: {
      overviewBadge: "QUYOSH TIZIMI SHARHI // DASTURCHI DOSYESI",
      readyForLaunch: "PARVOZGA TAYYOR",
      tourComplete: "SAYOHAT TUGADI",
      systemDescription:
        "Interaktiv 3D Quyosh Tizimi: sayyoralar yoki Quyoshni bosib uning muhandislik tugunlarini ko'ring. Umumiy ko'rinishga qaytish uchun “Umumiy” tugmasini yoki yopish belgisini bosing.",
      resumeDownloads: "Rezyumeni yuklab olish:",
      downloadAts: "ATS Rezyume (PDF)",
      downloadFs: "To'liq Rezyume (PDF)",
      interactiveCv: "Interaktiv CV",
      inspectNodes: "Tugunlarni ko'rish (Quyosh va 8 Sayyora)",
      scrollHint: "Pastga aylantiring yoki sayyoralarni bosing",
      overview: "Umumiy",
      prev: "Oldingi",
      next: "Keyingi",
      contacts: "Aloqa",
      node: "TUGUN",
      keyCompetencies: "Asosiy ko'nikmalar va tafsilotlar:",
      traversed: "Bosib o'tildi",
      languages: "Tillar:",
      pauseSimulation: "Orbitani to'xtatish",
      resumeSimulation: "Orbitani davom ettirish",
      solarPanorama: "Quyosh Tizimi Panoramasi",
      statusAvailable: "Senior Fullstack & AI Rollariga Ochiq",
      tagline: "Katta masshtabli taqsimlangan tizimlar, enterprise fullstack arxitekturasi va avtonom AI tizimlari muhandisi.",
      scrollPrompt: "Orbitani ko'rish uchun aylantiring",
    },
    commandPalette: {
      placeholder: "Buyruqlar, tizimlar yoki kontaktlarni qidiring... (Esc - chiqish)",
      noResults: "Mos buyruqlar topilmadi.",
      navigation: "Navigatsiya",
      actions: "Amallar",
    },
    cvModal: {
      badge: "Interaktiv Rezyume // Humoyun Ro'zimurotov",
      downloadAts: "ATS CV yuklab olish",
      downloadVisual: "To'liq CV yuklab olish",
      print: "Chop etish / PDF",
    },
    footer: {
      allSystems: "BARCHA TIZIMLAR BARQAROR",
      prodUptime: "FOYDALANISH VAQTI",
      returnToTop: "YUQORIGA QAYTISH",
      allRightsReserved: "Barcha huquqlar himoyalangan.",
    },
  },

  ru: {
    navbar: {
      solarCore: "Solar Core",
      projects: "Проекты",
      certifications: "Сертификаты",
      experience: "Опыт",
      education: "Образование (ТУИТ и Najot)",
      aboutMe: "Обо мне",
      skills: "Матрица Навыков",
      timeline: "Опыт и Обучение",
      contact: "Контакты",
      downloadCv: "Скачать резюме",
      interactiveCv: "Интерактивное CV",
      systemSubtitle: "ОРБИТАЛЬНАЯ СИСТЕМА",
    },
    hero: {
      overviewBadge: "ОБЗОР СОЛНЕЧНОЙ СИСТЕМЫ // ДОСЬЕ РАЗРАБОТЧИКА",
      readyForLaunch: "ГОТОВ К ЗАПУСКУ",
      tourComplete: "ОБЗОР ЗАВЕРШЕН",
      systemDescription:
        "Интерактивная 3D Солнечная система: кликайте на планеты или Солнце для зума и изучения узлов опыта. Нажмите «Обзор» или крестик для возврата к общей панораме.",
      resumeDownloads: "Скачать резюме:",
      downloadAts: "Скачать ATS Резюме",
      downloadFs: "Скачать Полное Резюме",
      interactiveCv: "Интерактивное CV",
      inspectNodes: "Исследовать узлы (Солнце и 8 планет)",
      scrollHint: "Крутите скролл или нажимайте на планеты",
      overview: "Обзор",
      prev: "Назад",
      next: "Далее",
      contacts: "Контакты",
      node: "УЗЕЛ",
      keyCompetencies: "Ключевые компетенции и детали:",
      traversed: "Пройдено",
      languages: "Языки:",
      pauseSimulation: "Приостановить орбиту",
      resumeSimulation: "Возобновить орбиту",
      solarPanorama: "Панорама Солнечной Системы",
      statusAvailable: "Открыт для Senior Fullstack & AI позиций",
      tagline: "Разработка масштабируемых распределенных архитектур, enterprise fullstack систем и автономных AI-пайплайнов.",
      scrollPrompt: "Крутите скролл для исследования",
    },
    commandPalette: {
      placeholder: "Поиск команд, систем, навыков или контактов... (Esc для выхода)",
      noResults: "Ничего не найдено.",
      navigation: "Навигация",
      actions: "Действия",
    },
    cvModal: {
      badge: "Интерактивное Резюме // Хумоюн Рузимуратов",
      downloadAts: "Скачать ATS Резюме",
      downloadVisual: "Скачать Полное Резюме",
      print: "Печать / Сохранить в PDF",
    },
    footer: {
      allSystems: "ВСЕ СИСТЕМЫ В НОРМЕ",
      prodUptime: "АПТАЙМ В ПРОДАКШЕНЕ",
      returnToTop: "В НАЧАЛО",
      allRightsReserved: "Все права защищены.",
    },
  },
};

export const getTranslations = (lang: Language): Translations => {
  return translations[lang] || translations.en;
};
