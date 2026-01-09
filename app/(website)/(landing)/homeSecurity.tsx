"use client";
import React from "react";
import Image from "next/image";

const securityFeatures = [
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M9 12L11 14L15 10" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Bank-Grade Encryption",
    description: "AES-256 encryption protects every byte of your data",
    gradient: "from-[#5645F5] to-[#8B7BF7]",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="currentColor" strokeWidth="2" />
        <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="12" cy="16" r="1" fill="currentColor" />
      </svg>
    ),
    title: "2FA & Biometrics",
    description: "Multi-layer authentication for every transaction",
    gradient: "from-[#10B981] to-[#34D399]",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 11.08V12C21.9988 14.1564 21.3005 16.2547 20.0093 17.9818C18.7182 19.709 16.9033 20.9725 14.8354 21.5839C12.7674 22.1953 10.5573 22.1219 8.53447 21.3746C6.51168 20.6273 4.78465 19.2461 3.61096 17.4371C2.43727 15.628 1.87979 13.4881 2.02168 11.3363C2.16356 9.18455 2.99721 7.13631 4.39828 5.49706C5.79935 3.85781 7.69279 2.71537 9.79619 2.24013C11.8996 1.7649 14.1003 1.98232 16.07 2.85999" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <path d="M22 4L12 14.01L9 11.01" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "Licensed & Regulated",
    description: "Full compliance across all operating jurisdictions",
    gradient: "from-[#EC4899] to-[#F472B6]",
  },
  {
    icon: (
      <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 2C6.48 2 2 6.48 2 12C2 17.52 6.48 22 12 22C17.52 22 22 17.52 22 12C22 6.48 17.52 2 12 2Z" stroke="currentColor" strokeWidth="2" />
        <path d="M12 6V12L16 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    ),
    title: "24/7 Monitoring",
    description: "AI-powered fraud detection that never sleeps",
    gradient: "from-[#45D5F5] to-[#67E8F9]",
  },
];

const certifications = [
  { name: "PCI DSS", desc: "Level 1" },
  { name: "ISO 27001", desc: "Certified" },
  { name: "SOC 2", desc: "Type II" },
  { name: "GDPR", desc: "Compliant" },
];

function HomeSecurity() {
  return (
    <section className="py-[100px] bg-gradient-to-br from-[#0A0520] via-[#1A0F3C] to-[#0A0520] relative overflow-hidden">
      {/* Animated background elements */}
      {/* <style jsx>{`
        @keyframes float {
          0%, 100% { transform: translateY(0px) rotate(0deg); }
          50% { transform: translateY(-20px) rotate(5deg); }
        }
        @keyframes pulse-ring {
          0% { transform: scale(0.8); opacity: 0.5; }
          50% { transform: scale(1.2); opacity: 0.2; }
          100% { transform: scale(0.8); opacity: 0.5; }
        }
        @keyframes glow {
          0%, 100% { box-shadow: 0 0 20px rgba(86, 69, 245, 0.3), 0 0 40px rgba(86, 69, 245, 0.1); }
          50% { box-shadow: 0 0 30px rgba(86, 69, 245, 0.5), 0 0 60px rgba(86, 69, 245, 0.2); }
        }
        .float-1 { animation: float 6s ease-in-out infinite; }
        .float-2 { animation: float 8s ease-in-out infinite 1s; }
        .float-3 { animation: float 7s ease-in-out infinite 2s; }
        .pulse-ring { animation: pulse-ring 3s ease-in-out infinite; }
        .glow-effect { animation: glow 3s ease-in-out infinite; }
      `}</style> */}

      {/* Background decorative elements */}
      {/* <div className="absolute top-[10%] left-[5%] w-[300px] h-[300px] bg-[#5645F5]/10 rounded-full blur-[100px]"></div>
      <div className="absolute bottom-[10%] right-[5%] w-[400px] h-[400px] bg-[#45D5F5]/10 rounded-full blur-[120px]"></div> */}

      {/* Floating shapes */}
      {/* <div className="absolute top-[15%] right-[10%] w-[60px] h-[60px] border border-[#5645F5]/30 rounded-[12px] rotate-12 float-1 max-lg:hidden"></div>
      <div className="absolute bottom-[20%] left-[8%] w-[40px] h-[40px] bg-[#45D5F5]/20 rounded-full float-2 max-lg:hidden"></div>
      <div className="absolute top-[40%] left-[3%] w-[20px] h-[20px] bg-[#EC4899]/30 rounded-full float-3 max-lg:hidden"></div> */}

      <div className="max-content relative z-10">
        <div className="container">
          <div className="flex flex-col items-center">
            {/* Header - Center aligned */}
            <div className="flex flex-col items-center text-center mb-[48px]">
              <div className="relative inline-block mb-[8px]">
                <h3 className="text-[#45D5F5] font-tertiary font-[700] text-[20px] leading-[28px] relative z-10">
                  Bank-Level Security
                </h3>
                <div className="absolute inset-0 bg-[#5645F5] h-[4px] top-[70%] transform -translate-y-[100%] opacity-60"></div>
              </div>

              <div className="relative mt-[8px]">
                <p className="font-secondary font-[400] text-[36px] leading-[48px] max-xlsm:text-[28px] max-xlsm:leading-[38px] text-white">
                  Your money is protected{" "}
                  <span className="text-[#45D5F5]">24/7/365</span>
                </p>
                <Image
                  src="/assets/svg/productStar.svg"
                  blurDataURL="/assets/svg/productStar.svg"
                  priority
                  unoptimized={false}
                  alt="star"
                  width={23}
                  height={23}
                  className="absolute top-0 -right-8 w-[23px] h-[23px] max-lg:hidden"
                />
              </div>

              <p className="mt-[16px] max-w-[580px] text-[#A9A6B8] font-primary font-[400] text-[16px] leading-[26px]">
                Every transaction passes through multiple layers of enterprise-grade security.
                Your funds are never at risk.
              </p>
            </div>

            {/* Feature grid - Center aligned */}
            <div className="w-full max-w-[900px] grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-[16px]">
              {securityFeatures.map((feature, index) => (
                <div
                  key={index}
                  className="group relative bg-white/5 backdrop-blur-sm rounded-[16px] p-[20px] border border-white/10 hover:border-[#5645F5]/50 hover:bg-white/10 transition-all duration-300 flex flex-col items-center text-center"
                >
                  <div className={`w-[52px] h-[52px] rounded-[12px] bg-gradient-to-br ${feature.gradient} flex items-center justify-center text-white mb-[16px] group-hover:scale-110 transition-transform duration-300`}>
                    {feature.icon}
                  </div>
                  <p className="font-tertiary font-[600] text-[16px] leading-[22px] text-white">
                    {feature.title}
                  </p>
                  <p className="mt-[8px] font-primary font-[400] text-[13px] leading-[20px] text-[#A9A6B8]">
                    {feature.description}
                  </p>
                </div>
              ))}
            </div>

            {/* Certifications - Center aligned */}
            <div className="mt-[40px] flex flex-wrap items-center justify-center gap-[12px]">
              {certifications.map((cert, index) => (
                <div
                  key={index}
                  className="flex items-center gap-[6px] bg-[#5645F5]/10 border border-[#5645F5]/30 rounded-full px-[14px] py-[6px]"
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="#5645F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                    <path d="M9 12L11 14L15 10" stroke="#5645F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                  <span className="font-primary font-[500] text-[12px] text-white">{cert.name}</span>
                  <span className="font-primary font-[400] text-[11px] text-[#A9A6B8]">{cert.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export default HomeSecurity;
