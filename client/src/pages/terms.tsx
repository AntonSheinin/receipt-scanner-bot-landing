import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Receipt,
  BarChart3,
  Zap,
  Menu,
  X
} from "lucide-react";

export default function Terms() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("עב");

  // Read language from URL parameters on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    if (langParam && ['EN', 'РУ', 'עב'].includes(langParam)) {
      setCurrentLanguage(langParam);
    }
  }, []);

  const content = {
    "עב": {
      title: "בוט סורק קבלות",
      subtitle: "שנה את דרך מעקב ההוצאות שלך",
      nav: {
        features: "תכונות",
        how: "איך זה עובד", 
        about: "אודות",
        contact: "יצירת קשר"
      },
      termsPage: {
        title: "הסכם בדיקות בטא ותנאי שימוש",
        lastUpdated: "עודכן לאחרונה: 11 באוגוסט 2025"
      },
      footer: {
        tagline: "הפכנו סריקת קבלות לחכמה ונוחה יותר מתמיד",
        quickLinks: "קישורים מהירים", 
        legal: "משפטי",
        terms: "תנאי שימוש",
        privacy: "מדיניות פרטיות",
        rights: "כל הזכויות שמורות."
      }
    },
    "EN": {
      title: "Receipt Scanner Bot", 
      subtitle: "Transform your expense tracking experience",
      nav: {
        features: "Features",
        how: "How it Works",
        about: "About", 
        contact: "Contact"
      },
      termsPage: {
        title: "Beta Testing Agreement and Terms of Service",
        lastUpdated: "Last updated: August 11, 2025"
      },
      footer: {
        tagline: "Making receipt scanning smarter and more convenient than ever",
        quickLinks: "Quick Links",
        legal: "Legal", 
        terms: "Terms of Service",
        privacy: "Privacy Policy",
        rights: "All rights reserved."
      }
    },
    "РУ": {
      title: "Бот Сканер Чеков",
      subtitle: "Измените свой опыт отслеживания расходов", 
      nav: {
        features: "Функции",
        how: "Как это работает",
        about: "О нас",
        contact: "Контакты"
      },
      termsPage: {
        title: "Соглашение о бета-тестировании и условия использования",
        lastUpdated: "Последнее обновление: 11 августа 2025 г."
      },
      footer: {
        tagline: "Делаем сканирование чеков умнее и удобнее, чем когда-либо",
        quickLinks: "Быстрые ссылки",
        legal: "Правовая информация",
        terms: "Условия использования", 
        privacy: "Политика конфиденциальности",
        rights: "Все права защищены."
      }
    }
  };

  const currentContent = content[currentLanguage as keyof typeof content];
  const isRTL = currentLanguage === "עב";

  const changeLanguage = (lang: string) => {
    setCurrentLanguage(lang);
    // Update URL with language parameter
    const newUrl = new URL(window.location.href);
    if (lang === "עב") {
      newUrl.searchParams.delete('lang');
    } else {
      newUrl.searchParams.set('lang', lang);
    }
    window.history.pushState({}, '', newUrl.toString());
  };

  const scrollToSection = (sectionId: string) => {
    // Navigate to home page with language and section
    const homeUrl = currentLanguage !== "עב" ? `/?lang=${currentLanguage}#${sectionId}` : `/#${sectionId}`;
    window.location.href = homeUrl;
  };

  return (
    <div className={`min-h-screen bg-white ${isRTL ? 'rtl' : 'ltr'}`} dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Header */}
      <header className="bg-white/95 backdrop-blur-sm border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            {/* Logo */}
            <Link href={currentLanguage !== "עב" ? `/?lang=${currentLanguage}` : "/"} className="flex items-center space-x-2 rtl:space-x-reverse">
              <div className="bg-emerald-600 p-2 rounded-lg">
                <Receipt className="h-6 w-6 text-white" />
              </div>
              <div className="text-xl font-bold text-neutral-800">
                {currentContent.title}
              </div>
            </Link>

            {/* Desktop Navigation */}
            <nav className="hidden md:flex items-center space-x-8 rtl:space-x-reverse">
              <button 
                onClick={() => scrollToSection('features')}
                className="text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
              >
                {currentContent.nav.features}
              </button>
              <button 
                onClick={() => scrollToSection('how-it-works')}
                className="text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
              >
                {currentContent.nav.how}
              </button>
              <button 
                onClick={() => scrollToSection('about')}
                className="text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
              >
                {currentContent.nav.about}
              </button>
              <button 
                onClick={() => scrollToSection('contact')}
                className="text-neutral-600 hover:text-neutral-900 transition-colors cursor-pointer"
              >
                {currentContent.nav.contact}
              </button>

              {/* Language Switcher */}
              <div className="flex items-center space-x-2 rtl:space-x-reverse border-l border-neutral-300 pl-6 rtl:pl-0 rtl:pr-6 rtl:border-l-0 rtl:border-r">
                <button
                  onClick={() => changeLanguage("עב")}
                  className={`px-2 py-1 rounded text-sm transition-colors ${
                    currentLanguage === "עב" 
                      ? "bg-emerald-100 text-emerald-700 font-medium" 
                      : "text-neutral-500 hover:text-neutral-700"
                  }`}
                >
                  עב
                </button>
                <button
                  onClick={() => changeLanguage("EN")}
                  className={`px-2 py-1 rounded text-sm transition-colors ${
                    currentLanguage === "EN" 
                      ? "bg-emerald-100 text-emerald-700 font-medium" 
                      : "text-neutral-500 hover:text-neutral-700"
                  }`}
                >
                  EN
                </button>
                <button
                  onClick={() => changeLanguage("РУ")}
                  className={`px-2 py-1 rounded text-sm transition-colors ${
                    currentLanguage === "РУ" 
                      ? "bg-emerald-100 text-emerald-700 font-medium" 
                      : "text-neutral-500 hover:text-neutral-700"
                  }`}
                >
                  РУ
                </button>
              </div>
            </nav>

            {/* Mobile Menu Button */}
            <div className="md:hidden">
              <Button
                variant="ghost"
                size="sm"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                className="text-neutral-600"
              >
                {mobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
              </Button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden pb-4 border-t border-neutral-200 mt-4 pt-4">
              <div className="flex flex-col space-y-4">
                <button 
                  onClick={() => { scrollToSection('features'); setMobileMenuOpen(false); }}
                  className="text-neutral-600 hover:text-neutral-900 transition-colors text-right rtl:text-left"
                >
                  {currentContent.nav.features}
                </button>
                <button 
                  onClick={() => { scrollToSection('how-it-works'); setMobileMenuOpen(false); }}
                  className="text-neutral-600 hover:text-neutral-900 transition-colors text-right rtl:text-left"
                >
                  {currentContent.nav.how}
                </button>
                <button 
                  onClick={() => { scrollToSection('about'); setMobileMenuOpen(false); }}
                  className="text-neutral-600 hover:text-neutral-900 transition-colors text-right rtl:text-left"
                >
                  {currentContent.nav.about}
                </button>
                <button 
                  onClick={() => { scrollToSection('contact'); setMobileMenuOpen(false); }}
                  className="text-neutral-600 hover:text-neutral-900 transition-colors text-right rtl:text-left"
                >
                  {currentContent.nav.contact}
                </button>
                
                {/* Mobile Language Switcher */}
                <div className="flex justify-center space-x-4 rtl:space-x-reverse pt-4 border-t border-neutral-200">
                  <button
                    onClick={() => { changeLanguage("עב"); setMobileMenuOpen(false); }}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      currentLanguage === "עב" 
                        ? "bg-emerald-100 text-emerald-700 font-medium" 
                        : "text-neutral-500 hover:text-neutral-700"
                    }`}
                  >
                    עברית
                  </button>
                  <button
                    onClick={() => { changeLanguage("EN"); setMobileMenuOpen(false); }}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      currentLanguage === "EN" 
                        ? "bg-emerald-100 text-emerald-700 font-medium" 
                        : "text-neutral-500 hover:text-neutral-700"
                    }`}
                  >
                    English
                  </button>
                  <button
                    onClick={() => { changeLanguage("РУ"); setMobileMenuOpen(false); }}
                    className={`px-3 py-1 rounded text-sm transition-colors ${
                      currentLanguage === "РУ" 
                        ? "bg-emerald-100 text-emerald-700 font-medium" 
                        : "text-neutral-500 hover:text-neutral-700"
                    }`}
                  >
                    Русский
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </header>

      {/* Terms Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="bg-white">
          <div className="text-center mb-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-800 mb-4">
              {currentContent.termsPage.title}
            </h1>
            <p className="text-neutral-600 mb-8">
              {currentContent.termsPage.lastUpdated}
            </p>

            <div className="prose prose-neutral max-w-none">
              {currentLanguage === "עב" ? (
                <>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    בשימוש בבוט זה, אתה מסכים לתנאים הבאים:
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    1. מצב בטא
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    השירות ניתן כגרסת בטא לצורכי בדיקות ומשוב בלבד. ייתכן שיכיל באגים, שגיאות או בעיות אחרות, והפונקציונליות עשויה להשתנות בכל עת ללא הודעה מוקדמת.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    2. ללא אחריות
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    השירות ניתן "כמות שהוא" (AS IS) ללא כל אחריות, מפורשת או משתמעת. אין אנו מתחייבים לזמינות, דיוק או אמינות השירות.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    3. סיום השירות
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    אנו שומרים לעצמנו את הזכות להשעות, להפסיק או להגביל את הגישה שלך לשירות בכל עת, מכל סיבה שהיא, ללא אחריות כלפיך.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    4. שימושים אסורים
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    אין להשתמש בשירות לצרכים לא חוקיים, ספאם, הטרדה, או פעולות שעלולות להזיק לשירות, למשתמשיו או למפעיליו.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    5. ללא זכויות לקוד המקור
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    הגישה ניתנת לשימוש בשירות בלבד. אינך מקבל זכויות כלשהן לקוד המקור, לעיצוב או לקניין הרוחני.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    6. נתונים
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    אנו עשויים לעבד ולאחסן את הנתונים שאתה שולח לבוט לצורך הפעלת השירות ושיפורו. לא נמכור את המידע האישי שלך לצדדים שלישיים.
                  </p>
                </>
              ) : currentLanguage === "РУ" ? (
                <>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Используя данного бота, вы соглашаетесь со следующими условиями:
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    1. Статус бета-версии
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Сервис предоставляется как бета-версия исключительно для тестирования и обратной связи. 
                    Он может содержать ошибки, сбои или другие проблемы, а функциональность может изменяться в любое время без предварительного уведомления.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    2. Отсутствие гарантий
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Сервис предоставляется «КАК ЕСТЬ» (AS IS) без каких-либо явных или подразумеваемых гарантий. 
                    Мы не гарантируем доступность, точность или надёжность работы сервиса.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    3. Прекращение доступа
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Мы оставляем за собой право приостановить, прекратить или ограничить ваш доступ к сервису в любое время, по любой причине, без ответственности перед вами.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    4. Запрещённые виды использования
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Запрещено использовать сервис для незаконной деятельности, спама, домогательств или действий, которые могут нанести вред сервису, его пользователям или владельцам.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    5. Отсутствие прав на исходный код
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Доступ предоставляется только для использования сервиса. Вы не получаете никаких прав на исходный код, дизайн или интеллектуальную собственность.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    6. Данные
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Мы можем обрабатывать и хранить данные, которые вы отправляете боту, для работы сервиса и его улучшения. 
                    Мы не продаём ваши персональные данные третьим лицам.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    By using this bot, you agree to the following terms:
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    1. Beta Status
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    This service is provided as a beta version for testing and feedback purposes only.
                    It may contain bugs, errors, or other issues, and functionality may change at any time without notice.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    2. No Warranty
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    The service is provided "AS IS" without any warranties, express or implied.
                    We make no guarantees about availability, accuracy, or reliability.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    3. Termination
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    We reserve the right to suspend, terminate, or limit your access to the service at any time,
                    for any reason, without liability.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    4. Prohibited Uses
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    You may not use the service for any illegal activities, spam, harassment, or actions
                    that could harm the service, its users, or the operator.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    5. No Rights to Source Code
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    You are granted access to use the service only.
                    This does not grant you any rights to the underlying source code, design, or intellectual property.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    6. Data
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    We may process and store data you submit to the bot for the purposes of operating and
                    improving the service. We will not sell your personal data to third parties.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-neutral-900 text-white py-12 sm:py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            {/* Logo & Tagline */}
            <div className="md:col-span-2">
              <div className="flex items-center space-x-2 rtl:space-x-reverse mb-4">
                <div className="bg-emerald-600 p-2 rounded-lg">
                  <Receipt className="h-6 w-6 text-white" />
                </div>
                <div className="text-xl font-bold">
                  {currentContent.title}
                </div>
              </div>
              <p className="text-neutral-300 leading-relaxed mb-6 max-w-md text-sm sm:text-base">
                {currentContent.footer.tagline}
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{currentContent.footer.quickLinks}</h4>
              <ul className="space-y-1 sm:space-y-2 text-neutral-300 text-sm sm:text-base">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors">{currentContent.nav.features}</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-white transition-colors">{currentContent.nav.how}</button></li>
                <li><button onClick={() => scrollToSection('about')} className="hover:text-white transition-colors">{currentContent.nav.about}</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">{currentContent.nav.contact}</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{currentContent.footer.legal}</h4>
              <ul className="space-y-1 sm:space-y-2 text-neutral-300 text-sm sm:text-base">
                <li><Link href={`/terms${currentLanguage !== "עב" ? `?lang=${currentLanguage}` : ""}`} className="hover:text-white transition-colors">{currentContent.footer.terms}</Link></li>
                <li><Link href={`/privacy${currentLanguage !== "עב" ? `?lang=${currentLanguage}` : ""}`} className="hover:text-white transition-colors">{currentContent.footer.privacy}</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-neutral-800 pt-6 sm:pt-8 mt-8 sm:mt-12">
            <p className="text-neutral-400 text-center text-xs sm:text-sm">
              © 2025 {currentContent.title}. {currentContent.footer.rights}
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}