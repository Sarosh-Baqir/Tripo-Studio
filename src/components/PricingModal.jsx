import { useState } from "react";
import { X, Gift } from "lucide-react";
import { PRICING_PLANS } from "../utils/data";

export default function PricingModal({ open, onClose }) {
  const [billingCycle, setBillingCycle] = useState("monthly");

  if (!open) return null;

  return (
    <>
      {/* Backdrop */}
      <div
        className="fixed inset-0 bg-black bg-opacity-70 z-40"
        onClick={onClose}
      ></div>

      {/* Modal */}
      <div className="fixed inset-0 flex items-center justify-center z-50 px-4">
        <div
          className="relative overflow-y-auto scrollbar-hide bg-[#111113] text-white rounded-2xl shadow-xl overflow-hidden"
          style={{ width: "90%", height: "90%" }}
        >
          {/* Top Bar */}
          <div className="flex items-center justify-between px-6 py-4">
            <h1 className="text-lg font-semibold">Pricing</h1>
            <button
              onClick={onClose}
              className="p-2 rounded-full hover:bg-gray-800"
            >
              <X size={20} />
            </button>
          </div>

          <div className="h-full flex flex-col">
            {/* Header */}
            <div className="text-center px-6 pt-6 pb-6 border-b border-gray-800 shrink-0">
              <h2 className="text-lg font-semibold mb-2">Choose Your Plan</h2>
              <p className="text-gray-400 max-w-2xl mx-auto">
                Web APP credits are not API credits.
              </p>
              <p className="text-gray-400 max-w-2xl mx-auto">
                For enterprises that need large volume usage and more, please
                <span className="text-yellow-400 underline">Contact Us</span>.
              </p>{" "}
              <p className="text-gray-400 max-w-2xl mx-auto">
                For Alipay-related issues, please refer to{" "}
                <span className="text-yellow-400 underline">this guide</span>.
              </p>
              {/* Segmented control */}
              <div className="my-4 flex justify-center">
                <div className="inline-flex rounded-full bg-black p-1 w-72">
                  <button
                    onClick={() => setBillingCycle("yearly")}
                    className={`flex-1 flex items-center justify-center gap-1 rounded-full px-3 py-2 transition
                        ${
                          billingCycle === "yearly"
                            ? "bg-white text-black"
                            : "text-white hover:text-gray-400"
                        }`}
                  >
                    <span>Yearly</span>
                    <span className=" rounded-full bg-pink-500 px-2 py-0.5 text-white">
                      20% off
                    </span>
                  </button>
                  <button
                    onClick={() => setBillingCycle("monthly")}
                    className={`flex-1 rounded-full px-3 py-2 transition
                        ${
                          billingCycle === "monthly"
                            ? "bg-white text-black"
                            : "text-white hover:text-gray-400"
                        }`}
                  >
                    Monthly
                  </button>
                </div>
              </div>
              {/* Promo banner */}
              <div className="mt-4 bg-gradient-to-r from-pink-500 to-purple-600 rounded-md px-4 py-3 flex flex-col md:flex-col lg:flex-row items-center gap-3">
                {/* Left section */}
                <div className="flex items-center gap-2 lg:pr-4 lg:border-r lg:border-dotted lg:border-white">
                  <Gift size={16} />
                  <span className="font-medium">New User Benefits</span>
                </div>

                {/* Center text */}
                <div className="flex-1 text-center px-0 lg:px-4">
                  <span className="font-semibold">
                    50% off first month Pro, $10 off for other subscriptions
                  </span>
                </div>

                {/* Right section */}
                <div className="lg:pl-4 lg:border-l lg:border-dotted lg:border-white">
                  <button className="bg-white text-black px-3 py-1 rounded-full font-medium">
                    Copy Code: TRIPOWELCOME
                  </button>
                </div>
              </div>
            </div>

            {/* Plans */}
            <div className="flex-1 px-6 py-8">
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {PRICING_PLANS.map((plan, i) => (
                  <div
                    key={i}
                    className="rounded-xl border border-gray-800 bg-black flex flex-col border-b-4 border-b-gray-700"
                  >
                    {/* Plan header */}
                    <div className="bg-[#1a1a1a] text-center py-3 rounded-t-xl">
                      <h3
                        className={`text-lg font-bold ${
                          plan.title === "Professional"
                            ? "text-green-400"
                            : plan.title === "Advanced"
                            ? "text-blue-400"
                            : plan.title === "Premium"
                            ? "text-yellow-400"
                            : "text-white"
                        }`}
                      >
                        {plan.title}
                      </h3>
                    </div>

                    {/* Card body */}
                    <div className="p-5 flex flex-col flex-1">
                      <p className="mb-4 flex items-end">
                        <span className="text-sm mb-1">$</span>
                        <span className="text-4xl font-bold mx-1">
                          {billingCycle === "monthly"
                            ? plan.monthlyPrice
                            : plan.yearlyPrice}
                        </span>
                        <span className="text-sm text-gray-400 mb-1">
                          /{billingCycle === "monthly" ? "month" : "year"}
                        </span>
                      </p>

                      <button className="bg-yellow-400 hover:bg-yellow-300 text-black font-semibold rounded-full py-2 mb-4">
                        {plan.desc}
                      </button>

                      <p className="text-gray-300 mb-3">{plan.credits}</p>

                      <ul className="mt-2 p-2 border-t border-t-gray-500 text-white flex-1 space-y-2">
                        {plan.features.map((f, idx) => (
                          <li key={idx}>• {f}</li>
                        ))}
                      </ul>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
