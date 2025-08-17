import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import {
  Receipt,
  Menu,
  X
} from "lucide-react";
import receiptScannerBotLogo from "../assets/receiptscannerbot-logo.png";

export default function Privacy() {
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

  // Language content (same structure as home page)
  const content = {
    "עב": {
      direction: "rtl",
      title: "Receipt Scanner Bot",
      nav: {
        features: "תכונות",
        howItWorks: "איך זה עובד",
        examples: "דוגמאות",
        contact: "צור קשר"
      },
      footer: {
        description: "בוט טלגרם מתקדם לסריקת קבלות וניתוח הוצאות",
        copyright: "© 2025 Receipt Scanner Bot. כל הזכויות שמורות.",
        legal: "משפטי",
        terms: "תנאי שימוש",
        privacy: "מדיניות פרטיות"
      },
      privacyPage: {
        title: "מדיניות פרטיות",
        lastUpdated: "עודכן לאחרונה: 11 באוגוסט, 2025"
      }
    },
    "EN": {
      direction: "ltr",
      title: "Receipt Scanner Bot",
      nav: {
        features: "Features",
        howItWorks: "How It Works",
        examples: "Examples",
        contact: "Contacts"
      },
      footer: {
        description: "Advanced Telegram bot for receipt scanning and expense analysis",
        copyright: "© 2025 Receipt Scanner Bot. All rights reserved.",
        legal: "Legal",
        terms: "Terms of Service",
        privacy: "Privacy Policy"
      },
      privacyPage: {
        title: "Privacy Policy",
        lastUpdated: "Last updated: August 11, 2025"
      }
    },
    "РУ": {
      direction: "ltr",
      title: "Receipt Scanner Bot",
      nav: {
        features: "Функции",
        howItWorks: "Как Работает",
        examples: "Примеры",
        contact: "Контакты"
      },
      footer: {
        description: "Продвинутый Telegram бот для сканирования чеков и анализа расходов",
        copyright: "© 2025 Receipt Scanner Bot. Все права защищены.",
        legal: "Правовые Вопросы",
        terms: "Условия Использования",
        privacy: "Политика Конфиденциальности"
      },
      privacyPage: {
        title: "Политика Конфиденциальности",
        lastUpdated: "Последнее обновление: 11 августа, 2025"
      }
    }
  };

  const currentContent = content[currentLanguage as keyof typeof content];

  const scrollToSection = (sectionId: string) => {
    // Navigate to home page with section and preserve language
    const languageParam = currentLanguage !== "עב" ? `?lang=${currentLanguage}` : "";
    window.location.href = `/${languageParam}#${sectionId}`;
    setMobileMenuOpen(false);
  };

  const goToHome = () => {
    // Navigate to home page first section with language preserved
    const languageParam = currentLanguage !== "עב" ? `?lang=${currentLanguage}` : "";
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
                  onClick={() => setCurrentLanguage("עב")} 
                  className={`px-2 py-1 text-xs font-medium transition-colors ${currentLanguage === "עב" ? "bg-green-500 text-white" : "hover:bg-neutral-100 text-neutral-700"}`}
                >
                  עב
                </button>
                <div className="w-px h-4 bg-neutral-300"></div>
                <button 
                  onClick={() => setCurrentLanguage("РУ")} 
                  className={`px-2 py-1 text-xs font-medium transition-colors ${currentLanguage === "РУ" ? "bg-green-500 text-white" : "hover:bg-neutral-100 text-neutral-700"}`}
                >
                  РУ
                </button>
                <div className="w-px h-4 bg-neutral-300"></div>
                <button 
                  onClick={() => setCurrentLanguage("EN")} 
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
                  <button onClick={() => scrollToSection('features')} className={`text-xs sm:text-sm text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 py-2 px-2 sm:px-3 rounded-lg shadow-sm font-medium ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.nav.features}</button>
                  <button onClick={() => scrollToSection('how-it-works')} className={`text-xs sm:text-sm text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 py-2 px-2 sm:px-3 rounded-lg shadow-sm font-medium ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.nav.howItWorks}</button>
                  <button onClick={() => scrollToSection('examples')} className={`text-xs sm:text-sm text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 py-2 px-2 sm:px-3 rounded-lg shadow-sm font-medium ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.nav.examples}</button>
                  <button onClick={() => scrollToSection('contact')} className={`text-xs sm:text-sm text-white bg-blue-500 hover:bg-blue-600 active:bg-blue-700 transition-all duration-200 py-2 px-2 sm:px-3 rounded-lg shadow-sm font-medium ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.nav.contact}</button>
                </div>
                
                {/* Mobile Language Selector */}
                <div className="flex justify-center">
                  <div className="flex items-center bg-white rounded-lg border border-neutral-300 overflow-hidden w-fit">
                    <button 
                      onClick={() => setCurrentLanguage("עב")} 
                      className={`px-3 py-1.5 text-xs font-medium transition-colors ${currentLanguage === "עב" ? "bg-green-500 text-white" : "hover:bg-neutral-100 text-neutral-700"}`}
                    >
                      עב
                    </button>
                    <div className="w-px h-4 bg-neutral-300"></div>
                    <button 
                      onClick={() => setCurrentLanguage("РУ")} 
                      className={`px-3 py-1.5 text-xs font-medium transition-colors ${currentLanguage === "РУ" ? "bg-green-500 text-white" : "hover:bg-neutral-100 text-neutral-700"}`}
                    >
                      РУ
                    </button>
                    <div className="w-px h-4 bg-neutral-300"></div>
                    <button 
                      onClick={() => setCurrentLanguage("EN")} 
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

      {/* Privacy Policy Content */}
      <main className="bg-gradient-to-br from-blue-50 to-indigo-100 py-12 sm:py-16 md:py-20 lg:py-24">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-6 sm:p-8 lg:p-12">
            <h1 className="text-3xl sm:text-4xl font-bold text-neutral-800 mb-6">
              {currentContent.privacyPage.title}
            </h1>
            
            <p className="text-neutral-600 mb-8">
              {currentContent.privacyPage.lastUpdated}
            </p>

            <div className="prose prose-neutral max-w-none">
              {currentLanguage === "עב" ? (
                <>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    אנו מכבדים את פרטיותך. מסמך זה מסביר כיצד אנו מטפלים בנתונים שלך בעת השימוש בבוט.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    1. נתונים שאנו אוספים
                  </h2>
                  <ul className="text-neutral-700 leading-relaxed mb-6 space-y-2">
                    <li>תמונות קבלות שאתה מעלה</li>
                    <li>טקסט ומידע מובנה המופק מהקבלות</li>
                    <li>מזהה המשתמש שלך בטלגרם והודעות שנשלחו לבוט</li>
                  </ul>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    2. כיצד אנו משתמשים בנתונים
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    אנו משתמשים בנתונים שלך לצורך:
                  </p>
                  <ul className="text-neutral-700 leading-relaxed mb-6 space-y-2">
                    <li>מתן שירות סריקת קבלות</li>
                    <li>שיפור דיוק הזיהוי ואיכות השירות</li>
                    <li>מניעת שימוש לרעה ושמירה על אבטחת המערכת</li>
                  </ul>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    3. שיתוף נתונים
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    איננו מוכרים או משכירים את הנתונים האישיים שלך.
                    אנו עשויים לשתף נתונים רק אם הדבר נדרש על פי חוק או לצורך הגנה על זכויותינו המשפטיות.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    4. שמירת נתונים
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    הנתונים עשויים להישמר כל עוד יש צורך לצורך הפעלת השירות והבדיקות במהלך תקופת הבטא, ולאחר מכן עשויים להימחק.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    5. אבטחה
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    אנו נוקטים באמצעים סבירים כדי להגן על הנתונים שלך, אך אף מערכת אינה בטוחה לחלוטין. השימוש בשירות הוא על אחריותך בלבד.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    6. שינויים
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    אנו רשאים לעדכן את מדיניות הפרטיות בכל עת. המשך השימוש בבוט לאחר עדכונים מהווה את הסכמתך לתנאים החדשים.
                  </p>
                </>
              ) : currentLanguage === "РУ" ? (
                <>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Мы ценим вашу конфиденциальность. Данный документ объясняет, как мы обрабатываем ваши данные при использовании бота.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    1. Данные, которые мы собираем
                  </h2>
                  <ul className="text-neutral-700 leading-relaxed mb-6 space-y-2">
                    <li>Изображения чеков, которые вы загружаете</li>
                    <li>Извлечённый текст и структурированные данные из этих чеков</li>
                    <li>Ваш Telegram User ID и сообщения, отправленные боту</li>
                  </ul>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    2. Как мы используем данные
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    Мы используем ваши данные для:
                  </p>
                  <ul className="text-neutral-700 leading-relaxed mb-6 space-y-2">
                    <li>Предоставления функции сканирования чеков</li>
                    <li>Повышения точности распознавания и качества сервиса</li>
                    <li>Предотвращения злоупотреблений и обеспечения безопасности системы</li>
                  </ul>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    3. Передача данных
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Мы не продаём и не сдаём в аренду ваши персональные данные.
                    Мы можем передавать данные только в случаях, предусмотренных законом, или для защиты наших законных прав.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    4. Хранение данных
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Данные могут храниться столько, сколько необходимо для работы сервиса и тестирования в период бета, после чего они могут быть удалены.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    5. Безопасность
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Мы принимаем разумные меры для защиты ваших данных, однако ни одна система не является полностью безопасной. Используйте сервис на свой страх и риск.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    6. Изменения
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Мы можем обновлять данную Политику конфиденциальности в любое время. Продолжение использования бота после изменений означает ваше согласие с новыми условиями.
                  </p>
                </>
              ) : (
                <>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    We value your privacy. This Privacy Policy explains how we handle your data
                    when you use the receipt scanning bot.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    1. Data We Collect
                  </h2>
                  <ul className="text-neutral-700 leading-relaxed mb-6 space-y-2">
                    <li>Receipt images you upload</li>
                    <li>Extracted text and structured data from those receipts</li>
                    <li>Your Telegram user ID and messages sent to the bot</li>
                  </ul>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    2. How We Use the Data
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-4">
                    We use your data to:
                  </p>
                  <ul className="text-neutral-700 leading-relaxed mb-6 space-y-2">
                    <li>Provide the receipt scanning functionality</li>
                    <li>Improve recognition accuracy and service quality</li>
                    <li>Prevent abuse and maintain system security</li>
                  </ul>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    3. Data Sharing
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    We do not sell or rent your personal data.
                    We may share data only if required by law or to protect our legal rights.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    4. Data Retention
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    Data may be stored for as long as necessary for service operation and
                    testing during the beta period, after which it may be deleted.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    5. Security
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    We take reasonable measures to protect your data, but no system is
                    completely secure. Use the service at your own risk.
                  </p>

                  <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
                    6. Changes
                  </h2>
                  <p className="text-neutral-700 leading-relaxed mb-6">
                    We may update this Privacy Policy at any time. Continued use of the bot
                    after changes means you accept the new terms.
                  </p>
                </>
              )}
            </div>
          </div>
        </div>
      </main>

      {/* Footer - Same as home page */}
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