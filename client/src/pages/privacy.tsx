import { Button } from "@/components/ui/button";
import { ArrowLeft } from "lucide-react";
import { useLocation } from "wouter";

export default function Privacy() {
  const [, navigate] = useLocation();

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-neutral-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <Button
            variant="ghost"
            onClick={() => navigate("/")}
            className="flex items-center gap-2 text-neutral-600 hover:text-neutral-800"
          >
            <ArrowLeft className="w-4 h-4" />
            Back to Home
          </Button>
        </div>
      </header>

      {/* Privacy Policy Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12">
        <div className="bg-white rounded-lg shadow-sm border border-neutral-200 p-6 sm:p-8 lg:p-12">
          <h1 className="text-3xl sm:text-4xl font-bold text-neutral-800 mb-6">
            Privacy Policy
          </h1>
          
          <p className="text-neutral-600 mb-8">
            Last updated: August 11, 2025
          </p>

          <div className="prose prose-neutral max-w-none">
            <p className="text-neutral-700 leading-relaxed mb-6">
              We value your privacy. This Privacy Policy explains how we handle your data
              when you use the receipt scanning bot.
            </p>

            <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
              1. Data We Collect
            </h2>
            <ul className="text-neutral-700 leading-relaxed mb-6 space-y-2">
              <li>• Receipt images you upload</li>
              <li>• Extracted text and structured data from those receipts</li>
              <li>• Your Telegram user ID and messages sent to the bot</li>
            </ul>

            <h2 className="text-2xl font-semibold text-neutral-800 mt-8 mb-4">
              2. How We Use the Data
            </h2>
            <p className="text-neutral-700 leading-relaxed mb-4">
              We use your data to:
            </p>
            <ul className="text-neutral-700 leading-relaxed mb-6 space-y-2">
              <li>• Provide the receipt scanning functionality</li>
              <li>• Improve recognition accuracy and service quality</li>
              <li>• Prevent abuse and maintain system security</li>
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
          </div>
        </div>
      </main>
    </div>
  );
}