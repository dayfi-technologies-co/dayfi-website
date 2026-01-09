import React from "react";
import FooterTop from "../(landing)/footerTop";

const termsSections = [
  {
    title: "1. Introduction",
    content: [
      "Welcome to DayFi Technologies Inc. (\"DayFi,\" \"we,\" \"our,\" or \"us\"). These Terms of Use (\"Terms\") govern your access to and use of our products and services, including the DayFi website, mobile application, APIs, and related tools (collectively, the \"Services\").",
      "By creating an account, accessing, or using our Services, you agree to be bound by these Terms. If you do not agree, please do not use the Services.",
    ],
  },
  {
    title: "2. Eligibility",
    content: [
      "To use our Services, you must:",
      "• Be at least 18 years old (or the legal age of majority in your jurisdiction).",
      "• Have the legal capacity to enter into a binding contract.",
      "• Not be located in, or a resident of, any country subject to comprehensive sanctions.",
      "• Pass all required identity verification checks.",
    ],
  },
  {
    title: "3. Account Registration and Verification",
    content: [
      "To access the Services, you must create an account and provide accurate, current, and complete information.",
      "We use Smile ID for identity verification and Twilio for phone number authentication.",
      "You agree to promptly update your information if it changes.",
      "We may suspend or terminate your account if you provide false or incomplete information.",
    ],
  },
  {
    title: "4. Services Overview",
    content: [
      "DayFi provides a secure, regulated platform for cross-border payments and related financial services.",
      "Key services include:",
      "• Sending and receiving payments across supported countries.",
      "• Currency exchange between supported fiat and digital assets.",
      "• Secure wallet services.",
      "All payments are processed through Yellow Card, our licensed payment infrastructure partner.",
    ],
  },
  {
    title: "5. Prohibited Uses",
    content: [
      "You agree not to use the Services for:",
      "• Money laundering, terrorist financing, or other unlawful activities.",
      "• Transactions involving sanctioned individuals, entities, or countries.",
      "• Fraud, scams, or misrepresentation.",
      "• Interference with the security or integrity of our systems.",
      "We may suspend or terminate your account and report activity to regulators if prohibited use is detected.",
    ],
  },
  {
    title: "6. Fees and Charges",
    content: [
      "DayFi may charge transaction fees, exchange rate spreads, or other service-related fees.",
      "Fees will be disclosed before you confirm a transaction.",
      "By confirming a transaction, you agree to pay all applicable fees.",
    ],
  },
  {
    title: "7. Transaction Limits",
    content: [
      "DayFi may set transaction limits based on factors such as:",
      "• Your verification level.",
      "• Applicable laws and regulations.",
      "• Risk assessment.",
      "We may adjust limits at our discretion without prior notice.",
    ],
  },
  {
    title: "8. Risk Disclosure",
    content: [
      "• Transactions are irreversible once processed.",
      "• Exchange rates may fluctuate and affect the value of your funds.",
      "• Use of digital assets carries additional risks, including volatility and regulatory changes.",
      "• You acknowledge and accept these risks.",
    ],
  },
  {
    title: "9. Privacy",
    content: [
      "Your use of our Services is also governed by our Privacy Notice, which explains how we collect, use, and protect your personal data.",
    ],
  },
  {
    title: "10. Intellectual Property",
    content: [
      "All content, trademarks, and technology used in the Services are owned by DayFi or our licensors. You are granted a limited, non-exclusive license to use the Services for lawful purposes.",
    ],
  },
  {
    title: "11. Termination",
    content: [
      "We may suspend or terminate your access to the Services at any time if:",
      "• You violate these Terms or applicable laws.",
      "• Required by regulatory authorities.",
      "• For risk or security reasons.",
    ],
  },
  {
    title: "12. Limitation of Liability",
    content: [
      "To the maximum extent permitted by law:",
      "• DayFi is not liable for indirect, incidental, or consequential damages.",
      "• Our liability is limited to the fees you paid to us in the 3 months before the event giving rise to the claim.",
    ],
  },
  {
    title: "13. Governing Law and Dispute Resolution",
    content: [
      "These Terms are governed by the laws of:",
      "• Delaware, United States, for users outside Nigeria.",
      "• Federal Republic of Nigeria, for users in Nigeria.",
      "Any disputes will be resolved through arbitration or competent courts in the applicable jurisdiction.",
    ],
  },
  {
    title: "14. Changes to Terms",
    content: [
      "We may update these Terms from time to time. Material changes will be notified through our app, website, or email. Continued use of the Services after updates constitutes acceptance.",
    ],
  },
  {
    title: "15. Contact Us",
    content: [
      "For questions about these Terms, contact us at:",
      "📧 support@dayfi.co",
    ],
  },
];

export default function TermsOfUse() {
  return (
    <div className="bg-[#F6F5FE] pt-[64px]">
      {/* Hero */}
      <div className="max-content">
        <div className="container">
          <div className="bg-[url('/assets/svg/currenciesHeroBg.svg')] bg-cover bg-no-repeat flex justify-center py-[64px] px-[20px] max-xlsm:py-[40px] rounded-[50px] w-full">
            <div className="max-w-[600px] flex flex-col items-center">
              <p className="font-secondary text-center font-[400] text-[48px] leading-[60px] max-md:text-[30px] max-md:leading-[42px] text-[#2A0079]">
                Terms of Use
              </p>
              <p className="mt-[16px] text-center text-[#302D53] font-primary font-[400] text-[16px] leading-[26px]">
                The rules and guidelines for using DayFi
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="max-content py-[64px]">
        <div className="container">
          <div className="max-w-[800px] mx-auto">
            {/* Effective Date */}
            <p className="font-primary font-[500] text-[16px] text-[#5645F5] italic mb-[32px]">
              Effective Date: December 19, 2024
            </p>

            {/* Sections */}
            <div className="flex flex-col gap-[32px]">
              {termsSections.map((section, index) => (
                <div key={index} className="bg-white rounded-[16px] p-[28px] border border-[#E8E6F2]">
                  <h2 className="font-secondary font-[400] text-[20px] leading-[28px] text-[#2A0079] mb-[16px]">
                    {section.title}
                  </h2>
                  <div className="flex flex-col gap-[8px]">
                    {section.content.map((paragraph, pIndex) => (
                      <p
                        key={pIndex}
                        className="font-primary font-[400] text-[15px] leading-[26px] text-[#302D53]"
                      >
                        {paragraph}
                      </p>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <FooterTop />
    </div>
  );
}
