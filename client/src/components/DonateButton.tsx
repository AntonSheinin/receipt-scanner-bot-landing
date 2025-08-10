import React, { useState } from "react";
import PayPalButton from "./PayPalButton";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Heart, Gift } from "lucide-react";

export default function DonateButton() {
  const [selectedAmount, setSelectedAmount] = useState("10.00");
  const [customAmount, setCustomAmount] = useState("");
  const [showPayPal, setShowPayPal] = useState(false);

  const predefinedAmounts = ["5.00", "10.00", "25.00", "50.00"];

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

  return (
    <Card className="bg-gradient-to-br from-blue-50 to-purple-50 border border-blue-200 shadow-lg">
      <CardContent className="p-6 sm:p-8">
        <div className="text-center mb-6">
          <div className="flex items-center justify-center mb-3">
            <Heart className="text-red-500 text-2xl ml-2" />
            <h3 className="text-xl sm:text-2xl font-bold text-neutral-800">תמיכה בפרויקט</h3>
          </div>
          <p className="text-neutral-600 text-sm sm:text-base">
            אם הבוט עוזר לך, נשמח לתמיכה שלך לפיתוח נוסף
          </p>
        </div>

        {!showPayPal ? (
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-neutral-700 mb-2 text-right">
                בחר סכום לתרומה:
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
                  placeholder="סכום אחר..."
                  value={customAmount}
                  onChange={handleCustomAmountChange}
                  className="w-full px-3 py-2 border border-neutral-300 rounded-md focus:ring-2 focus:ring-primary focus:border-transparent text-right"
                />
                <span className="absolute left-3 top-2 text-neutral-500">$</span>
              </div>
            </div>

            <Button
              onClick={handleDonateClick}
              disabled={!currentAmount || parseFloat(currentAmount) <= 0}
              className="w-full bg-primary hover:bg-blue-700 text-white py-3 text-base font-medium"
            >
              <Gift className="ml-2 w-5 h-5" />
              תרום ${currentAmount || "0.00"}
            </Button>
          </div>
        ) : (
          <div className="space-y-4">
            <div className="text-center">
              <p className="text-lg font-medium text-neutral-800 mb-2">
                תרומה של ${currentAmount}
              </p>
              <p className="text-sm text-neutral-600 mb-4">
                השלם את התשלום דרך PayPal:
              </p>
            </div>
            
            <div className="flex justify-center">
              <PayPalButton 
                amount={currentAmount} 
                currency="USD" 
                intent="CAPTURE" 
              />
            </div>
            
            <Button
              variant="outline"
              onClick={() => setShowPayPal(false)}
              className="w-full"
            >
              חזור לבחירת סכום
            </Button>
          </div>
        )}
      </CardContent>
    </Card>
  );
}