import Link from 'next/link';

export default function Home() {
  return (
    <main className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-2xl mx-auto text-center">
        <h1 className="text-4xl font-bold text-gray-900 mb-4">
          Payment App
        </h1>
        <p className="text-lg text-gray-600 mb-8">
          Welcome to the payment app with Stripe integration and transparent surcharge calculation
        </p>

        {/* User Flow Guide */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-semibold text-gray-900 mb-6">
            How It Works
          </h2>
          <div className="space-y-4 text-left">
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                1
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Enter Payment Amount</h3>
                <p className="text-gray-600">Enter the amount you want to pay in EUR</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                2
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Select Your Country</h3>
                <p className="text-gray-600">Choose your country to see applicable surcharge rules</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                3
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Choose Payment Method</h3>
                <p className="text-gray-600">Select from Credit Card, Debit Card, PayPal, Cash, or Bank Transfer</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                4
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Review Fee Breakdown</h3>
                <p className="text-gray-600">See transparent fee breakdown with surcharge calculation in real-time</p>
              </div>
            </div>
            <div className="flex items-start">
              <div className="flex-shrink-0 w-8 h-8 bg-blue-600 text-white rounded-full flex items-center justify-center font-semibold mr-4">
                5
              </div>
              <div>
                <h3 className="font-semibold text-gray-900 mb-1">Complete Payment</h3>
                <p className="text-gray-600">Click "Pay Now" to process your payment securely</p>
              </div>
            </div>
          </div>
        </div>

        {/* Call to Action */}
        <Link
          href="/checkout"
          className="inline-block bg-blue-600 text-white px-8 py-4 rounded-md font-semibold text-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 transition-colors shadow-lg"
        >
          Start Checkout →
        </Link>

        {/* Features */}
        <div className="mt-12 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="font-semibold text-gray-900 mb-2">Real-Time Calculation</h3>
            <p className="text-sm text-gray-600">
              Surcharge fees update instantly as you change inputs
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="font-semibold text-gray-900 mb-2">EU PSD2 Compliant</h3>
            <p className="text-sm text-gray-600">
              Transparent fee display with legal compliance information
            </p>
          </div>
          <div className="bg-white rounded-lg p-6 shadow">
            <h3 className="font-semibold text-gray-900 mb-2">Multiple Methods</h3>
            <p className="text-sm text-gray-600">
              Support for 5 payment methods with different fee structures
            </p>
          </div>
        </div>
      </div>
    </main>
  );
}

