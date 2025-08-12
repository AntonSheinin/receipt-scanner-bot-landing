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
      direction: "rtl",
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
      direction: "ltr",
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
      direction: "ltr",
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
      {/* Header Navigation */}
      <nav className={`bg-gradient-to-r from-gray-800 to-gray-900 text-white sticky top-0 z-50 shadow-lg ${currentContent.direction === 'rtl' ? 'rtl' : 'ltr'}`} dir={currentContent.direction}>
        <div className="max-w-7xl mx-auto px-3 sm:px-4 lg:px-6">
          <div className="flex items-center justify-between h-12 sm:h-14 lg:h-16">
            {/* Logo/Brand */}
            <div className="flex items-center space-x-reverse space-x-2 sm:space-x-4">
              <Link href={currentLanguage !== "עב" ? `/?lang=${currentLanguage}` : "/"} className="flex items-center">
                <Receipt className={`text-primary text-xl sm:text-2xl ${currentContent.direction === 'rtl' ? 'ml-1 sm:ml-2' : 'mr-1 sm:mr-2'}`} />
                <span className="text-lg sm:text-xl font-bold text-neutral-800 truncate">{currentContent.title}</span>
                <span className={`bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold animate-pulse ${currentContent.direction === 'rtl' ? 'mr-2' : 'ml-2'}`}>
                  BETA
                </span>
              </Link>
            </div>
            
            <div className="hidden lg:flex items-center gap-2 lg:gap-3 xl:gap-4">
              <button onClick={() => scrollToSection('features')} className="text-sm lg:text-base text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 px-3 lg:px-4 py-2 rounded-lg shadow-sm hover:shadow-md whitespace-nowrap font-medium">{currentContent.nav.features}</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-sm lg:text-base text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 px-3 lg:px-4 py-2 rounded-lg shadow-sm hover:shadow-md whitespace-nowrap font-medium">{currentContent.nav.how}</button>
              <button onClick={() => scrollToSection('about')} className="text-sm lg:text-base text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 px-3 lg:px-4 py-2 rounded-lg shadow-sm hover:shadow-md whitespace-nowrap font-medium">{currentContent.nav.about}</button>
              <button onClick={() => scrollToSection('contact')} className="text-sm lg:text-base text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 px-3 lg:px-4 py-2 rounded-lg shadow-sm hover:shadow-md whitespace-nowrap font-medium">{currentContent.nav.contact}</button>
              
              {/* Language Selector */}
              <div className="flex items-center bg-white rounded-lg border border-neutral-300 overflow-hidden">
                <button 
                  onClick={() => changeLanguage("עב")} 
                  className={`px-2 py-1 text-xs font-medium transition-colors ${currentLanguage === "עב" ? "bg-green-500 text-white" : "hover:bg-neutral-100 text-neutral-700"}`}
                >
                  עב
                </button>
                <div className="w-px h-4 bg-neutral-300"></div>
                <button 
                  onClick={() => changeLanguage("РУ")} 
                  className={`px-2 py-1 text-xs font-medium transition-colors ${currentLanguage === "РУ" ? "bg-green-500 text-white" : "hover:bg-neutral-100 text-neutral-700"}`}
                >
                  РУ
                </button>
                <div className="w-px h-4 bg-neutral-300"></div>
                <button 
                  onClick={() => changeLanguage("EN")} 
                  className={`px-2 py-1 text-xs font-medium transition-colors ${currentLanguage === "EN" ? "bg-green-500 text-white" : "hover:bg-neutral-100 text-neutral-700"}`}
                >
                  EN
                </button>
              </div>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              className="lg:hidden w-8 h-8 p-0"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </Button>
          </div>
          
          {/* Mobile/Tablet Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden py-3 sm:py-4 border-t border-neutral-400 bg-gray-300">
              <div className="space-y-3">
                {/* Navigation buttons in a compact grid */}
                <div className="grid grid-cols-2 gap-2">
                  <button onClick={() => { scrollToSection('features'); setMobileMenuOpen(false); }} className={`text-xs sm:text-sm text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 py-2 px-2 sm:px-3 rounded-lg shadow-sm font-medium ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.nav.features}</button>
                  <button onClick={() => { scrollToSection('how-it-works'); setMobileMenuOpen(false); }} className={`text-xs sm:text-sm text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 py-2 px-2 sm:px-3 rounded-lg shadow-sm font-medium ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.nav.how}</button>
                  <button onClick={() => { scrollToSection('about'); setMobileMenuOpen(false); }} className={`text-xs sm:text-sm text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 py-2 px-2 sm:px-3 rounded-lg shadow-sm font-medium ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.nav.about}</button>
                  <button onClick={() => { scrollToSection('contact'); setMobileMenuOpen(false); }} className={`text-xs sm:text-sm text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 py-2 px-2 sm:px-3 rounded-lg shadow-sm font-medium ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.nav.contact}</button>
                </div>
                
                {/* Mobile Language Selector */}
                <div className="flex justify-center">
                  <div className="flex items-center bg-white rounded-lg border border-neutral-300 overflow-hidden w-fit">
                    <button 
                      onClick={() => { changeLanguage("עב"); setMobileMenuOpen(false); }} 
                      className={`px-3 py-1.5 text-xs font-medium transition-colors ${currentLanguage === "עב" ? "bg-green-500 text-white" : "hover:bg-neutral-100 text-neutral-700"}`}
                    >
                      עב
                    </button>
                    <div className="w-px h-4 bg-neutral-300"></div>
                    <button 
                      onClick={() => { changeLanguage("РУ"); setMobileMenuOpen(false); }} 
                      className={`px-3 py-1.5 text-xs font-medium transition-colors ${currentLanguage === "РУ" ? "bg-green-500 text-white" : "hover:bg-neutral-100 text-neutral-700"}`}
                    >
                      РУ
                    </button>
                    <div className="w-px h-4 bg-neutral-300"></div>
                    <button 
                      onClick={() => { changeLanguage("EN"); setMobileMenuOpen(false); }} 
                      className={`px-3 py-1.5 text-xs font-medium transition-colors ${currentLanguage === "EN" ? "bg-green-500 text-white" : "hover:bg-neutral-100 text-neutral-700"}`}
                    >
                      EN
                    </button>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Terms Content */}
      <main className="bg-gradient-to-br from-blue-50 to-indigo-100 py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-6 sm:p-8 lg:p-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-800 mb-6">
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