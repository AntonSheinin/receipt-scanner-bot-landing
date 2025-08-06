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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center space-x-reverse space-x-4">
              <div className="flex items-center">
                <Receipt className="text-primary text-2xl ml-2" />
                <span className="text-xl font-bold text-neutral-800">בוט סריקת קבלות</span>
              </div>
            </div>
            
            <div className="hidden md:flex items-center space-x-reverse space-x-8">
              <button onClick={() => scrollToSection('features')} className="text-neutral-600 hover:text-primary transition-colors">תכונות</button>
              <button onClick={() => scrollToSection('how-it-works')} className="text-neutral-600 hover:text-primary transition-colors">איך זה עובד</button>
              <button onClick={() => scrollToSection('examples')} className="text-neutral-600 hover:text-primary transition-colors">דוגמאות</button>
              <button onClick={() => scrollToSection('contact')} className="text-neutral-600 hover:text-primary transition-colors">צור קשר</button>
            </div>
            
            <Button
              variant="ghost"
              size="sm"
              className="md:hidden"
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            >
              {mobileMenuOpen ? <X /> : <Menu />}
            </Button>
          </div>
          
          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="md:hidden py-4 border-t border-neutral-200">
              <div className="flex flex-col space-y-4">
                <button onClick={() => scrollToSection('features')} className="text-right text-neutral-600 hover:text-primary transition-colors">תכונות</button>
                <button onClick={() => scrollToSection('how-it-works')} className="text-right text-neutral-600 hover:text-primary transition-colors">איך זה עובד</button>
                <button onClick={() => scrollToSection('examples')} className="text-right text-neutral-600 hover:text-primary transition-colors">דוגמאות</button>
                <button onClick={() => scrollToSection('contact')} className="text-right text-neutral-600 hover:text-primary transition-colors">צור קשר</button>
              </div>
            </div>
          )}
        </div>
      </nav>

      {/* Hero Section */}
      <section className="bg-gradient-to-br from-primary to-blue-700 text-white py-20 lg:py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <div className="text-center lg:text-right">
              <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight mb-6">
                תובנות חכמות על
                <span className="text-blue-200 block">ההוצאות שלך</span>
              </h1>
              <p className="text-xl md:text-2xl text-blue-100 mb-8 leading-relaxed">
                סרוק קבלות עם המצלמה, קבל ניתוח מפורט ושאל שאלות חכמות על ההוצאות שלך
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Button size="lg" className="bg-secondary hover:bg-green-600 text-white px-8 py-4 text-lg">
                  <Smartphone className="ml-2" />
                  התחל עכשיו בטלגרם
                </Button>
                <Button 
                  variant="outline" 
                  size="lg" 
                  className="bg-white/10 hover:bg-white/20 text-white border-white/20 px-8 py-4 text-lg"
                  onClick={() => scrollToSection('how-it-works')}
                >
                  איך זה עובד?
                </Button>
              </div>
            </div>
            
            <div className="relative">
              <div className="rounded-3xl shadow-2xl mx-auto max-w-sm w-full bg-white p-6">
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
              
              <div className="absolute -top-6 -right-6 bg-secondary p-4 rounded-full shadow-lg">
                <Camera className="text-white text-2xl" />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-accent p-4 rounded-full shadow-lg">
                <TrendingUp className="text-white text-2xl" />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section id="features" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">
              למה לבחור בבוט שלנו?
            </h2>
            <p className="text-xl text-neutral-600 max-w-3xl mx-auto">
              טכנולוגיה מתקדמת של זיהוי טקסט ובינה מלאכותית למתן תובנות מדויקות על ההוצאות שלך
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <Card className="bg-neutral-50 hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="bg-primary p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <Camera className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-4">סריקה מהירה ומדויקת</h3>
                <p className="text-neutral-600">
                  צלם את הקבלה והבוט יזהה אוטומטית את כל הפרטים: מוצרים, מחירים, תאריך ומיקום החנות
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="bg-secondary p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <Database className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-4">שמירה חכמה של נתונים</h3>
                <p className="text-neutral-600">
                  כל הקבלות נשמרות בצורה מאורגנת ונגישה, עם קטגוריזציה אוטומטית של מוצרים והוצאות
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="bg-accent p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <MessageCircle className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-4">שאלות בשפה טבעית</h3>
                <p className="text-neutral-600">
                  שאל את הבוט כל שאלה על ההוצאות שלך בעברית והוא יענה על סמך הנתונים שנאספו
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="bg-red-600 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <Shield className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-4">פרטיות ואבטחה</h3>
                <p className="text-neutral-600">
                  הנתונים שלך מוצפנים ומאובטחים, רק אתה יכול לגשת למידע הפיננסי שלך
                </p>
              </CardContent>
            </Card>
            
            <Card className="bg-neutral-50 hover:shadow-lg transition-shadow">
              <CardContent className="p-8 text-center">
                <div className="bg-indigo-600 p-4 rounded-full w-16 h-16 mx-auto mb-6 flex items-center justify-center">
                  <Smartphone className="text-white text-2xl" />
                </div>
                <h3 className="text-xl font-semibold text-neutral-800 mb-4">נוח ונגיש</h3>
                <p className="text-neutral-600">
                  עובד ישירות בטלגרם - אין צורך להוריד אפליקציה נוספת או להירשם
                </p>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works Section */}
      <section id="how-it-works" className="py-20 bg-neutral-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">
              איך זה עובד?
            </h2>
            <p className="text-xl text-neutral-600">
              תהליך פשוט בשלושה שלבים לקבלת תובנות על ההוצאות שלך
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="relative mb-8">
                <div className="bg-primary text-white w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  1
                </div>
                <div className="hidden md:block absolute top-10 -left-12 text-primary">
                  <ArrowLeft className="text-3xl" />
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Taking photo of receipt" 
                className="rounded-xl shadow-lg mx-auto mb-6 w-full max-w-sm"
              />
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">צלם את הקבלה</h3>
              <p className="text-neutral-600">
                פתח את הבוט בטלגרם וצלם את הקבלה עם המצלמה או שלח תמונה קיימת
              </p>
            </div>
            
            <div className="text-center">
              <div className="relative mb-8">
                <div className="bg-secondary text-white w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  2
                </div>
                <div className="hidden md:block absolute top-10 -left-12 text-secondary">
                  <ArrowLeft className="text-3xl" />
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="AI processing receipt data" 
                className="rounded-xl shadow-lg mx-auto mb-6 w-full max-w-sm"
              />
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">הבוט מזהה ושומר</h3>
              <p className="text-neutral-600">
                הבוט מזהה את כל הפרטים מהקבלה ושומר אותם בבסיס הנתונים האישי שלך
              </p>
            </div>
            
            <div className="text-center">
              <div className="relative mb-8">
                <div className="bg-accent text-white w-20 h-20 rounded-full flex items-center justify-center text-2xl font-bold mx-auto">
                  3
                </div>
              </div>
              <img 
                src="https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&auto=format&fit=crop&w=400&h=300" 
                alt="Getting insights from data" 
                className="rounded-xl shadow-lg mx-auto mb-6 w-full max-w-sm"
              />
              <h3 className="text-xl font-semibold text-neutral-800 mb-4">שאל וקבל תובנות</h3>
              <p className="text-neutral-600">
                שאל את הבוט שאלות על ההוצאות שלך וקבל תשובות מפורטות ומדויקות
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Examples Section */}
      <section id="examples" className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">
              דוגמאות לשאלות שתוכל לשאול
            </h2>
            <p className="text-xl text-neutral-600">
              הבוט יכול לענות על מגוון רחב של שאלות על ההוצאות שלך
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            <Card className="bg-blue-50 border border-blue-200">
              <CardContent className="p-6">
                <div className="flex items-start mb-4">
                  <MessageCircle className="text-primary text-xl ml-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-neutral-800 mb-2">שאלות על זמן</h4>
                    <p className="text-neutral-600 text-sm">"כמה הוצאתי על מזון בחודש הקודם?"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-green-50 border border-green-200">
              <CardContent className="p-6">
                <div className="flex items-start mb-4">
                  <MapPin className="text-secondary text-xl ml-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-neutral-800 mb-2">שאלות על מיקום</h4>
                    <p className="text-neutral-600 text-sm">"איפה החלב הכי זול שקניתי?"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-yellow-50 border border-yellow-200">
              <CardContent className="p-6">
                <div className="flex items-start mb-4">
                  <Tags className="text-accent text-xl ml-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-neutral-800 mb-2">שאלות על קטגוריות</h4>
                    <p className="text-neutral-600 text-sm">"מה הקטגוריה שהוצאתי עליה הכי הרבה השנה?"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-purple-50 border border-purple-200">
              <CardContent className="p-6">
                <div className="flex items-start mb-4">
                  <TrendingUp className="text-purple-600 text-xl ml-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-neutral-800 mb-2">שאלות סטטיסטיות</h4>
                    <p className="text-neutral-600 text-sm">"מה הממוצע השבועי של ההוצאות שלי?"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-red-50 border border-red-200">
              <CardContent className="p-6">
                <div className="flex items-start mb-4">
                  <Search className="text-red-600 text-xl ml-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-neutral-800 mb-2">חיפוש מוצרים</h4>
                    <p className="text-neutral-600 text-sm">"הראה לי את כל הפעמים שקניתי תפוחים"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
            
            <Card className="bg-indigo-50 border border-indigo-200">
              <CardContent className="p-6">
                <div className="flex items-start mb-4">
                  <Scale className="text-indigo-600 text-xl ml-3 mt-1" />
                  <div>
                    <h4 className="font-semibold text-neutral-800 mb-2">השוואות</h4>
                    <p className="text-neutral-600 text-sm">"באיזה חנות אני חוסך הכי הרבה כסף?"</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 bg-gradient-to-br from-primary to-blue-700 text-white">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-3xl md:text-4xl font-bold mb-6">
            מוכן להתחיל לחסוך ולהכיר את ההוצאות שלך?
          </h2>
          <p className="text-xl text-blue-100 mb-8 leading-relaxed">
            הצטרף לאלפי משתמשים שכבר משתמשים בבוט שלנו לניהול חכם של ההוצאות
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="bg-secondary hover:bg-green-600 text-white px-8 py-4 text-lg">
              <Smartphone className="ml-2" />
              פתח את הבוט בטלגרם
            </Button>
            <Button 
              variant="outline" 
              size="lg" 
              className="bg-white/10 hover:bg-white/20 text-white border-white/20 px-8 py-4 text-lg"
              onClick={() => scrollToSection('contact')}
            >
              יש לך שאלות? צור קשר
            </Button>
          </div>
          
          <div className="mt-12 flex flex-wrap justify-center items-center gap-8 text-blue-100">
            <div className="flex items-center">
              <CheckCircle className="ml-2" />
              <span>בחינם לחלוטין</span>
            </div>
            <div className="flex items-center">
              <Shield className="ml-2" />
              <span>מאובטח ופרטי</span>
            </div>
            <div className="flex items-center">
              <MessageCircle className="ml-2" />
              <span>תמיכה מלאה בעברית</span>
            </div>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-20 bg-neutral-100">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl md:text-4xl font-bold text-neutral-800 mb-4">
              צור קשר
            </h2>
            <p className="text-xl text-neutral-600">
              יש לך שאלות או זקוק לעזרה? אנחנו כאן בשבילך
            </p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-8">
            <Card className="shadow-lg">
              <CardContent className="p-8">
                <h3 className="text-xl font-semibold text-neutral-800 mb-6">שלח לנו הודעה</h3>
                <form className="space-y-4">
                  <div>
                    <Label className="block text-sm font-medium text-neutral-700 mb-2">שם מלא</Label>
                    <Input placeholder="השם שלך" />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium text-neutral-700 mb-2">אימייל</Label>
                    <Input type="email" placeholder="your@email.com" />
                  </div>
                  <div>
                    <Label className="block text-sm font-medium text-neutral-700 mb-2">הודעה</Label>
                    <Textarea rows={4} placeholder="איך נוכל לעזור לך?" />
                  </div>
                  <Button type="submit" className="w-full">
                    שלח הודעה
                  </Button>
                </form>
              </CardContent>
            </Card>
            
            <div className="space-y-8">
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Smartphone className="text-primary text-2xl ml-3" />
                    <div>
                      <h4 className="font-semibold text-neutral-800">טלגרם</h4>
                      <p className="text-neutral-600 text-sm">@ReceiptScanBot</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Mail className="text-secondary text-2xl ml-3" />
                    <div>
                      <h4 className="font-semibold text-neutral-800">אימייל</h4>
                      <p className="text-neutral-600 text-sm">support@receiptscan.bot</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
              
              <Card>
                <CardContent className="p-6">
                  <div className="flex items-center mb-4">
                    <Clock className="text-accent text-2xl ml-3" />
                    <div>
                      <h4 className="font-semibold text-neutral-800">זמני תמיכה</h4>
                      <p className="text-neutral-600 text-sm">ראשון-חמישי 9:00-18:00</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-neutral-800 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-4 gap-8">
            <div className="md:col-span-2">
              <div className="flex items-center mb-4">
                <Receipt className="text-primary text-2xl ml-2" />
                <span className="text-xl font-bold">בוט סריקת קבלות</span>
              </div>
              <p className="text-neutral-300 mb-4 leading-relaxed">
                הבוט החכם לסריקת קבלות ומתן תובנות על ההוצאות. פשוט, מהיר ומאובטח.
              </p>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">קישורים מהירים</h4>
              <ul className="space-y-2 text-neutral-300">
                <li><button onClick={() => scrollToSection('features')} className="hover:text-white transition-colors">תכונות</button></li>
                <li><button onClick={() => scrollToSection('how-it-works')} className="hover:text-white transition-colors">איך זה עובד</button></li>
                <li><button onClick={() => scrollToSection('examples')} className="hover:text-white transition-colors">דוגמאות</button></li>
                <li><button onClick={() => scrollToSection('contact')} className="hover:text-white transition-colors">צור קשר</button></li>
              </ul>
            </div>
            
            <div>
              <h4 className="font-semibold mb-4">משפטי</h4>
              <ul className="space-y-2 text-neutral-300">
                <li><a href="#" className="hover:text-white transition-colors">תנאי שימוש</a></li>
                <li><a href="#" className="hover:text-white transition-colors">מדיניות פרטיות</a></li>
                <li><a href="#" className="hover:text-white transition-colors">אבטחת מידע</a></li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-neutral-700 mt-8 pt-8 text-center text-neutral-400">
            <p>&copy; 2024 בוט סריקת קבלות. כל הזכויות שמורות.</p>
          </div>
        </div>
      </footer>
    </div>
  );
}
