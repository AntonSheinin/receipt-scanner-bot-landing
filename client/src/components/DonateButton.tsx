import React, { useState } from "react";
import PayPalButton from "./PayPalButton";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Gift } from "lucide-react";

interface DonateButtonProps {
  language: string;
}

export default function DonateButton({ language }: DonateButtonProps) {
  const [selectedAmount, setSelectedAmount] = useState("36.00");
  const [customAmount, setCustomAmount] = useState("");
  const [showPayPal, setShowPayPal] = useState(false);

  const predefinedAmounts = ["18.00", "36.00", "90.00", "180.00"];

  const handleAmountSelect = (amount: string) => {
    setSelectedAmount(amount);
    setCustomAmount("");
  };

  const handleCustomAmountChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setCustomAmount(e.target.value);
    setSelectedAmount("");
  };

  const handleDonateClick = () => {
    const amount = customAmount || selectedAmount;
    if (amount && parseFloat(amount) > 0) {
      setShowPayPal(true);
    }
  };

  const currentAmount = customAmount || selectedAmount;

  // Translation content
  const translations = {
    "עב": {
      direction: "rtl",
      title: "תמיכה בפרויקט",
      description: "אם הבוט עוזר לך, נשמח לתמיכה שלך",
      selectAmount: "בחר סכום לתרומה:",
      customAmount: "סכום אחר...",
      donateButton: "תרום",
      donationOf: "תרומה של",
      completePayment: "השלם את התשלום דרך PayPal:",
      backToAmount: "חזור לבחירת סכום"
    },
    "EN": {
      direction: "ltr",
      title: "Support the Project",
      description: "If the bot helps you, we'd appreciate your support",
      selectAmount: "Select donation amount:",
      customAmount: "Custom amount...",
      donateButton: "Donate",
      donationOf: "Donation of",
      completePayment: "Complete payment through PayPal:",
      backToAmount: "Back to amount selection"
    },
    "РУ": {
      direction: "ltr",
      title: "Поддержать Проект",
      description: "Если бот помогает вам, мы будем благодарны за вашу поддержку",
      selectAmount: "Выберите сумму пожертвования:",
      customAmount: "Другая сумма...",
      donateButton: "Пожертвовать",
      donationOf: "Пожертвование",
      completePayment: "Завершите платеж через PayPal:",
      backToAmount: "Вернуться к выбору суммы"
    }
  };

  const currentLang = translations[language as keyof typeof translations] || translations["עב"];

  return (
    <Card className="bg-neutral-50 border border-neutral-200 shadow-sm">
      <CardContent className="p-6 sm:p-8">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-3">
            <Heart className={`text-neutral-500 text-lg ${currentLang.direction === 'rtl' ? 'ml-2' : 'mr-2'}`} />
            <h4 className="text-lg font-medium text-neutral-700">{currentLang.title}</h4>
          </div>
          <p className="text-neutral-600 text-sm">
            {currentLang.description}
          </p>
        </div>

        {!showPayPal ? (
          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-medium text-neutral-700 mb-2 ${currentLang.direction === 'rtl' ? 'text-right' : 'text-left'}`}>
                {currentLang.selectAmount}
              </label>
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-3">
                {predefinedAmounts.map((amount) => (
                  <Button
                    key={amount}
                    variant={selectedAmount === amount ? "default" : "outline"}
                    size="sm"
                    onClick={() => handleAmountSelect(amount)}
                    className="text-sm"
                  >
                    ${amount}
                  </Button>
                ))}
              </div>
              
              <div className="relative">
                <input
                  type="number"
                  step="0.01"
                  min="1"
                  placeholder={currentLang.customAmount}
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  className={`w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent ${currentLang.direction === 'rtl' ? 'text-right' : 'text-left'}`}
                />
                <span className={`absolute top-2 text-neutral-500 ${currentLang.direction === 'rtl' ? 'left-3' : 'right-3'}`}>₪</span>
              </div>
            </div>

            <Button
              onClick={handleDonateClick}
              disabled={!currentAmount || parseFloat(currentAmount) <= 0}
              className="w-full bg-neutral-600 hover:bg-neutral-700 text-white py-2 text-sm font-normal"
            >
              <Gift className={`w-4 h-4 ${currentLang.direction === 'rtl' ? 'ml-2' : 'mr-2'}`} />
              {currentLang.donateButton} ₪{currentAmount || "0.00"}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-lg font-medium text-neutral-800 mb-2">
                {currentLang.donationOf} ₪{currentAmount}
              </p>
              <p className="text-sm text-neutral-600 mb-4">
                {currentLang.completePayment}
              </p>
            </div>
            
            <div className="flex justify-center">
              <PayPalButton 
                amount={currentAmount} 
                currency="ILS" 
                intent="CAPTURE" 
              />
            </div>
            
            <Button
              variant="outline"
              onClick={() => setShowPayPal(false)}
              className="w-full"
            >
              {currentLang.backToAmount}
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}