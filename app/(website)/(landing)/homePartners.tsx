"use client";
import Image from "next/image";
import React from "react";

const partners = [
    { name: "Stellar", logo: "/assets/svg/partners/stellar.png" },
    // { name: "Mastercard", logo: "/assets/svg/partners/mastercard.svg" },
    { name: "Flutterwave", logo: "/assets/svg/partners/flutterwave.png" },
    //   { name: "Paystack", logo: "/assets/svg/partners/paystack.svg" },
    { name: "Yellow Card", logo: "/assets/svg/partners/yellowcard.svg" },
    // { name: "Visa", logo: "/assets/svg/partners/visa.png", scale: "scale-[0.75]" },
    { name: "AWS", logo: "/assets/svg/partners/aws.svg", scale: "scale-[0.8]" },
];

function HomePartners() {
    return (
        <div>
            <section className="py-[80px] bg-white">
                <div className="max-content">
                    <div className="container">
                        <div className="flex flex-col items-center">
                            <div className="relative inline-block mb-[8px]">
                                <h3 className="text-[#5645F5] font-tertiary font-[700] text-[20px] leading-[28px] relative z-10">
                                    Trusted Partners
                                </h3>
                                {/* Blue accent line behind text */}
                                <div className="absolute inset-0 bg-[#45D5F5] h-[4px] top-[70%] transform -translate-y-[100%] opacity-60"></div>
                            </div>

                            <div className="w-[500px] max-xlsm:w-full relative">
                                <p className="font-secondary text-center font-[400] text-[30px] leading-[48px] text-[#2A0079]">
                                    Backed by industry leaders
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
                                We partner with world-class financial institutions and technology providers to deliver secure, reliable cross-border payments.
                            </p>

                            {/* Partners Logo Carousel */}
                            <div className="mt-[48px] w-full overflow-hidden">
                                <div className="flex items-center justify-center gap-[56px] max-md:gap-[40px] flex-wrap">
                                    {partners.map((partner, index) => (
                                        <div
                                            key={index}
                                            className="w-[160px] h-[70px] flex items-center justify-center hover:scale-110 transition-all duration-300"
                                        >
                                            <Image
                                                src={partner.logo}
                                                alt={partner.name}
                                                width={140}
                                                height={50}
                                                className={`object-contain max-h-[50px] w-auto ${partner.scale || ""}`}
                                            />
                                        </div>
                                    ))}
                                </div>
                            </div>

                            {/* Trust Badges */}
                            {/* <div className="mt-[48px] flex items-center gap-[32px] max-md:flex-wrap max-md:justify-center">
                                <div className="flex items-center gap-[8px]">
                                    <div className="w-[32px] h-[32px] bg-[#CAC5FC] rounded-full flex items-center justify-center">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#5645F5" strokeWidth="2" />
                                            <path d="M8 12L11 15L16 9" stroke="#5645F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="font-primary font-[500] text-[14px] text-[#302D53]">PCI DSS Compliant</span>
                                </div>
                                <div className="flex items-center gap-[8px]">
                                    <div className="w-[32px] h-[32px] bg-[#95DBC4] rounded-full flex items-center justify-center">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#2A0079" strokeWidth="2" />
                                            <path d="M8 12L11 15L16 9" stroke="#2A0079" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="font-primary font-[500] text-[14px] text-[#302D53]">ISO 27001 Certified</span>
                                </div>
                                <div className="flex items-center gap-[8px]">
                                    <div className="w-[32px] h-[32px] bg-[#FFADD2] rounded-full flex items-center justify-center">
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                            <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#2A0079" strokeWidth="2" />
                                            <path d="M8 12L11 15L16 9" stroke="#2A0079" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    </div>
                                    <span className="font-primary font-[500] text-[14px] text-[#302D53]">256-bit Encryption</span>
                                </div>
                            </div> */}
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default HomePartners;
