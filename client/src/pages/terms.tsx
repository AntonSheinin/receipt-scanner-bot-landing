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
import receiptScannerBotLogo from "../assets/receiptscannerbot-logo.png";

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
        howItWorks: "איך זה עובד",
        examples: "דוגמאות",
        contact: "צור קשר"
      },
      termsPage: {
        title: "הסכם בדיקות בטא ותנאי שימוש",
        lastUpdated: "עודכן לאחרונה: 11 באוגוסט 2025"
      },
      footer: {
        description: "בוט טלגרם מתקדם לסריקת קבלות וניתוח הוצאות",
        copyright: "© 2025 Receipt Scanner Bot. כל הזכויות שמורות.",
        legal: "משפטי",
        terms: "תנאי שימוש",
        privacy: "מדיניות פרטיות"
      }
    },
    "EN": {
      title: "Receipt Scanner Bot", 
      subtitle: "Transform your expense tracking experience",
      direction: "ltr",
      nav: {
        features: "Features",
        howItWorks: "How it Works",
        examples: "Examples",
        contact: "Contacts"
      },
      termsPage: {
        title: "Beta Testing Agreement and Terms of Service",
        lastUpdated: "Last updated: August 11, 2025"
      },
      footer: {
        description: "Advanced Telegram bot for receipt scanning and expense analysis",
        copyright: "© 2025 Receipt Scanner Bot. All rights reserved.",
        legal: "Legal",
        terms: "Terms of Service",
        privacy: "Privacy Policy"
      }
    },
    "РУ": {
      title: "Бот Сканер Чеков",
      subtitle: "Измените свой опыт отслеживания расходов", 
      direction: "ltr",
      nav: {
        features: "Функции",
        howItWorks: "Как это работает",
        examples: "Примеры",
        contact: "Контакты"
      },
      termsPage: {
        title: "Соглашение о бета-тестировании и условия использования",
        lastUpdated: "Последнее обновление: 11 августа 2025 г."
      },
      footer: {
        description: "Продвинутый Telegram бот для сканирования чеков и анализа расходов",
        copyright: "© 2025 Receipt Scanner Bot. Все права защищены.",
        legal: "Правовые Вопросы",
        terms: "Условия Использования",
        privacy: "Политика Конфиденциальности"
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
    const homeUrl = currentLanguage !== "עب" ? `/?lang=${currentLanguage}#${sectionId}` : `/#${sectionId}`;
    window.location.href = homeUrl;
  };

  const goToHome = () => {
    // Navigate to home page first section with language preserved
    const languageParam = currentLanguage !== "עب" ? `?lang=${currentLanguage}` : "";
    window.location.href = `/${languageParam}`;
  };

  return (
    <div className="min-h-screen bg-neutral-50" dir={currentContent.direction}>
      {/* Navigation - Same as home page */}
      <nav className="bg-gray-300 shadow-sm border-b border-neutral-400 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center space-x-reverse space-x-2 sm:space-x-4">
              <button onClick={goToHome} className="flex items-center cursor-pointer">
                <img src={receiptScannerBotLogo} alt="Receipt Scanner Bot Logo" className={`w-10 h-10 sm:w-12 sm:h-12 ${currentContent.direction === 'rtl' ? 'ml-1 sm:ml-2' : 'mr-1 sm:mr-2'}`} />
                <span className="text-lg sm:text-xl font-bold text-neutral-800 truncate">{currentContent.title}</span>
                <span className={`bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold animate-pulse ${currentContent.direction === 'rtl' ? 'mr-2' : 'ml-2'}`}>
                  BETA
                </span>
              </button>
            </div>
            
            <div className="hidden lg:flex items-center gap-2 lg:gap-3 xl:gap-4">
              <button onClick={() => scrollToSection('features')} className="text-sm lg:text-base text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 px-3 lg:px-4 py-2 rounded-lg shadow-sm hover:shadow-md whitespace-nowrap font-medium">{currentContent.nav.features}</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-sm lg:text-base text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 px-3 lg:px-4 py-2 rounded-lg shadow-sm hover:shadow-md whitespace-nowrap font-medium">{currentContent.nav.howItWorks}</button>
              <button onClick={() => scrollToSection('examples')} className="text-sm lg:text-base text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 px-3 lg:px-4 py-2 rounded-lg shadow-sm hover:shadow-md whitespace-nowrap font-medium">{currentContent.nav.examples}</button>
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
                  <button onClick={() => { scrollToSection('how-it-works'); setMobileMenuOpen(false); }} className={`text-xs sm:text-sm text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 py-2 px-2 sm:px-3 rounded-lg shadow-sm font-medium ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.nav.howItWorks}</button>
                  <button onClick={() => { scrollToSection('examples'); setMobileMenuOpen(false); }} className={`text-xs sm:text-sm text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 py-2 px-2 sm:px-3 rounded-lg shadow-sm font-medium ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.nav.examples}</button>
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
      <footer className="bg-neutral-800 text-white py-6 sm:py-8 md:py-10">
        <div className="max-w-5xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="sm:col-span-2 lg:col-span-2">
              <div className="flex items-center mb-3 sm:mb-4">
                <img src={receiptScannerBotLogo} alt="Receipt Scanner Bot Logo" className={`w-10 h-10 sm:w-12 sm:h-12 flex-shrink-0 ${currentContent.direction === 'rtl' ? 'ml-2' : 'mr-2'}`} />
                <span className="text-lg sm:text-xl font-bold">{currentContent.title}</span>
              </div>
              <p className="text-neutral-300 mb-4 leading-relaxed text-sm sm:text-base">
                {currentContent.footer.description}
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">{currentContent.footer.legal}</h4>
              <ul className="space-y-1 sm:space-y-2 text-neutral-300 text-sm sm:text-base">
                <li><Link href={`/terms${currentLanguage !== "עב" ? `?lang=${currentLanguage}` : ""}`} className="hover:text-white transition-colors">{currentContent.footer.terms}</Link></li>
                <li><Link href={`/privacy${currentLanguage !== "עב" ? `?lang=${currentLanguage}` : ""}`} className="hover:text-white transition-colors">{currentContent.footer.privacy}</Link></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-neutral-700 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-neutral-400">
            <p className="text-xs sm:text-sm">{currentContent.footer.copyright}</p>
          </div>
        </div>
      </footer>
    </div>
  );
}