import { useState, useEffect } from "react";
import { Link } from "wouter";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { useToast } from "@/hooks/use-toast";
import { useMutation } from "@tanstack/react-query";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import DonateButton from "@/components/DonateButton";
import { 
  Receipt, 
  Camera, 
  Database, 
  MessageCircle, 
  PieChart, 
  Shield, 
  Smartphone,
  ArrowLeft,
  CheckCircle,
  MapPin,
  Tags,
  TrendingUp,
  Search,
  Scale,
  Clock,
  Mail,
  Menu,
  X,
  Languages
} from "lucide-react";
import receiptScannerBotLogo from "../assets/receiptscannerbot-logo.png";
import hebrewReceiptImage from "../assets/hebrew-receipt.png";
import modernPhoneScanningImage from "@assets/generated_images/Modern_phone_scanning_Hebrew_receipt_1c7a28c3.png";
import aiProcessingImage from "@assets/generated_images/AI_processing_Hebrew_text_recognition_edf8c01c.png";
import telegramChatImage from "@assets/generated_images/Hebrew_Telegram_bot_chat_interface_88951f47.png";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentLanguage, setCurrentLanguage] = useState("עב");
  const [contactForm, setContactForm] = useState({
    name: "",
    email: "",
    message: ""
  });
  const { toast } = useToast();

  // Read language from URL parameters on component mount
  useEffect(() => {
    const urlParams = new URLSearchParams(window.location.search);
    const langParam = urlParams.get('lang');
    if (langParam && ['EN', 'РУ', 'עב'].includes(langParam)) {
      setCurrentLanguage(langParam);
    }
  }, []);

  // Language content
  const content = {
    "עב": {
      direction: "rtl",
      title: "Receipt Scanner Bot",
      subtitle: "הפוך את מעקב ההוצאות שלך לחוויה פשוטה וחכמה",
      description: "סרוק קבלות בעברית בקלות, קבל תובנות על הוצאותיך, ושאל שאלות חכמות על הרגלי הקנייה שלך",
      nav: {
        features: "תכונות",
        howItWorks: "איך זה עובד",
        examples: "דוגמאות",
        contact: "צור קשר"
      },
      buttons: {
        startBot: "התחל עם הבוט",
        learnMore: "למד עוד"
      },
      features: {
        title: "תכונות חכמות לניהול הוצאות",
        ocr: {
          title: "זיהוי טקסט מתקדם",
          description: "סריקה מדויקת של קבלות בעברית עם טכנולוגיית OCR מתקדמת"
        },
        insights: {
          title: "תובנות חכמות",
          description: "ניתוח הוצאות אוטומטי עם המלצות להתייעלות פיננסית"
        },
        questions: {
          title: "שאלות טבעיות",
          description: "שאל שאלות כמו 'כמה הוצאתי על אוכל החודש?' וקבל תשובות מיידיות"
        },
        privacy: {
          title: "פרטיות ואבטחה",
          description: "הנתונים שלך מוצפנים ומאובטחים, רק אתה יכול לגשת למידע הפיננסי שלך"
        },
        accessibility: {
          title: "נוח ונגיש",
          description: "עובד ישירות בטלגרם - אין צורך להוריד אפליקציה נוספת או להירשם"
        }
      },
      howItWorks: {
        title: "איך זה עובד?",
        steps: [
          {
            title: "צלם קבלה",
            description: "פשוט צלם את הקבלה שלך דרך הבוט בטלגרם"
          },
          {
            title: "זיהוי אוטומטי",
            description: "הבוט יזהה ויחלץ את המידע מהקבלה באופן אוטומטי"
          },
          {
            title: "שאל שאלות",
            description: "שאל שאלות על ההוצאות שלך וקבל תשובות מפורטות"
          }
        ]
      },
      examples: {
        title: "דוגמאות לשאלות שאפשר לשאול",
        questions: [
          "כמה הוצאתי על אוכל בחודש הזה?",
          "איפה הכי זול לקנות חלב?",
          "מה הממוצע שלי על קניות שבועיות?",
          "באיזה חנות קניתי הכי הרבה השנה?"
        ],
        cards: [
          "כמה הוצאתי על מזון בחודש הקודם?",
          "איפה החלב הכי זול שקניתי?",
          "מה הקטגוריה שהוצאתי עליה הכי הרבה השנה?",
          "מה הממוצע השבועי של ההוצאות שלי?",
          "הראה לי את כל הפעמים שקניתי תפוחים",
          "באיזה חנות אני חוסך הכי הרבה כסף?"
        ]
      },
      cta: {
        title: "מוכן להתחיל?",
        description: "הצטרף לאלפי משתמשים שכבר חוסכים זמן וכסף",
        button: "התחל עכשיו"
      },
      contact: {
        title: "צור קשר",
        description: "יש לך שאלות או רוצה לתמוך בפרויקט? אנחנו כאן בשבילך",
        name: "שם מלא",
        email: "אימייל",
        message: "הודעה",
        submit: "שלח הודעה",
        formTitle: "שלח לנו הודעה",
        directEmail: "אימייל ישיר",
        donateTitle: "תמיכה בפרויקט",
        donateDescription: "עזור לנו להמשיך לפתח ולשפר את הבוט עבורך",
        messages: {
          success: "ההודעה נשלחה בהצלחה!",
          successDesc: "תודה על פנייתך. נחזור אליך בהקדם.",
          error: "שגיאה",
          errorDesc: "לא הצלחנו לשלוח את ההודעה. אנא נסה שוב.",
          fillFields: "אנא מלא את כל השדות",
          sending: "שולח..."
        }
      },
      footer: {
        description: "בוט טלגרם מתקדם לסריקת קבלות וניתוח הוצאות",
        copyright: "© 2025 Receipt Scanner Bot. כל הזכויות שמורות.",
        legal: "משפטי",
        terms: "תנאי שימוש",
        privacy: "מדיניות פרטיות"
      },
      questionTitles: {
        time: "שאלות על זמן",
        location: "שאלות על מיקום",
        categories: "שאלות על קטגוריות",
        statistics: "שאלות סטטיסטיות",
        productSearch: "חיפוש מוצרים",
        comparisons: "השוואות"
      },
      ctaFeatures: {
        free: "בחינם לחלוטין",
        secure: "מאובטח ופרטי",
        hebrew: "תמיכה מלאה בעברית"
      }
    },
    "EN": {
      direction: "ltr",
      title: "Receipt Scanner Bot",
      subtitle: "Transform your expense tracking into a simple and smart experience",
      description: "Easily scan Hebrew receipts, get insights about your expenses, and ask smart questions about your shopping habits",
      nav: {
        features: "Features",
        howItWorks: "How It Works",
        examples: "Examples",
        contact: "Contacts"
      },
      buttons: {
        startBot: "Start with Bot",
        learnMore: "Learn More"
      },
      features: {
        title: "Smart Features for Expense Management",
        ocr: {
          title: "Advanced Text Recognition",
          description: "Accurate scanning of Hebrew receipts with advanced OCR technology"
        },
        insights: {
          title: "Smart Insights",
          description: "Automatic expense analysis with recommendations for financial optimization"
        },
        questions: {
          title: "Natural Questions",
          description: "Ask questions like 'How much did I spend on food this month?' and get instant answers"
        },
        privacy: {
          title: "Privacy & Security",
          description: "Your data is encrypted and secure, only you can access your financial information"
        },
        accessibility: {
          title: "Easy & Accessible",
          description: "Works directly in Telegram - no need to download another app or register"
        }
      },
      howItWorks: {
        title: "How It Works?",
        steps: [
          {
            title: "Take a Photo",
            description: "Simply photograph your receipt through the Telegram bot"
          },
          {
            title: "Automatic Recognition",
            description: "The bot will automatically identify and extract information from the receipt"
          },
          {
            title: "Ask Questions",
            description: "Ask questions about your expenses and get detailed answers"
          }
        ]
      },
      examples: {
        title: "Example Questions You Can Ask",
        questions: [
          "How much did I spend on food this month?",
          "Where is the cheapest place to buy milk?",
          "What's my average for weekly shopping?",
          "Which store did I shop at most this year?"
        ],
        cards: [
          "How much did I spend on food last month?",
          "Where did I buy the cheapest milk?",
          "Which category did I spend the most on this year?",
          "What's my weekly average expenses?",
          "Show me all the times I bought apples",
          "Which store saves me the most money?"
        ]
      },
      cta: {
        title: "Ready to Start?",
        description: "Join thousands of users already saving time and money",
        button: "Start Now"
      },
      contact: {
        title: "Contact Us",
        description: "Have questions or want to support the project? We're here for you",
        name: "Full Name",
        email: "Email", 
        message: "Message",
        submit: "Send Message",
        formTitle: "Send us a message",
        directEmail: "Direct Email",
        donateTitle: "Support the Project",
        donateDescription: "Help us continue developing and improving the bot for you",
        messages: {
          success: "Message sent!",
          successDesc: "Thank you for your message. We'll get back to you soon.",
          error: "Error",
          errorDesc: "Failed to send message. Please try again.",
          fillFields: "Please fill in all fields",
          sending: "Sending..."
        }
      },
      footer: {
        description: "Advanced Telegram bot for receipt scanning and expense analysis",
        copyright: "© 2025 Receipt Scanner Bot. All rights reserved.",
        legal: "Legal",
        terms: "Terms of Service",
        privacy: "Privacy Policy"
      },
      questionTitles: {
        time: "Time Questions",
        location: "Location Questions",
        categories: "Category Questions", 
        statistics: "Statistical Questions",
        productSearch: "Product Search",
        comparisons: "Comparisons"
      },
      ctaFeatures: {
        free: "Completely Free",
        secure: "Secure and Private",
        hebrew: "Full Hebrew Support"
      }
    },
    "РУ": {
      direction: "ltr",
      title: "Receipt Scanner Bot",
      subtitle: "Превратите отслеживание расходов в простой и умный опыт",
      description: "Легко сканируйте чеки на иврите, получайте информацию о ваших расходах и задавайте умные вопросы о ваших покупательских привычках",
      nav: {
        features: "Функции",
        howItWorks: "Как Работает",
        examples: "Примеры",
        contact: "Контакты"
      },
      buttons: {
        startBot: "Начать с Ботом",
        learnMore: "Узнать Больше"
      },
      features: {
        title: "Умные Функции для Управления Расходами",
        ocr: {
          title: "Продвинутое Распознавание Текста",
          description: "Точное сканирование чеков на иврите с помощью передовой технологии OCR"
        },
        insights: {
          title: "Умная Аналитика",
          description: "Автоматический анализ расходов с рекомендациями для финансовой оптимизации"
        },
        questions: {
          title: "Естественные Вопросы",
          description: "Задавайте вопросы вроде 'Сколько я потратил на еду в этом месяце?' и получайте мгновенные ответы"
        },
        privacy: {
          title: "Приватность",
          description: "Ваши данные зашифрованы и защищены, только вы можете получить доступ к вашей финансовой информации"
        },
        accessibility: {
          title: "Удобно и Доступно",
          description: "Работает прямо в Telegram - не нужно скачивать другое приложение или регистрироваться"
        }
      },
      howItWorks: {
        title: "Как Это Работает?",
        steps: [
          {
            title: "Сфотографируйте Чек",
            description: "Просто сфотографируйте ваш чек через бота в Telegram"
          },
          {
            title: "Автоматическое Распознавание",
            description: "Бот автоматически определит и извлечет информацию из чека"
          },
          {
            title: "Задавайте Вопросы",
            description: "Задавайте вопросы о ваших расходах и получайте подробные ответы"
          }
        ]
      },
      examples: {
        title: "Примеры Вопросов, Которые Можно Задать",
        questions: [
          "Сколько я потратил на еду в этом месяце?",
          "Где самое дешевое место для покупки молока?",
          "Какой у меня средний чек за недельные покупки?",
          "В каком магазине я покупал больше всего в этом году?"
        ],
        cards: [
          "Сколько я потратил на еду в прошлом месяце?",
          "Где я покупал самое дешевое молоко?",
          "На какую категорию я потратил больше всего в этом году?",
          "Какой у меня средний недельный расход?",
          "Покажи мне все случаи, когда я покупал яблоки",
          "В каком магазине я экономлю больше всего денег?"
        ]
      },
      cta: {
        title: "Готовы Начать?",
        description: "Присоединяйтесь к тысячам пользователей, которые уже экономят время и деньги",
        button: "Начать Сейчас"
      },
      contact: {
        title: "Свяжитесь с Нами",
        description: "Есть вопросы или хотите поддержать проект? Мы здесь для вас",
        name: "Полное Имя",
        email: "Электронная Почта",
        message: "Сообщение",
        submit: "Отправить Сообщение",
        formTitle: "Отправить Сообщение",
        directEmail: "Прямая Почта",
        donateTitle: "Поддержать Проект", 
        donateDescription: "Помогите нам продолжать разрабатывать и улучшать бота для вас",
        messages: {
          success: "Сообщение отправлено!",
          successDesc: "Спасибо за ваше сообщение. Мы скоро свяжемся с вами.",
          error: "Ошибка",
          errorDesc: "Не удалось отправить сообщение. Пожалуйста, попробуйте еще раз.",
          fillFields: "Пожалуйста, заполните все поля",
          sending: "Отправка..."
        }
      },
      footer: {
        description: "Продвинутый Telegram бот для сканирования чеков и анализа расходов",
        copyright: "© 2025 Receipt Scanner Bot. Все права защищены.",
        legal: "Правовые Вопросы",
        terms: "Условия Использования",
        privacy: "Политика Конфиденциальности"
      },
      questionTitles: {
        time: "Вопросы о Времени",
        location: "Вопросы о Местоположении", 
        categories: "Вопросы о Категориях",
        statistics: "Статистические Вопросы",
        productSearch: "Поиск Товаров",
        comparisons: "Сравнения"
      },
      ctaFeatures: {
        free: "Полностью Бесплатно",
        secure: "Безопасно и Приватно",
        hebrew: "Полная Поддержка на Русском"
      }
    }
  };

  const currentContent = content[currentLanguage as keyof typeof content];

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // Contact form submission
  const contactMutation = useMutation({
    mutationFn: async (data: { name: string; email: string; message: string }) => {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      
      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.message || 'Failed to send message');
      }
      
      return response.json();
    },
    onSuccess: () => {
      toast({
        title: currentContent.contact.messages.success,
        description: currentContent.contact.messages.successDesc,
      });
      setContactForm({ name: "", email: "", message: "" });
    },
    onError: (error: Error) => {
      toast({
        title: currentContent.contact.messages.error,
        description: error.message || currentContent.contact.messages.errorDesc,
        variant: "destructive",
      });
    }
  });

  const handleContactSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!contactForm.name || !contactForm.email || !contactForm.message) {
      toast({
        title: currentContent.contact.messages.error,
        description: currentContent.contact.messages.fillFields,
        variant: "destructive",
      });
      return;
    }

    contactMutation.mutate(contactForm);
  };

  const handleInputChange = (field: string, value: string) => {
    setContactForm(prev => ({ ...prev, [field]: value }));
  };

  return (
    <div className="min-h-screen bg-neutral-50" dir={currentContent.direction}>
      {/* Navigation */}
      <nav className="bg-gray-300 shadow-sm border-b border-neutral-400 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center space-x-reverse space-x-2 sm:space-x-4">
              <button onClick={scrollToTop} className="flex items-center cursor-pointer">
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
              
              {/* Language Selector - moved to left side */}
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
                
                {/* Mobile Language Selector - more compact */}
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

      {/* Hero Section */}
      <section className="relative bg-gradient-to-br from-primary to-blue-700 text-white py-12 sm:py-16 md:py-20 lg:py-24 xl:py-32 overflow-hidden">
        <div className="absolute inset-0 opacity-20">
          <img 
            src="/images/tech_background.png"
            alt=""
            className="w-full h-full object-cover"
          />
        </div>
        <div className="relative z-10">
          <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">

            <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 xl:gap-16 items-center">
              <div className={`text-center ${currentContent.direction === 'rtl' ? 'lg:text-right' : 'lg:text-left'} order-2 lg:order-1`}>
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-black leading-tight mb-4 sm:mb-6 text-white drop-shadow-lg">
                  {currentContent.subtitle.split(' ').slice(0, 3).join(' ')}
                  <span className="text-orange-300 block font-black">{currentContent.subtitle.split(' ').slice(3).join(' ')}</span>
                </h1>
                <p className="text-lg sm:text-xl md:text-2xl lg:text-2xl xl:text-3xl text-white mb-6 sm:mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0 font-bold drop-shadow-md">
                  {currentContent.description}
                </p>
                
                <div className={`flex flex-col sm:flex-row gap-3 sm:gap-4 ${currentContent.direction === 'rtl' ? 'justify-center lg:justify-start' : 'justify-center lg:justify-start'} max-w-lg mx-auto lg:mx-0`}>
                  <Button 
                    size="lg" 
                    className="bg-secondary hover:bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg transition-all duration-200 transform hover:scale-105 flex-1 sm:w-48"
                    onClick={() => window.open('https://t.me/the_receipt_scanner_bot', '_blank', 'noopener,noreferrer')}
                  >
                    {currentContent.buttons.startBot}
                  </Button>
                  <Button 
                    variant="outline" 
                    size="lg" 
                    className="bg-white/10 hover:bg-white/20 text-white border-white/20 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg transition-all duration-200 flex-1 sm:w-48"
                    onClick={() => scrollToSection('how-it-works')}
                  >
                    {currentContent.buttons.learnMore}
                  </Button>
                </div>
              </div>
              
              <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
                <div className="rounded-2xl sm:rounded-3xl shadow-2xl mx-auto w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-sm xl:max-w-md bg-white p-4 sm:p-6">
                  <img 
                    src={hebrewReceiptImage}
                    alt="קבלה ישראלית אמיתית מסופרמרקט שופרסל"
                    className="w-full h-auto rounded-lg shadow-md"
                  />
                </div>
                
                <div className="absolute -top-4 sm:-top-6 -right-4 sm:-right-6 bg-secondary p-3 sm:p-4 rounded-full shadow-lg">
                  <Camera className="text-white text-xl sm:text-2xl" />
                </div>
                <div className="absolute -bottom-4 sm:-bottom-6 -left-4 sm:-left-6 bg-accent p-3 sm:p-4 rounded-full shadow-lg">
                  <TrendingUp className="text-white text-xl sm:text-2xl" />
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img 
            src="/images/Phone_scanning_Hebrew_receipt_779bfca8.png"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-800 mb-3 sm:mb-4">
              {currentContent.features.title}
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
              {currentContent.features.ocr.description}
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6 md:gap-8">
            <Card className="bg-neutral-50 hover:shadow-lg transition-all duration-300 hover:scale-105 xl:col-span-1">
              <CardContent className="p-4 sm:p-6 md:p-8 text-center h-full flex flex-col">
                <div className="bg-primary p-3 sm:p-4 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                  <Camera className="text-white text-lg sm:text-2xl" />
                </div>
                <h3 className={`text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4 ${currentLanguage === 'РУ' ? 'break-keep' : 'break-words hyphens-auto'}`}>{currentContent.features.ocr.title}</h3>
                <p className={`text-sm sm:text-base text-neutral-600 flex-grow ${currentLanguage === 'РУ' ? 'break-keep' : 'break-words'}`}>
                  {currentContent.features.ocr.description}
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-all duration-300 hover:scale-105 xl:col-span-1">
              <CardContent className="p-4 sm:p-6 md:p-8 text-center h-full flex flex-col">
                <div className="bg-secondary p-3 sm:p-4 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                  <Database className="text-white text-lg sm:text-2xl" />
                </div>
                <h3 className={`text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4 ${currentLanguage === 'РУ' ? 'break-keep' : 'break-words hyphens-auto'}`}>{currentContent.features.insights.title}</h3>
                <p className={`text-sm sm:text-base text-neutral-600 flex-grow ${currentLanguage === 'РУ' ? 'break-keep' : 'break-words'}`}>
                  {currentContent.features.insights.description}
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-all duration-300 hover:scale-105 xl:col-span-1">
              <CardContent className="p-4 sm:p-6 md:p-8 text-center h-full flex flex-col">
                <div className="bg-accent p-3 sm:p-4 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                  <MessageCircle className="text-white text-lg sm:text-2xl" />
                </div>
                <h3 className={`text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4 ${currentLanguage === 'РУ' ? 'break-keep' : 'break-words hyphens-auto'}`}>{currentContent.features.questions.title}</h3>
                <p className={`text-sm sm:text-base text-neutral-600 flex-grow ${currentLanguage === 'РУ' ? 'break-keep' : 'break-words'}`}>
                  {currentContent.features.questions.description}
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-all duration-300 hover:scale-105 xl:col-span-1">
              <CardContent className="p-4 sm:p-6 md:p-8 text-center h-full flex flex-col">
                <div className="bg-red-600 p-3 sm:p-4 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                  <Shield className="text-white text-lg sm:text-2xl" />
                </div>
                <h3 className={`text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4 ${currentLanguage === 'РУ' ? 'break-keep' : 'break-words hyphens-auto'}`}>{currentContent.features.privacy.title}</h3>
                <p className={`text-sm sm:text-base text-neutral-600 flex-grow ${currentLanguage === 'РУ' ? 'break-keep' : 'break-words'}`}>
                  {currentContent.features.privacy.description}
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-all duration-300 hover:scale-105 xl:col-span-1">
              <CardContent className="p-4 sm:p-6 md:p-8 text-center h-full flex flex-col">
                <div className="bg-indigo-600 p-3 sm:p-4 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                  <Smartphone className="text-white text-lg sm:text-2xl" />
                </div>
                <h3 className={`text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4 ${currentLanguage === 'РУ' ? 'break-keep' : 'break-words hyphens-auto'}`}>{currentContent.features.accessibility.title}</h3>
                <p className={`text-sm sm:text-base text-neutral-600 flex-grow ${currentLanguage === 'РУ' ? 'break-keep' : 'break-words'}`}>
                  {currentContent.features.accessibility.description}
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-neutral-100 overflow-hidden">
        <div className="absolute inset-0 opacity-10">
          <img 
            src="/images/Hebrew_text_recognition_processing_55f28445.png"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-800 mb-3 sm:mb-4">
              {currentContent.howItWorks.title}
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-600">
              {currentContent.howItWorks.steps[0].description}
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
            <div className="text-center">
              <div className="relative mb-6 sm:mb-8">
                <div className="bg-primary text-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto">
                  1
                </div>
                <div className={`hidden lg:block absolute top-8 sm:top-10 text-primary ${currentContent.direction === 'rtl' ? '-left-8 sm:-left-12' : '-right-8 sm:-right-12'}`}>
                  {currentContent.direction === 'rtl' ? 
                    <ArrowLeft className="text-2xl sm:text-3xl" /> : 
                    <ArrowLeft className="text-2xl sm:text-3xl transform rotate-180" />
                  }
                </div>
              </div>
              <img 
                src={modernPhoneScanningImage} 
                alt="סריקת קבלה עברית עם הטלפון" 
                className="rounded-lg sm:rounded-xl shadow-lg mx-auto mb-4 sm:mb-6 w-full max-w-xs sm:max-w-sm"
              />
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4">{currentContent.howItWorks.steps[0].title}</h3>
              <p className="text-sm sm:text-base text-neutral-600">
                {currentContent.howItWorks.steps[0].description}
              </p>
            </div>
            
            <div className="text-center">
              <div className="relative mb-6 sm:mb-8">
                <div className="bg-secondary text-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto">
                  2
                </div>
                <div className={`hidden lg:block absolute top-8 sm:top-10 text-secondary ${currentContent.direction === 'rtl' ? '-left-8 sm:-left-12' : '-right-8 sm:-right-12'}`}>
                  {currentContent.direction === 'rtl' ? 
                    <ArrowLeft className="text-2xl sm:text-3xl" /> : 
                    <ArrowLeft className="text-2xl sm:text-3xl transform rotate-180" />
                  }
                </div>
              </div>
              <img 
                src={aiProcessingImage} 
                alt="עיבוד וזיהוי טקסט עברי" 
                className="rounded-lg sm:rounded-xl shadow-lg mx-auto mb-4 sm:mb-6 w-full max-w-xs sm:max-w-sm"
              />
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4">{currentContent.howItWorks.steps[1].title}</h3>
              <p className="text-sm sm:text-base text-neutral-600">
                {currentContent.howItWorks.steps[1].description}
              </p>
            </div>
            
            <div className="text-center">
              <div className="relative mb-6 sm:mb-8">
                <div className="bg-accent text-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto">
                  3
                </div>
              </div>
              <img 
                src={telegramChatImage} 
                alt="ממשק טלגרם עברי לשאלות ותשובות" 
                className="rounded-lg sm:rounded-xl shadow-lg mx-auto mb-4 sm:mb-6 w-full max-w-xs sm:max-w-sm"
              />
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4">{currentContent.howItWorks.steps[2].title}</h3>
              <p className="text-sm sm:text-base text-neutral-600">
                {currentContent.howItWorks.steps[2].description}
              </p>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Examples Section */}
      <section id="examples" className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-white overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img 
            src="/images/Hebrew_Telegram_chat_interface_4f170f70.png"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative z-10">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-800 mb-3 sm:mb-4">
              {currentContent.examples.title}
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-600">
              {currentContent.direction === 'rtl' ? 'הבוט יכול לענות על מגוון רחב של שאלות על ההוצאות שלך' : (currentContent.direction === 'ltr' && currentLanguage === 'РУ' ? 'Бот может отвечать на широкий спектр вопросов о ваших расходах' : 'The bot can answer a wide range of questions about your expenses')}
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
            <Card className="bg-blue-50 border border-blue-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <MessageCircle className={`text-primary text-lg sm:text-xl mt-1 flex-shrink-0 ${currentContent.direction === 'rtl' ? 'ml-2 sm:ml-3' : 'mr-2 sm:mr-3'}`} />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base leading-tight break-words">{currentContent.questionTitles.time}</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed break-words">"{currentContent.examples.cards[0]}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-green-50 border border-green-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <MapPin className={`text-secondary text-lg sm:text-xl mt-1 flex-shrink-0 ${currentContent.direction === 'rtl' ? 'ml-2 sm:ml-3' : 'mr-2 sm:mr-3'}`} />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base leading-tight break-words">{currentContent.questionTitles.location}</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed break-words">"{currentContent.examples.cards[1]}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-yellow-50 border border-yellow-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <Tags className={`text-accent text-lg sm:text-xl mt-1 flex-shrink-0 ${currentContent.direction === 'rtl' ? 'ml-2 sm:ml-3' : 'mr-2 sm:mr-3'}`} />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base leading-tight break-words">{currentContent.questionTitles.categories}</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed break-words">"{currentContent.examples.cards[2]}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-purple-50 border border-purple-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <TrendingUp className={`text-purple-600 text-lg sm:text-xl mt-1 flex-shrink-0 ${currentContent.direction === 'rtl' ? 'ml-2 sm:ml-3' : 'mr-2 sm:mr-3'}`} />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base leading-tight break-words">{currentContent.questionTitles.statistics}</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed break-words">"{currentContent.examples.cards[3]}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-red-50 border border-red-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <Search className={`text-red-600 text-lg sm:text-xl mt-1 flex-shrink-0 ${currentContent.direction === 'rtl' ? 'ml-2 sm:ml-3' : 'mr-2 sm:mr-3'}`} />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base leading-tight break-words">{currentContent.questionTitles.productSearch}</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed break-words">"{currentContent.examples.cards[4]}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-indigo-50 border border-indigo-200 hover:shadow-md transition-shadow">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <Scale className={`text-indigo-600 text-lg sm:text-xl mt-1 flex-shrink-0 ${currentContent.direction === 'rtl' ? 'ml-2 sm:ml-3' : 'mr-2 sm:mr-3'}`} />
                  <div className="min-w-0 flex-1">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base leading-tight break-words">{currentContent.questionTitles.comparisons}</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed break-words">"{currentContent.examples.cards[5]}"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-primary to-blue-700 text-white overflow-hidden">
        <div className="absolute inset-0 opacity-15">
          <img 
            src="/images/tech_background.png"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative z-10">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            {currentContent.cta.title}
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-blue-100 mb-6 sm:mb-8 leading-relaxed">
            {currentContent.cta.description}
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center items-center max-w-lg mx-auto">
            <Button 
              size="lg" 
              className="bg-secondary hover:bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg transition-all duration-200 transform hover:scale-105 w-full sm:w-60"
              onClick={() => window.open('https://t.me/the_receipt_scanner_bot', '_blank', 'noopener,noreferrer')}
            >
              <Smartphone className={`w-5 h-5 sm:w-6 sm:h-6 ${currentContent.direction === 'rtl' ? 'ml-2' : 'mr-2'}`} />
              {currentContent.cta.button}
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg transition-all duration-200 w-full sm:w-60"
              onClick={() => scrollToSection('contact')}
            >
              {currentContent.nav.contact}
            </Button>
          </div>
          
          <div className="mt-8 sm:mt-10 md:mt-12 flex flex-col sm:flex-row sm:flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 text-blue-100">
            <div className="flex items-center text-sm sm:text-base">
              <CheckCircle className={`w-5 h-5 sm:w-6 sm:h-6 ${currentContent.direction === 'rtl' ? 'ml-2' : 'mr-2'}`} />
              <span>{currentContent.ctaFeatures.free}</span>
            </div>
            <div className="flex items-center text-sm sm:text-base">
              <Shield className={`w-5 h-5 sm:w-6 sm:h-6 ${currentContent.direction === 'rtl' ? 'ml-2' : 'mr-2'}`} />
              <span>{currentContent.ctaFeatures.secure}</span>
            </div>
            <div className="flex items-center text-sm sm:text-base">
              <MessageCircle className={`w-5 h-5 sm:w-6 sm:h-6 ${currentContent.direction === 'rtl' ? 'ml-2' : 'mr-2'}`} />
              <span>{currentContent.ctaFeatures.hebrew}</span>
            </div>
          </div>
        </div>
        </div>
      </section>

      {/* Contact & Donate Section */}
      <section id="contact" className="relative py-12 sm:py-16 md:py-20 lg:py-24 bg-neutral-100 overflow-hidden">
        <div className="absolute inset-0 opacity-5">
          <img 
            src="/images/tech_background.png"
            alt=""
            className="w-full h-full object-cover object-center"
          />
        </div>
        <div className="relative z-10">
        <div className="max-w-6xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-800 mb-3 sm:mb-4">
              {currentContent.contact.title}
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-600">
              {currentContent.contact.description}
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
            {/* Contact Section - Shows first on mobile, left on desktop */}
            <div className="order-1">
              <Card className="shadow-lg">
                <CardContent className="p-4 sm:p-6 md:p-8">
                  <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-4 sm:mb-6">{currentContent.contact.formTitle}</h3>
                  <form onSubmit={handleContactSubmit} className="space-y-3 sm:space-y-4">
                    <div>
                      <Label className={`block text-sm font-medium text-neutral-700 mb-2 ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.contact.name}</Label>
                      <Input 
                        value={contactForm.name}
                        onChange={(e) => handleInputChange('name', e.target.value)}
                        placeholder={currentContent.contact.name} 
                        className={`text-sm sm:text-base ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`} 
                        required
                      />
                    </div>
                    <div>
                      <Label className={`block text-sm font-medium text-neutral-700 mb-2 ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.contact.email}</Label>
                      <Input 
                        type="email" 
                        value={contactForm.email}
                        onChange={(e) => handleInputChange('email', e.target.value)}
                        placeholder="your@email.com" 
                        className={`text-sm sm:text-base ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`} 
                        required
                      />
                    </div>
                    <div>
                      <Label className={`block text-sm font-medium text-neutral-700 mb-2 ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`}>{currentContent.contact.message}</Label>
                      <Textarea 
                        rows={4} 
                        value={contactForm.message}
                        onChange={(e) => handleInputChange('message', e.target.value)}
                        placeholder={currentContent.contact.message} 
                        className={`text-sm sm:text-base resize-none ${currentContent.direction === 'rtl' ? 'text-right' : 'text-left'}`} 
                        required
                      />
                    </div>
                    <Button 
                      type="submit" 
                      disabled={contactMutation.isPending}
                      className="w-full text-sm sm:text-base py-2 sm:py-3"
                    >
                      {contactMutation.isPending ? currentContent.contact.messages.sending : currentContent.contact.submit}
                    </Button>
                  </form>
                  
                  {/* Email contact below the form */}
                  <div className="mt-6 pt-6 border-t border-neutral-200">
                    <div className="flex items-center">
                      <Mail className={`text-secondary text-xl sm:text-2xl flex-shrink-0 ${currentContent.direction === 'rtl' ? 'ml-2 sm:ml-3' : 'mr-2 sm:mr-3'}`} />
                      <div className="min-w-0">
                        <h4 className="font-semibold text-neutral-800 text-sm sm:text-base">{currentContent.contact.directEmail}</h4>
                        <p className="text-neutral-600 text-xs sm:text-sm break-all">info@receiptscannerbot.com</p>
                      </div>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
            
            {/* Donate Section - Shows second on mobile, right on desktop */}
            <div id="donate" className="order-2">
              <div className="mb-6">
                <h3 className="text-xl sm:text-2xl font-bold text-neutral-800 mb-2">{currentContent.contact.donateTitle}</h3>
                <p className="text-neutral-600">
                  {currentContent.contact.donateDescription}
                </p>
              </div>
              <DonateButton language={currentLanguage} />
            </div>
          </div>
        </div>
        </div>
      </section>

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
