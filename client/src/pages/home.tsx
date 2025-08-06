import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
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
  X
} from "lucide-react";

export default function Home() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen bg-neutral-50">
      {/* Navigation */}
      <nav className="bg-white shadow-sm border-b border-neutral-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="flex justify-between items-center h-14 sm:h-16">
            <div className="flex items-center space-x-reverse space-x-2 sm:space-x-4">
              <div className="flex items-center">
                <Receipt className="text-primary text-xl sm:text-2xl ml-1 sm:ml-2" />
                <span className="text-lg sm:text-xl font-bold text-neutral-800 truncate">בוט סריקת קבלות</span>
              </div>
            </div>
            
            <div className="hidden lg:flex items-center space-x-reverse space-x-6 xl:space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-sm xl:text-base text-neutral-600 hover:text-primary transition-colors px-3 py-2 rounded-md hover:bg-neutral-50">תכונות</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-sm xl:text-base text-neutral-600 hover:text-primary transition-colors px-3 py-2 rounded-md hover:bg-neutral-50">איך זה עובד</button>
              <button onClick={() => scrollToSection('examples')} className="text-sm xl:text-base text-neutral-600 hover:text-primary transition-colors px-3 py-2 rounded-md hover:bg-neutral-50">דוגמאות</button>
              <button onClick={() => scrollToSection('contact')} className="text-sm xl:text-base text-neutral-600 hover:text-primary transition-colors px-3 py-2 rounded-md hover:bg-neutral-50">צור קשר</button>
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
            <div className="lg:hidden py-3 sm:py-4 border-t border-neutral-200 bg-white">
              <div className="flex flex-col space-y-2 sm:space-y-3">
                <button onClick={() => scrollToSection('features')} className="text-right text-neutral-600 hover:text-primary transition-colors py-2 px-3 rounded-md hover:bg-neutral-50">תכונות</button>
                <button onClick={() => scrollToSection('how-it-works')} className="text-right text-neutral-600 hover:text-primary transition-colors py-2 px-3 rounded-md hover:bg-neutral-50">איך זה עובד</button>
                <button onClick={() => scrollToSection('examples')} className="text-right text-neutral-600 hover:text-primary transition-colors py-2 px-3 rounded-md hover:bg-neutral-50">דוגמאות</button>
                <button onClick={() => scrollToSection('contact')} className="text-right text-neutral-600 hover:text-primary transition-colors py-2 px-3 rounded-md hover:bg-neutral-50">צור קשר</button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-white py-12 sm:py-16 md:py-20 lg:py-24 xl:py-32">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-8 md:gap-10 lg:gap-12 xl:gap-16 items-center">
            <div className="text-center lg:text-right order-2 lg:order-1">
              <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 sm:mb-6">
                תובנות חכמות על
                <span className="text-blue-200 block">ההוצאות שלך</span>
              </h1>
              <p className="text-lg sm:text-xl md:text-2xl lg:text-2xl xl:text-3xl text-blue-100 mb-6 sm:mb-8 leading-relaxed max-w-2xl mx-auto lg:mx-0">
                סרוק קבלות עם המצלמה, קבל ניתוח מפורט ושאל שאלות חכמות על ההוצאות שלך
              </p>
              
              <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center lg:justify-start max-w-md mx-auto lg:mx-0">
                <Button size="lg" className="bg-secondary hover:bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg transition-all duration-200 transform hover:scale-105">
                  <Smartphone className="ml-2 w-5 h-5 sm:w-6 sm:h-6" />
                  התחל עכשיו בטלגרם
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="bg-white/10 hover:bg-white/20 text-white border-white/20 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg transition-all duration-200"
                  onClick={() => scrollToSection('how-it-works')}
                >
                  איך זה עובד?
                </Button>
              </div>
            </div>
            
            <div className="relative order-1 lg:order-2 flex justify-center lg:justify-end">
              <div className="rounded-2xl sm:rounded-3xl shadow-2xl mx-auto w-full max-w-xs sm:max-w-sm md:max-w-md lg:max-w-sm xl:max-w-md bg-white p-4 sm:p-6">
                <svg
                  viewBox="0 0 300 400"
                  className="w-full h-auto"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Phone Frame */}
                  <rect x="20" y="20" width="260" height="360" rx="25" fill="#1f2937" stroke="#374151" strokeWidth="2"/>
                  <rect x="35" y="45" width="230" height="310" rx="15" fill="#f8fafc"/>
                  
                  {/* Phone Screen Content */}
                  <rect x="45" y="55" width="210" height="40" rx="5" fill="#3b82f6"/>
                  <text x="150" y="78" textAnchor="middle" fill="white" fontSize="12" fontFamily="system-ui">בוט סריקת קבלות</text>
                  
                  {/* Receipt Image Area */}
                  <rect x="60" y="110" width="180" height="120" rx="10" fill="#e2e8f0" stroke="#cbd5e1" strokeWidth="1"/>
                  
                  {/* Receipt Content */}
                  <rect x="70" y="120" width="160" height="100" rx="5" fill="white"/>
                  <text x="75" y="135" fill="#1f2937" fontSize="8" fontFamily="system-ui">סופר דילי</text>
                  <text x="75" y="145" fill="#6b7280" fontSize="6" fontFamily="system-ui">רח׳ הרצל 15, תל אביב</text>
                  
                  {/* Receipt Items */}
                  <text x="75" y="160" fill="#374151" fontSize="7" fontFamily="system-ui">חלב 3% - 1 ליטר</text>
                  <text x="210" y="160" fill="#374151" fontSize="7" fontFamily="system-ui" textAnchor="end">₪5.90</text>
                  
                  <text x="75" y="170" fill="#374151" fontSize="7" fontFamily="system-ui">לחם פיתה</text>
                  <text x="210" y="170" fill="#374151" fontSize="7" fontFamily="system-ui" textAnchor="end">₪4.50</text>
                  
                  <text x="75" y="180" fill="#374151" fontSize="7" fontFamily="system-ui">עגבניות - 1 ק״ג</text>
                  <text x="210" y="180" fill="#374151" fontSize="7" fontFamily="system-ui" textAnchor="end">₪8.90</text>
                  
                  <line x1="75" y1="190" x2="210" y2="190" stroke="#e5e7eb"/>
                  <text x="75" y="205" fill="#1f2937" fontSize="8" fontFamily="system-ui" fontWeight="bold">סה״כ:</text>
                  <text x="210" y="205" fill="#1f2937" fontSize="8" fontFamily="system-ui" fontWeight="bold" textAnchor="end">₪19.30</text>
                  
                  {/* Scanning Animation Lines */}
                  <g opacity="0.7">
                    <line x1="60" y1="130" x2="240" y2="130" stroke="#10b981" strokeWidth="2">
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" repeatCount="indefinite"/>
                    </line>
                    <line x1="60" y1="150" x2="240" y2="150" stroke="#10b981" strokeWidth="2">
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" begin="0.3s" repeatCount="indefinite"/>
                    </line>
                    <line x1="60" y1="170" x2="240" y2="170" stroke="#10b981" strokeWidth="2">
                      <animate attributeName="opacity" values="0.3;1;0.3" dur="2s" begin="0.6s" repeatCount="indefinite"/>
                    </line>
                  </g>
                  
                  {/* Recognition Status */}
                  <rect x="50" y="240" width="200" height="30" rx="15" fill="#10b981"/>
                  <text x="150" y="258" textAnchor="middle" fill="white" fontSize="10" fontFamily="system-ui">✓ הקבלה זוהתה בהצלחה</text>
                  
                  {/* Chat Messages */}
                  <rect x="50" y="280" width="140" height="25" rx="12" fill="#e5e7eb"/>
                  <text x="60" y="295" fill="#374151" fontSize="8" fontFamily="system-ui">כמה הוצאתי על מזון השבוע?</text>
                  
                  <rect x="110" y="310" width="140" height="25" rx="12" fill="#3b82f6"/>
                  <text x="120" y="325" fill="white" fontSize="8" fontFamily="system-ui">השבוע הוצאת ₪156 על מזון</text>
                </svg>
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
      </section>

      {/* Features Section */}
      <section id="features" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-800 mb-3 sm:mb-4">
              למה לבחור בבוט שלנו?
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-600 max-w-4xl mx-auto leading-relaxed">
              טכנולוגיה מתקדמת של זיהוי טקסט ובינה מלאכותית למתן תובנות מדויקות על ההוצאות שלך
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-4 sm:gap-6 md:gap-8">
            <Card className="bg-neutral-50 hover:shadow-lg transition-all duration-300 hover:scale-105 xl:col-span-1">
              <CardContent className="p-4 sm:p-6 md:p-8 text-center h-full flex flex-col">
                <div className="bg-primary p-3 sm:p-4 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                  <Camera className="text-white text-lg sm:text-2xl" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4">סריקה מהירה ומדויקת</h3>
                <p className="text-sm sm:text-base text-neutral-600 flex-grow">
                  צלם את הקבלה והבוט יזהה אוטומטית את כל הפרטים: מוצרים, מחירים, תאריך ומיקום החנות
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-all duration-300 hover:scale-105 xl:col-span-1">
              <CardContent className="p-4 sm:p-6 md:p-8 text-center h-full flex flex-col">
                <div className="bg-secondary p-3 sm:p-4 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                  <Database className="text-white text-lg sm:text-2xl" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4">שמירה חכמה של נתונים</h3>
                <p className="text-sm sm:text-base text-neutral-600 flex-grow">
                  כל הקבלות נשמרות בצורה מאורגנת ונגישה, עם קטגוריזציה אוטומטית של מוצרים והוצאות
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-all duration-300 hover:scale-105 xl:col-span-1">
              <CardContent className="p-4 sm:p-6 md:p-8 text-center h-full flex flex-col">
                <div className="bg-accent p-3 sm:p-4 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                  <MessageCircle className="text-white text-lg sm:text-2xl" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4">שאלות בשפה טבעית</h3>
                <p className="text-sm sm:text-base text-neutral-600 flex-grow">
                  שאל את הבוט כל שאלה על ההוצאות שלך בעברית והוא יענה על סמך הנתונים שנאספו
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-all duration-300 hover:scale-105 xl:col-span-1">
              <CardContent className="p-4 sm:p-6 md:p-8 text-center h-full flex flex-col">
                <div className="bg-red-600 p-3 sm:p-4 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                  <Shield className="text-white text-lg sm:text-2xl" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4">פרטיות ואבטחה</h3>
                <p className="text-sm sm:text-base text-neutral-600 flex-grow">
                  הנתונים שלך מוצפנים ומאובטחים, רק אתה יכול לגשת למידע הפיננסי שלך
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-all duration-300 hover:scale-105 xl:col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-1">
              <CardContent className="p-4 sm:p-6 md:p-8 text-center h-full flex flex-col">
                <div className="bg-indigo-600 p-3 sm:p-4 rounded-full w-12 h-12 sm:w-16 sm:h-16 mx-auto mb-4 sm:mb-6 flex items-center justify-center">
                  <Smartphone className="text-white text-lg sm:text-2xl" />
                </div>
                <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4">נוח ונגיש</h3>
                <p className="text-sm sm:text-base text-neutral-600 flex-grow">
                  עובד ישירות בטלגרם - אין צורך להוריד אפליקציה נוספת או להירשם
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-800 mb-3 sm:mb-4">
              איך זה עובד?
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-600">
              תהליך פשוט בשלושה שלבים לקבלת תובנות על ההוצאות שלך
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 sm:gap-8 md:gap-10 lg:gap-12">
            <div className="text-center">
              <div className="relative mb-6 sm:mb-8">
                <div className="bg-primary text-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto">
                  1
                </div>
                <div className="hidden lg:block absolute top-8 sm:top-10 -left-8 sm:-left-12 text-primary">
                  <ArrowLeft className="text-2xl sm:text-3xl" />
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Taking photo of receipt" 
                className="rounded-lg sm:rounded-xl shadow-lg mx-auto mb-4 sm:mb-6 w-full max-w-xs sm:max-w-sm"
              />
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4">צלם את הקבלה</h3>
              <p className="text-sm sm:text-base text-neutral-600">
                פתח את הבוט בטלגרם וצלם את הקבלה עם המצלמה או שלח תמונה קיימת
              </p>
            </div>
            
            <div className="text-center">
              <div className="relative mb-6 sm:mb-8">
                <div className="bg-secondary text-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto">
                  2
                </div>
                <div className="hidden lg:block absolute top-8 sm:top-10 -left-8 sm:-left-12 text-secondary">
                  <ArrowLeft className="text-2xl sm:text-3xl" />
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="AI processing receipt data" 
                className="rounded-lg sm:rounded-xl shadow-lg mx-auto mb-4 sm:mb-6 w-full max-w-xs sm:max-w-sm"
              />
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4">הבוט מזהה ושומר</h3>
              <p className="text-sm sm:text-base text-neutral-600">
                הבוט מזהה את כל הפרטים מהקבלה ושומר אותם בבסיס הנתונים האישי שלך
              </p>
            </div>
            
            <div className="text-center">
              <div className="relative mb-6 sm:mb-8">
                <div className="bg-accent text-white w-16 h-16 sm:w-20 sm:h-20 rounded-full flex items-center justify-center text-xl sm:text-2xl font-bold mx-auto">
                  3
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Getting insights from data" 
                className="rounded-lg sm:rounded-xl shadow-lg mx-auto mb-4 sm:mb-6 w-full max-w-xs sm:max-w-sm"
              />
              <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-3 sm:mb-4">שאל וקבל תובנות</h3>
              <p className="text-sm sm:text-base text-neutral-600">
                שאל את הבוט שאלות על ההוצאות שלך וקבל תשובות מפורטות ומדויקות
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section id="examples" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-10 sm:mb-12 md:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-800 mb-3 sm:mb-4">
              דוגמאות לשאלות שתוכל לשאול
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-600">
              הבוט יכול לענות על מגוון רחב של שאלות על ההוצאות שלך
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 sm:gap-6">
            <Card className="bg-blue-50 border border-blue-200 hover:shadow-md transition-shadow xl:col-span-1">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <MessageCircle className="text-primary text-lg sm:text-xl ml-2 sm:ml-3 mt-1 flex-shrink-0" />
                  <div className="min-w-0">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base">שאלות על זמן</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">"כמה הוצאתי על מזון בחודש הקודם?"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-green-50 border border-green-200 hover:shadow-md transition-shadow xl:col-span-1">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <MapPin className="text-secondary text-lg sm:text-xl ml-2 sm:ml-3 mt-1 flex-shrink-0" />
                  <div className="min-w-0">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base">שאלות על מיקום</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">"איפה החלב הכי זול שקניתי?"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-yellow-50 border border-yellow-200 hover:shadow-md transition-shadow xl:col-span-1">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <Tags className="text-accent text-lg sm:text-xl ml-2 sm:ml-3 mt-1 flex-shrink-0" />
                  <div className="min-w-0">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base">שאלות על קטגוריות</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">"מה הקטגוריה שהוצאתי עליה הכי הרבה השנה?"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-purple-50 border border-purple-200 hover:shadow-md transition-shadow xl:col-span-1">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <TrendingUp className="text-purple-600 text-lg sm:text-xl ml-2 sm:ml-3 mt-1 flex-shrink-0" />
                  <div className="min-w-0">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base">שאלות סטטיסטיות</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">"מה הממוצע השבועי של ההוצאות שלי?"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-red-50 border border-red-200 hover:shadow-md transition-shadow xl:col-span-1">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <Search className="text-red-600 text-lg sm:text-xl ml-2 sm:ml-3 mt-1 flex-shrink-0" />
                  <div className="min-w-0">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base">חיפוש מוצרים</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">"הראה לי את כל הפעמים שקניתי תפוחים"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-indigo-50 border border-indigo-200 hover:shadow-md transition-shadow xl:col-span-1 sm:col-span-2 lg:col-span-3 xl:col-span-1">
              <CardContent className="p-4 sm:p-6">
                <div className="flex items-start mb-2 sm:mb-4">
                  <Scale className="text-indigo-600 text-lg sm:text-xl ml-2 sm:ml-3 mt-1 flex-shrink-0" />
                  <div className="min-w-0">
                    <h4 className="font-semibold text-neutral-800 mb-1 sm:mb-2 text-sm sm:text-base">השוואות</h4>
                    <p className="text-neutral-600 text-xs sm:text-sm leading-relaxed">"באיזה חנות אני חוסך הכי הרבה כסף?"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-12 sm:py-16 md:py-20 lg:py-24 bg-gradient-to-br from-primary to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold mb-4 sm:mb-6">
            מוכן להתחיל לחסוך ולהכיר את ההוצאות שלך?
          </h2>
          <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-blue-100 mb-6 sm:mb-8 leading-relaxed">
            הצטרף לאלפי משתמשים שכבר משתמשים בבוט שלנו לניהול חכם של ההוצאות
          </p>
          
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 justify-center max-w-md mx-auto">
            <Button size="lg" className="bg-secondary hover:bg-green-600 text-white px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg transition-all duration-200 transform hover:scale-105">
              <Smartphone className="ml-2 w-5 h-5 sm:w-6 sm:h-6" />
              פתח את הבוט בטלגרם
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 px-6 sm:px-8 py-3 sm:py-4 text-base sm:text-lg transition-all duration-200"
              onClick={() => scrollToSection('contact')}
            >
              יש לך שאלות? צור קשר
            </Button>
          </div>
          
          <div className="mt-8 sm:mt-10 md:mt-12 flex flex-col sm:flex-row sm:flex-wrap justify-center items-center gap-4 sm:gap-6 md:gap-8 text-blue-100">
            <div className="flex items-center text-sm sm:text-base">
              <CheckCircle className="ml-2 w-5 h-5 sm:w-6 sm:h-6" />
              <span>בחינם לחלוטין</span>
            </div>
            <div className="flex items-center text-sm sm:text-base">
              <Shield className="ml-2 w-5 h-5 sm:w-6 sm:h-6" />
              <span>מאובטח ופרטי</span>
            </div>
            <div className="flex items-center text-sm sm:text-base">
              <MessageCircle className="ml-2 w-5 h-5 sm:w-6 sm:h-6" />
              <span>תמיכה מלאה בעברית</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-12 sm:py-16 md:py-20 lg:py-24 bg-neutral-100">
        <div className="max-w-4xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="text-center mb-8 sm:mb-10 md:mb-12">
            <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-bold text-neutral-800 mb-3 sm:mb-4">
              צור קשר
            </h2>
            <p className="text-base sm:text-lg md:text-xl lg:text-2xl text-neutral-600">
              יש לך שאלות או זקוק לעזרה? אנחנו כאן בשבילך
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
            <Card className="shadow-lg">
              <CardContent className="p-4 sm:p-6 md:p-8">
                <h3 className="text-lg sm:text-xl font-semibold text-neutral-800 mb-4 sm:mb-6">שלח לנו הודעה</h3>
                <form className="space-y-3 sm:space-y-4">
                  <div>
                    <Label className="block text-sm font-medium text-neutral-700 mb-2">שם מלא</Label>
                    <Input placeholder="השם שלך" className="text-sm sm:text-base" />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium text-neutral-700 mb-2">אימייל</Label>
                    <Input type="email" placeholder="your@email.com" className="text-sm sm:text-base" />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium text-neutral-700 mb-2">הודעה</Label>
                    <Textarea rows={4} placeholder="איך נוכל לעזור לך?" className="text-sm sm:text-base resize-none" />
                  </div>
                  <Button type="submit" className="w-full text-sm sm:text-base py-2 sm:py-3">
                    שלח הודעה
                  </Button>
                </form>
              </CardContent>
            </Card>
            
            <div className="space-y-4 sm:space-y-6 lg:space-y-8">
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center">
                    <Smartphone className="text-primary text-xl sm:text-2xl ml-2 sm:ml-3 flex-shrink-0" />
                    <div className="min-w-0">
                      <h4 className="font-semibold text-neutral-800 text-sm sm:text-base">טלגרם</h4>
                      <p className="text-neutral-600 text-xs sm:text-sm">@ReceiptScanBot</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center">
                    <Mail className="text-secondary text-xl sm:text-2xl ml-2 sm:ml-3 flex-shrink-0" />
                    <div className="min-w-0">
                      <h4 className="font-semibold text-neutral-800 text-sm sm:text-base">אימייל</h4>
                      <p className="text-neutral-600 text-xs sm:text-sm break-all">support@receiptscan.bot</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card className="hover:shadow-md transition-shadow">
                <CardContent className="p-4 sm:p-6">
                  <div className="flex items-center">
                    <Clock className="text-accent text-xl sm:text-2xl ml-2 sm:ml-3 flex-shrink-0" />
                    <div className="min-w-0">
                      <h4 className="font-semibold text-neutral-800 text-sm sm:text-base">זמני תמיכה</h4>
                      <p className="text-neutral-600 text-xs sm:text-sm">ראשון-חמישי 9:00-18:00</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-800 text-white py-8 sm:py-10 md:py-12">
        <div className="max-w-7xl mx-auto px-3 sm:px-4 md:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 sm:gap-8">
            <div className="sm:col-span-2 lg:col-span-2">
              <div className="flex items-center mb-3 sm:mb-4">
                <Receipt className="text-primary text-xl sm:text-2xl ml-2 flex-shrink-0" />
                <span className="text-lg sm:text-xl font-bold">בוט סריקת קבלות</span>
              </div>
              <p className="text-neutral-300 mb-4 leading-relaxed text-sm sm:text-base">
                הבוט החכם לסריקת קבלות ומתן תובנות על ההוצאות. פשוט, מהיר ומאובטח.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">קישורים מהירים</h4>
              <ul className="space-y-1 sm:space-y-2 text-neutral-300 text-sm sm:text-base">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors text-right w-full">תכונות</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-white transition-colors text-right w-full">איך זה עובד</button></li>
                <li><button onClick={() => scrollToSection('examples')} className="hover:text-white transition-colors text-right w-full">דוגמאות</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors text-right w-full">צור קשר</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-3 sm:mb-4 text-sm sm:text-base">משפטי</h4>
              <ul className="space-y-1 sm:space-y-2 text-neutral-300 text-sm sm:text-base">
                <li><a href="#" className="hover:text-white transition-colors">תנאי שימוש</a></li>
                <li><a href="#" className="hover:text-white transition-colors">מדיניות פרטיות</a></li>
                <li><a href="#" className="hover:text-white transition-colors">אבטחת מידע</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-neutral-700 mt-6 sm:mt-8 pt-6 sm:pt-8 text-center text-neutral-400">
            <p className="text-xs sm:text-sm">&copy; 2024 בוט סריקת קבלות. כל הזכויות שמורות.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
