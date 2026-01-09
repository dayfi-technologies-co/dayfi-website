import React from "react";
import FooterTop from "../(landing)/footerTop";

const privacySections = [
  {
    title: "1. Introduction",
    content: [
      "DayFi Technologies Inc. (\"DayFi,\" \"we,\" \"our,\" or \"us\") is committed to protecting your privacy. This Privacy Notice explains how we collect, use, share, and safeguard your personal data when you use our Services.",
    ],
  },
  {
    title: "2. Information We Collect",
    content: [
      "We may collect the following categories of personal data:",
      "• Identity Information: Name, date of birth, government-issued ID.",
      "• Contact Information: Phone number, email address, residential address.",
      "• Financial Information: Bank account details, wallet addresses, transaction history.",
      "• Device Information: IP address, browser type, mobile device identifiers.",
      "• Verification Data: Biometric or facial data processed by Smile ID for KYC.",
    ],
  },
  {
    title: "3. How We Collect Information",
    content: [
      "• Directly from you when you register or transact.",
      "• Automatically when you use our app or website.",
      "• From third parties such as verification providers (Smile ID) or payment partners (Yellow Card).",
    ],
  },
  {
    title: "4. How We Use Information",
    content: [
      "We use your personal data to:",
      "• Provide and operate our Services.",
      "• Verify your identity and comply with KYC/AML obligations.",
      "• Process payments via Yellow Card.",
      "• Communicate with you via Twilio SMS or email.",
      "• Detect, prevent, and report fraud and financial crime.",
      "• Improve our services and user experience.",
    ],
  },
  {
    title: "5. How We Share Information",
    content: [
      "We may share your data with:",
      "• Smile ID for identity verification.",
      "• Twilio for SMS/communication.",
      "• Yellow Card for payment processing.",
      "• Regulatory authorities, law enforcement, or courts when legally required.",
      "• Service providers who support our operations (e.g., cloud hosting).",
      "We never sell your personal data.",
    ],
  },
  {
    title: "6. Data Retention",
    content: [
      "We retain personal data for at least 5 years after account closure or as required by law/regulations.",
    ],
  },
  {
    title: "7. Your Rights",
    content: [
      "Depending on your jurisdiction, you may have rights to:",
      "• Access the personal data we hold about you.",
      "• Correct inaccurate or incomplete data.",
      "• Request deletion of your data (subject to legal obligations).",
      "• Restrict or object to processing.",
      "• Data portability (receive your data in a structured format).",
      "To exercise your rights, email us at privacy@dayfi.co",
    ],
  },
  {
    title: "8. Security Measures",
    content: [
      "We use strong technical and organizational safeguards to protect your data, including:",
      "• Encryption of data in transit and at rest.",
      "• Multi-factor authentication.",
      "• Regular audits and monitoring.",
    ],
  },
  {
    title: "9. International Data Transfers",
    content: [
      "Your data may be transferred to and processed in countries outside your residence, including Nigeria, the United States, and other jurisdictions where DayFi operates. We ensure safeguards are in place for such transfers.",
    ],
  },
  {
    title: "10. Children's Privacy",
    content: [
      "Our Services are not intended for children under 18. We do not knowingly collect data from minors.",
    ],
  },
  {
    title: "11. Updates to this Notice",
    content: [
      "We may update this Privacy Notice to reflect changes in law or business practices. We will notify you of material updates via our app, website, or email.",
    ],
  },
  {
    title: "12. Contact Us",
    content: [
      "For privacy-related questions or concerns, contact us at:",
      "📧 privacy@dayfi.co",
      "📧 support@dayfi.co",
    ],
  },
];

export default function PrivacyPolicy() {
  return (
    <div className="bg-[#F6F5FE] pt-[64px]">
      {/* Hero */}
      <div className="max-content">
        <div className="container">
          <div className="bg-[url('/assets/svg/currenciesHeroBg.svg')] bg-cover bg-no-repeat flex justify-center py-[64px] px-[20px] max-xlsm:py-[40px] rounded-[50px] w-full">
            <div className="max-w-[600px] flex flex-col items-center">
              <p className="font-secondary text-center font-[400] text-[48px] leading-[60px] max-md:text-[30px] max-md:leading-[42px] text-[#2A0079]">
                Privacy Notice
              </p>
              <p className="mt-[16px] text-center text-[#302D53] font-primary font-[400] text-[16px] leading-[26px]">
                How we collect, use, and protect your data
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
              {privacySections.map((section, index) => (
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
