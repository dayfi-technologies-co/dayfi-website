import React from "react";
import Image from "next/image";

const benefits = [
    {
        title: "Lightning Fast Transfers",
        description: "Send money across borders in minutes, not days. Our optimized routing ensures your funds arrive quickly.",
        stat: "< 5 min",
        statLabel: "Average transfer time",
        color: "#CAC5FC",
    },
    {
        title: "Transparent Pricing",
        description: "No hidden fees, no surprises. See exactly what you'll pay and what your recipient will receive upfront.",
        stat: "0.5%",
        statLabel: "Competitive rates",
        color: "#95DBC4",
    },
    {
        title: "Best Exchange Rates",
        description: "Get real-time mid-market rates with minimal markup. Save more on every international transfer.",
        stat: "3x",
        statLabel: "Better than banks",
        color: "#FFADD2",
    },
];

// SVG icons for use cases
const FamilyIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 21V19C17 16.7909 15.2091 15 13 15H5C2.79086 15 1 16.7909 1 19V21" stroke="#2A0079" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="9" cy="7" r="4" stroke="#2A0079" strokeWidth="2"/>
        <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="#2A0079" strokeWidth="2" strokeLinecap="round"/>
        <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="#2A0079" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const BusinessIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <rect x="2" y="7" width="20" height="14" rx="2" stroke="#2A0079" strokeWidth="2"/>
        <path d="M16 7V5C16 3.89543 15.1046 3 14 3H10C8.89543 3 8 3.89543 8 5V7" stroke="#2A0079" strokeWidth="2"/>
        <path d="M12 12V12.01" stroke="#2A0079" strokeWidth="2" strokeLinecap="round"/>
        <path d="M2 12H22" stroke="#2A0079" strokeWidth="2"/>
    </svg>
);

const EducationIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 10L12 5L2 10L12 15L22 10Z" stroke="#2A0079" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M6 12V17C6 17 8 20 12 20C16 20 18 17 18 17V12" stroke="#2A0079" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M22 10V16" stroke="#2A0079" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const InvestmentIcon = () => (
    <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M3 21H21" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M5 21V7L12 3L19 7V21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 21V15H15V21" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 11H9.01" stroke="white" strokeWidth="2" strokeLinecap="round"/>
        <path d="M15 11H15.01" stroke="white" strokeWidth="2" strokeLinecap="round"/>
    </svg>
);

const useCases = [
    {
        icon: <FamilyIcon />,
        title: "Family Support",
        description: "Send money home to family across Africa instantly and securely.",
    },
    {
        icon: <BusinessIcon />,
        title: "Business Payments",
        description: "Pay suppliers and contractors across borders without the complexity.",
    },
    {
        icon: <EducationIcon />,
        title: "Education Fees",
        description: "Pay tuition and education expenses for students studying abroad.",
    },
    {
        icon: <InvestmentIcon />,
        title: "Investments",
        description: "Manage international property payments and investments seamlessly.",
    },
];

function HomeValueProp() {
    return (
        <div>
            <section className="py-[80px] bg-white">
                <div className="max-content">
                    <div className="container">
                        <div className="flex flex-col items-center">
                            <div className="relative inline-block mb-[8px]">
                                <h3 className="text-[#5645F5] font-tertiary font-[700] text-[20px] leading-[28px] relative z-10">
                                    Why Dayfi?
                                </h3>
                                {/* Blue accent line behind text */}
                                <div className="absolute inset-0 bg-[#45D5F5] h-[4px] top-[70%] transform -translate-y-[100%] opacity-60"></div>
                            </div>

                            <div className="w-[550px] max-xlsm:w-full relative">
                                <p className="font-secondary text-center font-[400] text-[30px] leading-[48px] text-[#2A0079]">
                                    Move money the smart way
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
                                Traditional banks make international transfers expensive and slow. Dayfi changes that with technology built for the modern world.
                            </p>

                            {/* Benefits Cards */}
                            <div className="mt-[48px] w-full grid grid-cols-3 max-md:grid-cols-1 gap-[24px]">
                                {benefits.map((benefit, index) => (
                                    <div
                                        key={index}
                                        className="relative bg-white rounded-[24px] p-[36px] text-center border border-[#E9E7FE] hover:border-[#5645F5]/30 hover:shadow-xl transition-all duration-300 group overflow-hidden"
                                    >
                                        {/* Subtle gradient accent at top */}
                                        <div 
                                            className="absolute top-0 left-0 right-0 h-[4px]"
                                            style={{ backgroundColor: benefit.color }}
                                        />
                                        
                                        {/* Large stat number */}
                                        <p className="font-secondary font-[400] text-[36px] leading-[56px] text-[#2A0079] group-hover:scale-105 transition-transform duration-300">
                                            {benefit.stat}
                                        </p>
                                        
                                        {/* Stat label */}
                                        <p className="mt-[8px] font-primary font-[500] text-[13px] text-[#5645F5] uppercase tracking-wider">
                                            {benefit.statLabel}
                                        </p>
                                        
                                        {/* Divider */}
                                        <div className="w-[40px] h-[2px] mx-auto my-[20px]" style={{ backgroundColor: benefit.color }} />
                                        
                                        {/* Title */}
                                        <p className="font-tertiary font-[900] text-[18px] leading-[26px] text-[#2A0079]">
                                            {benefit.title}
                                        </p>
                                        
                                        {/* Description */}
                                        <p className="mt-[12px] font-primary font-[400] text-[15px] leading-[24px] text-[#302D53]">
                                            {benefit.description}
                                        </p>
                                    </div>
                                ))}
                            </div>

                            {/* Use Cases Section */}
                            <div className="mt-[64px] w-full">
                                <div className="flex justify-center mb-[32px]">
                                    <div className="relative inline-block">
                                        <h3 className="text-[#5645F5] font-tertiary font-[700] text-[20px] leading-[28px] relative z-10">
                                            Perfect for every need
                                        </h3>
                                        {/* Blue accent line behind text */}
                                        <div className="absolute inset-0 bg-[#45D5F5] h-[4px] top-[70%] transform -translate-y-[100%] opacity-60"></div>
                                    </div>
                                </div>

                                <div className="flex justify-between max-mdxl:flex-col max-mdxl:items-center gap-[40px]">
                                    <div className="relative max-w-[280px] max-xlsm:w-full text-center flex flex-col items-center">
                                        <div className="w-[56px] h-[56px] rounded-full bg-[#CAC5FC] font-[700] font-tertiary text-[28px] leading-[28px] flex items-center justify-center">
                                            {useCases[0].icon}
                                        </div>
                                        <p className="mt-[24px] text-[#2A0079] font-secondary font-[400] text-[20px] leading-[32px]">
                                            {useCases[0].title}
                                        </p>
                                        <p className="mt-[16px] text-[#302D53] font-primary font-[400] text-[16px] leading-[24px]">
                                            {useCases[0].description}
                                        </p>
                                    </div>

                                    <div className="relative max-w-[280px] max-xlsm:w-full text-center flex flex-col items-center">
                                        <div className="w-[56px] h-[56px] rounded-full bg-[#95DBC4] font-[700] font-tertiary text-[28px] leading-[28px] flex items-center justify-center">
                                            {useCases[1].icon}
                                        </div>
                                        <p className="mt-[24px] text-[#2A0079] font-secondary font-[400] text-[20px] leading-[32px]">
                                            {useCases[1].title}
                                        </p>
                                        <p className="mt-[16px] text-[#302D53] font-primary font-[400] text-[16px] leading-[24px]">
                                            {useCases[1].description}
                                        </p>
                                    </div>

                                    <div className="relative max-w-[280px] max-xlsm:w-full text-center flex flex-col items-center">
                                        <div className="w-[56px] h-[56px] rounded-full bg-[#FFADD2] font-[700] font-tertiary text-[28px] leading-[28px] flex items-center justify-center">
                                            {useCases[2].icon}
                                        </div>
                                        <p className="mt-[24px] text-[#2A0079] font-secondary font-[400] text-[20px] leading-[32px]">
                                            {useCases[2].title}
                                        </p>
                                        <p className="mt-[16px] text-[#302D53] font-primary font-[400] text-[16px] leading-[24px]">
                                            {useCases[2].description}
                                        </p>
                                    </div>

                                    <div className="relative max-w-[280px] max-xlsm:w-full text-center flex flex-col items-center">
                                        <div className="w-[56px] h-[56px] rounded-full bg-[#5645F5] font-[700] font-tertiary text-[28px] leading-[28px] flex items-center justify-center">
                                            {useCases[3].icon}
                                        </div>
                                        <p className="mt-[24px] text-[#2A0079] font-secondary font-[400] text-[20px] leading-[32px]">
                                            {useCases[3].title}
                                        </p>
                                        <p className="mt-[16px] text-[#302D53] font-primary font-[400] text-[16px] leading-[24px]">
                                            {useCases[3].description}
                                        </p>
                                    </div>
                                </div>
                            </div>

                            {/* CTA */}
                                                        <div className="mt-[48px]">
                                                                <a
                                                                    href="https://app.dayfi.co"
                                                                    target="_blank"
                                                                    rel="noopener noreferrer"
                                                                >
                                                                    <button className="btn-primary flex items-center gap-[8px]">
                                                                        Get Started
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
                                                                    </button>
                                                                </a>
                                                        </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
}

export default HomeValueProp;
