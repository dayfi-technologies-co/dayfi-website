import Image from "next/image";
import Link from "next/link";
import FooterTop from "../(landing)/footerTop";
import JoinUs from "../(landing)/joinUs";
import Faq from "../(landing)/faq";

const highlights = [
    {
        stat: "$48B+",
        label: "African Remittance Market",
        description: "Annual cross-border remittances to Africa, growing 5% YoY",
    },
    {
        stat: "350M",
        label: "Unbanked Adults",
        description: "Potential users across Africa seeking financial inclusion",
    },
    {
        stat: "20+",
        label: "Countries",
        description: "Markets we're actively building for across the continent",
    },
    {
        stat: "1,000+",
        label: "Early Users",
        description: "Active users ready to transact on our platform",
    },
];

const whyInvest = [
    {
        title: "Massive Market Opportunity",
        description: "Africa's cross-border payment market is one of the fastest-growing globally, yet remains underserved by existing solutions. Traditional banks charge 8-12% fees while we can do it for a fraction.",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M2 12C2 17.5228 6.47715 22 12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M12 8V12L15 15" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 8H8" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M2 4H6" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
        ),
        color: "#CAC5FC",
    },
    {
        title: "Technology-First Approach",
        description: "Built on blockchain rails using USDC, we achieve near-instant settlements at minimal cost. Our infrastructure is designed for scale across multiple African corridors.",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <rect x="3" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="3" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <rect x="3" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
                <rect x="14" y="14" width="7" height="7" rx="1" stroke="currentColor" strokeWidth="2" />
            </svg>
        ),
        color: "#95DBC4",
    },
    {
        title: "Experienced Team",
        description: "Our founding team combines deep expertise in fintech, engineering, and African markets. We've built products used by millions and understand the unique challenges of the region.",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M17 21V19C17 16.7909 15.2091 15 13 15H5C2.79086 15 1 16.7909 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <circle cx="9" cy="7" r="4" stroke="currentColor" strokeWidth="2" />
                <path d="M23 21V19C22.9986 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
                <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" />
            </svg>
        ),
        color: "#FFADD2",
    },
    {
        title: "Strong Partnerships",
        description: "Strategic partnerships with Yellow Card, Smile ID, and other key infrastructure providers give us a competitive edge in compliance, liquidity, and user verification.",
        icon: (
            <svg width="32" height="32" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                <path d="M12 2L2 7L12 12L22 7L12 2Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 17L12 22L22 17" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                <path d="M2 12L12 17L22 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
        ),
        color: "#45D5F5",
    },
];

const roadmap = [
    {
        phase: "Phase 1",
        title: "Foundation",
        status: "completed",
        items: ["Core platform development", "Nigeria market launch", "Initial user acquisition", "Key partnerships secured"],
    },
    {
        phase: "Phase 2",
        title: "Expansion",
        status: "current",
        items: ["Multi-country rollout", "Developer API launch", "B2B payment solutions", "Series A fundraise"],
    },
    {
        phase: "Phase 3",
        title: "Scale",
        status: "upcoming",
        items: ["20+ country coverage", "Virtual card issuance", "Merchant payment solutions", "Strategic M&A"],
    },
];

export default function Investors() {
    return (
        <div className="bg-[#F6F5FE] pt-[64px]">
            {/* Hero Section */}
            <div className="max-content">
                <div className="container">
                    <div className="bg-gradient-to-br from-[#5645F5] to-[#2A0079] py-[80px] px-[40px] max-xlsm:px-[20px] max-xlsm:py-[50px] rounded-[50px] w-full relative overflow-hidden">
                        <div className="absolute inset-0 bg-[url('/assets/svg/footerPattern.svg')] opacity-20"></div>
                        <div className="relative z-10 max-w-[800px] mx-auto text-center">
                            {/* <div className="inline-flex items-center gap-2 bg-white/10 rounded-full px-4 py-2 mb-6">
                                <span className="w-2 h-2 rounded-full bg-[#95DBC4] animate-pulse"></span>
                                <span className="font-primary text-[14px] text-white/90">Now Raising Series A</span>
                            </div> */}
                            <h1 className="font-secondary font-[400] text-[56px] leading-[68px] max-md:text-[36px] max-md:leading-[46px] text-white">
                                Building Africa&apos;s Financial Infrastructure
                            </h1>
                            <p className="mt-[24px] font-primary font-[400] text-[18px] leading-[28px] text-white/80 max-w-[600px] mx-auto">
                                Dayfi is on a mission to make cross-border payments accessible, affordable, and instant for every African. Join us in transforming how money moves across the continent.
                            </p>
                            <div className="mt-[40px] flex justify-center gap-[16px] flex-wrap">
                                <Link href="/contact-us" className="btn-primary !bg-white !text-[#5645F5] hover:!bg-[#F6F5FE] inline-flex items-center gap-2">
                                    Request Deck
                                    <Image
                                        src="/assets/svg/nextRoundArrow.svg"
                                        alt="arrow"
                                        // color="#5645F5"
                                        width={22}
                                        height={20}
                                        className="w-[22px] h-[20px] invert "
                                    />
                                </Link>
                                <Link href="/about-us" className="btn-secondary !border-white !text-white hover:!bg-white/10">
                                    Meet the Team
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Key Highlights */}
            <div className="max-content py-[80px]">
                <div className="container">
                    <div className="text-center mb-[48px]">
                        <div className="relative inline-block mb-[8px]">
                            <h3 className="text-[#5645F5] font-tertiary font-[700] text-[20px] leading-[28px] relative z-10">
                                Market Opportunity
                            </h3>
                            <div className="absolute inset-0 bg-[#45D5F5] h-[4px] top-[70%] transform -translate-y-[100%] opacity-60"></div>
                        </div>
                        <p className="font-secondary text-center font-[400] text-[30px] leading-[48px] text-[#2A0079]">
                            The Numbers Speak
                        </p>
                    </div>

                    <div className="grid grid-cols-4 max-md:grid-cols-2 max-xlsm:grid-cols-1 gap-[24px]">
                        {highlights.map((item, index) => (
                            <div
                                key={index}
                                className="bg-white rounded-[20px] p-[32px] text-center hover:shadow-lg transition-all duration-300"
                            >
                                <p className="font-secondary font-[400] text-[40px] leading-[52px] text-[#5645F5]">
                                    {item.stat}
                                </p>
                                <p className="mt-[8px] font-tertiary font-[600] text-[16px] leading-[24px] text-[#2A0079]">
                                    {item.label}
                                </p>
                                <p className="mt-[8px] font-primary font-[400] text-[14px] leading-[20px] text-[#5A5775]">
                                    {item.description}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Why Invest Section */}
            <div className="max-content pb-[80px]">
                <div className="container">
                    <div className="text-center mb-[48px]">
                        <div className="relative inline-block mb-[8px]">
                            <h3 className="text-[#5645F5] font-tertiary font-[700] text-[20px] leading-[28px] relative z-10">
                                Investment Thesis
                            </h3>
                            <div className="absolute inset-0 bg-[#45D5F5] h-[4px] top-[70%] transform -translate-y-[100%] opacity-60"></div>
                        </div>
                        <p className="font-secondary text-center font-[400] text-[30px] leading-[48px] text-[#2A0079]">
                            Why Invest in Dayfi
                        </p>
                    </div>

                    <div className="grid grid-cols-2 max-md:grid-cols-1 gap-[24px]">
                        {whyInvest.map((item, index) => (
                            <div
                                key={index}
                                className="group relative bg-white rounded-[24px] p-[40px] border border-[#E9E7FE] hover:border-transparent hover:shadow-2xl transition-all duration-500 overflow-hidden"
                            >
                                {/* Background gradient on hover */}
                                <div 
                                    className="absolute inset-0 opacity-0 group-hover:opacity-[0.03] transition-opacity duration-500"
                                    style={{ background: `linear-gradient(135deg, ${item.color} 0%, #5645F5 100%)` }}
                                />
                                
                                {/* Decorative corner accent */}
                                <div 
                                    className="absolute top-0 right-0 w-[120px] h-[120px] opacity-20 group-hover:opacity-40 transition-opacity duration-500"
                                    style={{ 
                                        background: `radial-gradient(circle at top right, ${item.color} 0%, transparent 70%)` 
                                    }}
                                />

                                <div className="relative z-10">
                                    {/* Icon with number badge */}
                                    <div className="flex items-start justify-between mb-[24px]">
                                        <div
                                            className="w-[72px] h-[72px] rounded-[18px] flex items-center justify-center text-[#2A0079] group-hover:scale-110 transition-transform duration-300"
                                            style={{ backgroundColor: item.color }}
                                        >
                                            {item.icon}
                                        </div>
                                        <span className="font-secondary text-[48px] leading-none text-[#E9E7FE] group-hover:text-[#CAC5FC] transition-colors duration-300">
                                            0{index + 1}
                                        </span>
                                    </div>
                                    
                                    <p className="font-tertiary font-[700] text-[22px] leading-[30px] text-[#2A0079] group-hover:text-[#5645F5] transition-colors duration-300">
                                        {item.title}
                                    </p>
                                    <p className="mt-[14px] font-primary font-[400] text-[16px] leading-[26px] text-[#302D53]">
                                        {item.description}
                                    </p>
                                    
                                    {/* Learn more link */}
                                    <div className="mt-[20px] flex items-center gap-[8px] text-[#5645F5] opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                        <span className="font-primary font-[500] text-[14px]">Learn more</span>
                                        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="group-hover:translate-x-1 transition-transform duration-300">
                                            <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                                        </svg>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* Roadmap Section */}
            <div className="max-content pb-[80px]">
                <div className="container">
                    <div className="text-center mb-[48px]">
                        <div className="relative inline-block mb-[8px]">
                            <h3 className="text-[#5645F5] font-tertiary font-[700] text-[20px] leading-[28px] relative z-10">
                                Our Journey
                            </h3>
                            <div className="absolute inset-0 bg-[#45D5F5] h-[4px] top-[70%] transform -translate-y-[100%] opacity-60"></div>
                        </div>
                        <p className="font-secondary text-center font-[400] text-[30px] leading-[48px] text-[#2A0079]">
                            Product Roadmap
                        </p>
                    </div>

                    <div className="grid grid-cols-3 max-md:grid-cols-1 gap-[24px]">
                        {roadmap.map((phase, index) => (
                            <div
                                key={index}
                                className={`rounded-[20px] p-[32px] ${phase.status === "current"
                                        ? "bg-[#5645F5] text-white"
                                        : "bg-white"
                                    }`}
                            >
                                <div className="flex items-center gap-[12px] mb-[16px]">
                                    <span
                                        className={`px-3 py-1 rounded-full text-[12px] font-primary font-[600] ${phase.status === "completed"
                                                ? "bg-[#95DBC4] text-[#2A0079]"
                                                : phase.status === "current"
                                                    ? "bg-white text-[#5645F5]"
                                                    : "bg-[#E9E7FE] text-[#5A5775]"
                                            }`}
                                    >
                                        {phase.phase}
                                    </span>
                                    {phase.status === "completed" && (
                                        <svg width="20" height="20" viewBox="0 0 24 24" fill="none" className="text-[#95DBC4]">
                                            <path d="M20 6L9 17L4 12" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                        </svg>
                                    )}
                                </div>
                                <p
                                    className={`font-tertiary font-[700] text-[24px] leading-[32px] ${phase.status === "current" ? "text-white" : "text-[#2A0079]"
                                        }`}
                                >
                                    {phase.title}
                                </p>
                                <ul className="mt-[16px] space-y-[12px]">
                                    {phase.items.map((item, i) => (
                                        <li
                                            key={i}
                                            className={`font-primary text-[14px] leading-[20px] flex items-start gap-[8px] ${phase.status === "current" ? "text-white/80" : "text-[#5A5775]"
                                                }`}
                                        >
                                            <span className={`mt-[6px] w-[6px] h-[6px] rounded-full flex-shrink-0 ${phase.status === "current" ? "bg-white/60" : "bg-[#CAC5FC]"
                                                }`}></span>
                                            {item}
                                        </li>
                                    ))}
                                </ul>
                            </div>
                        ))}
                    </div>
                </div>
            </div>

            {/* CTA Section */}
            <div className="max-content pb-[80px]">
                <div className="container">
                    <div className="bg-[#E9E7FE] rounded-[30px] p-[64px] max-xlsm:p-[32px] text-center">
                        <p className="font-secondary font-[400] text-[36px] leading-[48px] max-md:text-[28px] max-md:leading-[38px] text-[#2A0079]">
                            Interested in learning more?
                        </p>
                        <p className="mt-[16px] font-primary font-[400] text-[18px] leading-[28px] text-[#302D53] max-w-[600px] mx-auto">
                            We&apos;d love to share our vision, metrics, and plans with potential investors. Schedule a call with our team or request our investor deck.
                        </p>
                        <div className="mt-[32px] flex justify-center gap-[16px] flex-wrap">
                            <Link href="/contact-us" className="btn-primary inline-flex items-center gap-2">
                                Schedule a Call
                                {/* <Image
                                    src="/assets/svg/nextRoundArrow.svg"
                                    alt="arrow"
                                    width={22}
                                    height={20}
                                    className="w-[22px] h-[20px]"
                                /> */}
                            </Link>
                          
                        </div>
                    </div>
                </div>
            </div>

            <JoinUs />
            <Faq />
            <FooterTop />
        </div>
    );
}
