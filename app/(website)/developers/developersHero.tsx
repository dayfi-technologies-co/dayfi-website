import Image from "next/image";
import React from "react";

function DevelopersHero() {
    return (
        <div className="max-content">
            <div className="container">
                <div className="bg-[url('/assets/svg/currenciesHeroBg.svg')] bg-cover bg-no-repeat flex justify-center py-[64px] px-[20px] max-xlsm:py-[30px] rounded-[50px] w-full">
                    <div className="max-w-[728px] flex flex-col items-center">
                        <div className="flex items-center gap-4 mb-[16px]">
                            <div className="w-[56px] h-[56px] bg-[#5645F5] rounded-full flex items-center justify-center">
                                <svg width="28" height="28" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                                    <path d="M16 18L22 12L16 6" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                    <path d="M8 6L2 12L8 18" stroke="white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                                </svg>
                            </div>
                        </div>
                        <p className="font-secondary text-center font-[400] text-[60px] leading-[86px] max-md:text-[30px] max-md:leading-[48px] text-[#2A0079]">
                            <strong>Developers</strong>
                        </p>
                        <p className="max-w-[620px] text-center max-xlsm:w-full text-[#302D53] font-primary font-[400] text-[16px] leading-[26px] mt-[20px]">
                            Build with Dayfi&apos;s powerful payment infrastructure. Our developer-friendly APIs make cross-border payments simple.
                        </p>
                    </div>
                </div>

                <div className="flex flex-col items-center mt-[64px]">
                    <div className="w-[500px] max-xlsm:w-full relative">
                        <p className="font-secondary text-center font-[400] text-[30px] leading-[48px] text-[#2A0079]">
                            Why Build with Dayfi?
                        </p>
                        <Image
                            src="/assets/svg/productStar.svg"
                            blurDataURL="/assets/svg/productStar.svg"
                            priority
                            unoptimized={false}
                            alt="star"
                            width={23}
                            height={23}
                            className="absolute top-0 -right-4 w-[23px] h-[23px]"
                        />
                    </div>

                    <p className="mt-[8px] w-[685px] text-center max-sixm:w-full text-[#302D53] font-primary font-[400] text-[16px] leading-[24px]">
                        Integrate Africa&apos;s most comprehensive payment network into your applications. One API, 20+ countries, instant settlement.
                    </p>
                </div>
            </div>
        </div>
    );
}

export default DevelopersHero;
