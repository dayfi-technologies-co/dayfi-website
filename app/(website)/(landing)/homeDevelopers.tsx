import React from "react";
import Image from "next/image";
import Link from "next/link";

const apiFeatures = [
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M13 2L3 14H12L11 22L21 10H12L13 2Z" stroke="#5645F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        ),
        title: "RESTful API",
        description: "Modern, well-documented REST APIs for seamless integration with your existing systems.",
        color: "bg-[#5645F5]/10",
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="11" width="18" height="11" rx="2" ry="2" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M7 11V7C7 5.67392 7.52678 4.40215 8.46447 3.46447C9.40215 2.52678 10.6739 2 12 2C13.3261 2 14.5979 2.52678 15.5355 3.46447C16.4732 4.40215 17 5.67392 17 7V11" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        ),
        title: "Secure Webhooks",
        description: "Real-time event notifications with cryptographic verification for transaction updates.",
        color: "bg-[#95DBC4]/30",
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M18 20V10" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 20V4" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M6 20V14" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        ),
        title: "Analytics Dashboard",
        description: "Comprehensive reporting and analytics to track your transaction volumes and patterns.",
        color: "bg-[#FFADD2]/30",
    },
    {
        icon: (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <circle cx="12" cy="12" r="10" stroke="#45D5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M2 12H22" stroke="#45D5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                <path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z" stroke="#45D5F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
        ),
        title: "Multi-Currency Support",
        description: "Handle transactions in multiple African and international currencies through one API.",
        color: "bg-[#45D5F5]/20",
    },
];

function HomeDevelopers() {
    return (
        <div>
            <section className="py-[80px] bg-[#F6F5FE]">
                <div className="max-content">
                    <div className="container">
                        <div className="flex flex-col items-center">
                            <div className="relative inline-block mb-[8px]">
                                <h3 className="text-[#5645F5] font-tertiary font-[700] text-[20px] leading-[28px] relative z-10">
                                    For Developers
                                </h3>
                                {/* Blue accent line behind text */}
                                <div className="absolute inset-0 bg-[#45D5F5] h-[4px] top-[70%] transform -translate-y-[100%] opacity-60"></div>
                            </div>

                            <div className="w-[550px] max-xlsm:w-full relative">
                                <p className="font-secondary text-center font-[400] text-[30px] leading-[48px] text-[#2A0079]">
                                    Build with Dayfi API
                                </p>
                                <Image
                                    src="/assets/svg/productStar.svg"
                                    blurDataURL="/assets/svg/productStar.svg"
                                    priority
                                    unoptimized={false}
                                    alt="image"
                                    width={23}
                                    height={23}
                                    className="absolute top-0 -right-4 w-[23px] h-[23px]"
                                />
                            </div>

                            <p className="mt-[10px] w-[685px] text-center max-sixm:w-full text-[#302D53] font-primary font-[400] text-[16px] leading-[24px]">
                                Integrate Dayfi&apos;s powerful payment infrastructure into your applications. Our developer-friendly APIs make cross-border payments simple.
                            </p>

                            {/* API Preview Card */}
                            <div className="mt-[48px] w-full flex gap-[32px] max-lg:flex-col">
                                {/* Code Preview */}
                                <div className="flex-1 bg-[#040218] rounded-[20px] p-[32px] overflow-hidden">
                                    <div className="flex items-center gap-[8px] mb-[24px]">
                                        <div className="w-[12px] h-[12px] rounded-full bg-[#FF5F56]"></div>
                                        <div className="w-[12px] h-[12px] rounded-full bg-[#FFBD2E]"></div>
                                        <div className="w-[12px] h-[12px] rounded-full bg-[#27CA40]"></div>
                                        <span className="ml-[12px] font-primary text-[14px] text-[#A9A6B8]">transfer.js</span>
                                    </div>
                                    <pre className="font-mono text-[14px] leading-[24px] text-[#A9A6B8] overflow-x-auto">
                                        <code>
                                            {`// Initialize Dayfi Transfer
const dayfi = require('dayfi-sdk');

const transfer = await dayfi.transfers.create({
  amount: 50000,
  currency: 'NGN',
  destination: {
    country: 'KE',
    currency: 'KES',
    account: '****4532'
  },
  reference: 'INV-2024-001'
});

console.log(transfer.status);
// => "processing"`}
                                        </code>
                                    </pre>
                                </div>

                                {/* Features Grid */}
                                <div className="flex-1 grid grid-cols-2 max-xlsm:grid-cols-1 gap-[16px]">
                                    {apiFeatures.map((feature, index) => (
                                        <div
                                            key={index}
                                            className="bg-white rounded-[16px] p-[24px] border border-[#E8E6F2] hover:border-[#5645F5] hover:shadow-lg transition-all duration-300 group"
                                        >
                                            <div className={`w-[48px] h-[48px] ${feature.color} rounded-[12px] flex items-center justify-center mb-[16px] group-hover:scale-110 transition-transform duration-300`}>
                                                {feature.icon}
                                            </div>
                                            <p className="font-tertiary font-[600] text-[18px] leading-[26px] text-[#2A0079]">
                                                {feature.title}
                                            </p>
                                            <p className="mt-[8px] font-primary font-[400] text-[14px] leading-[20px] text-[#302D53]">
                                                {feature.description}
                                            </p>
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Developer CTA */}
                            <div className="mt-[32px] flex items-center gap-[16px] max-xlsm:flex-col">
                                <Link href="/contact-us" className="btn-primary flex items-center gap-[8px]">
                                    Get In Touch
                                    <Image
                                        src="/assets/svg/nextRoundArrow.svg"
                                        blurDataURL="/assets/svg/nextRoundArrow.svg"
                                        priority
                                        unoptimized={false}
                                        alt="image"
                                        width={22}
                                        height={20}
                                        className=" w-[22px] h-[20px]"
                                    />{" "}
                                </Link>
                                {/* <button className="btn-secondary flex items-center gap-[8px]">
                  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                    <path d="M9 19C4.7 20.4 4.7 16.5 3 16M15 21V17.5C15 16.5 15.1 16.1 14.5 15.5C17.3 15.2 20 14.1 20 9.5C19.9988 8.30498 19.5325 7.15732 18.7 6.3C19.0905 5.26198 19.0545 4.11164 18.6 3.1C18.6 3.1 17.5 2.8 15.1 4.4C13.0672 3.87067 10.9328 3.87067 8.9 4.4C6.5 2.8 5.4 3.1 5.4 3.1C4.94548 4.11164 4.90953 5.26198 5.3 6.3C4.46745 7.15732 4.00122 8.30498 4 9.5C4 14.1 6.7 15.2 9.5 15.5C8.9 16.1 8.9 16.7 9 17.5V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                  GitHub SDK
                </button> */}
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default HomeDevelopers;
