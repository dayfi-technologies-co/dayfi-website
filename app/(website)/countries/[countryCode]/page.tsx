import React from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getCountryByCode, formatExchangeRate, countryData, getTotalCountriesCount } from "@/db/countryData";
import FooterTop from "../../(landing)/footerTop";
import JoinUs from "../../(landing)/joinUs";
import Faq from "../../(landing)/faq";

// Generate static params for all countries
export function generateStaticParams() {
    return countryData.map((country) => ({
        countryCode: country.code.toLowerCase(),
    }));
}

// Generate metadata for each country page
export async function generateMetadata({ params }: { params: Promise<{ countryCode: string }> }) {
    const { countryCode } = await params;
    const country = getCountryByCode(countryCode);

    if (!country) {
        return { title: "Country Not Found | Dayfi" };
    }

    return {
        title: `Send Money to ${country.name} | Dayfi - Pan-African Payments`,
        description: `Send and receive money instantly in ${country.name} with Dayfi. Africa's unified financial layer connecting banks, mobile money, and wallets.`,
    };
}

export default async function CountryPage({ params }: { params: Promise<{ countryCode: string }> }) {
    const { countryCode } = await params;
    const country = getCountryByCode(countryCode);

    if (!country) {
        notFound();
    }

    const totalCountries = getTotalCountriesCount();

    return (
        <div className="bg-[#F6F5FE] pt-[64px]">
            {/* Hero Section */}
            <div className="max-content">
                <div className="container">
                    <div className="bg-[url('/assets/svg/currenciesHeroBg.svg')] bg-cover bg-no-repeat flex justify-center py-[64px] px-[20px] max-xlsm:py-[30px] rounded-[50px] w-full">
                        <div className="max-w-[728px] flex flex-col items-center">
                            <Image
                                src={country.flag}
                                alt={`${country.name} flag`}
                                width={56}
                                height={56}
                                className="w-[56px] h-[56px] object-cover shadow-md rounded-full mb-[16px]"
                            />
                            <p className="font-secondary text-center font-[400] text-[60px] leading-[86px] max-md:text-[30px] max-md:leading-[48px] text-[#2A0079]">
                                <strong>{country.name}</strong>
                            </p>
                            <p className="max-w-[620px] text-center max-xlsm:w-full text-[#302D53] font-primary font-[400] text-[16px] leading-[26px] mt-[20px]">
                                {country.heroDescription}
                            </p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Why This Country */}
            <section className="py-[80px]">
                <div className="max-content">
                    <div className="container">
                        <div className="max-w-[800px] mx-auto text-center">
                            <p className="font-secondary font-[400] text-[40px] leading-[52px] max-md:text-[28px] max-md:leading-[38px] text-[#2A0079]">
                                Why {country.name}?
                            </p>
                            <p className="mt-[24px] text-[#302D53] font-primary font-[400] text-[18px] leading-[30px]">
                                {country.marketNarrative}
                            </p>
                            {/* <div className="mt-[40px] flex justify-center gap-[48px] max-md:flex-col max-md:gap-[24px]">
                                <div>
                                    <p className="font-primary font-[600] text-[14px] text-[#5645F5] uppercase tracking-wide">Payment Rail</p>
                                    <p className="mt-[8px] font-primary font-[400] text-[16px] text-[#302D53]">{country.primaryPaymentRail}</p>
                                </div>
                                <div>
                                    <p className="font-primary font-[600] text-[14px] text-[#5645F5] uppercase tracking-wide">Settlement</p>
                                    <p className="mt-[8px] font-primary font-[400] text-[16px] text-[#302D53]">{country.settlementSpeed}</p>
                                </div>
                            </div> */}
                        </div>
                    </div>
                </div>
            </section>

            {/* Mobile Money - Only show for countries with mobile money */}
            {/* {country.hasMobileMoney && (
                <section className="pb-[80px]">
                    <div className="max-content">
                        <div className="container">
                            <div className="bg-[#CAC5FC] rounded-[32px] p-[48px] max-md:p-[32px] text-center">
                                <p className="font-secondary font-[400] text-[28px] leading-[36px] text-[#2A0079]">
                                    Mobile Money Enabled
                                </p>
                                <p className="mt-[16px] text-[#302D53] font-primary font-[400] text-[16px] leading-[26px] max-w-[600px] mx-auto">
                                    {country.name} supports mobile money — send and receive using just a phone number, no bank account required.
                                </p>
                            </div>
                        </div>
                    </div>
                </section>
            )} */}

            {/* Exchange Rate & Payment Methods */}
            <section className="pb-[80px]">
                <div className="max-content">
                    <div className="container">
                        {/* Exchange Rate Card */}
                        <div className="bg-[#040218] rounded-[32px] p-[48px] max-md:p-[32px]">
                            <div className="flex items-center justify-between max-md:flex-col max-md:gap-[32px]">
                                <div className="flex items-center gap-[20px]">
                                    <Image
                                        src={country.flag}
                                        alt={`${country.name} flag`}
                                        width={56}
                                        height={56}
                                        className="w-[56px] h-[56px] rounded-[12px] object-cover"
                                    />
                                    <div>
                                        <p className="font-secondary font-[400] text-[28px] leading-[36px] text-white">
                                            {country.name}
                                        </p>
                                        <p className="font-primary font-[400] text-[16px] leading-[24px] text-[#A9A6B8]">
                                            {country.currency.name} ({country.currency.code})
                                        </p>
                                    </div>
                                </div>
                                <div className="text-right max-md:text-center">
                                    <p className="font-primary font-[500] text-[12px] text-[#45D5F5] uppercase tracking-wide mb-[8px]">
                                        Exchange Rate
                                    </p>
                                    <p className="font-grotesk font-[500] text-[48px] leading-[56px] max-md:text-[36px] text-white">
                                        {formatExchangeRate(country)}
                                    </p>
                                </div>
                            </div>

                            {/* Payment Methods - inline */}
                            <div className="mt-[48px] pt-[32px] border-t border-white/10 grid grid-cols-2 max-md:grid-cols-1 gap-[40px]">
                                <div>
                                    <p className="font-primary font-[600] text-[14px] text-[#45D5F5] uppercase tracking-wide mb-[16px]">
                                        How to Send
                                    </p>
                                    <p className="font-primary font-[400] text-[16px] leading-[28px] text-white/80">
                                        {country.sendMethods.join(' • ')}
                                    </p>
                                </div>
                                <div>
                                    <p className="font-primary font-[600] text-[14px] text-[#45D5F5] uppercase tracking-wide mb-[16px]">
                                        How to Receive
                                    </p>
                                    <p className="font-primary font-[400] text-[16px] leading-[28px] text-white/80">
                                        {country.receiveMethods.join(' • ')}
                                    </p>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* Countries Supported */}
            <section className="pb-[80px]">
                <div className="max-content">
                    <div className="container">
                        <div className="text-center mb-[40px]">
                            <p className="font-secondary font-[400] text-[28px] leading-[36px] text-[#2A0079]">
                                {totalCountries} Countries Supported
                            </p>
                        </div>

                        <div className="grid grid-cols-5 max-lg:grid-cols-4 max-md:grid-cols-3 max-sm:grid-cols-2 gap-[12px]">
                            {countryData.map((c) => (
                                <Link
                                    key={c.code}
                                    href={`/countries/${c.code.toLowerCase()}`}
                                    className={`flex items-center gap-[10px] p-[12px] rounded-[12px] transition-all ${c.code === country.code
                                        ? 'bg-[#5645F5] text-white'
                                        : 'bg-white text-[#302D53] hover:bg-[#CAC5FC]'
                                        }`}
                                >
                                    <Image
                                        src={c.flag}
                                        alt={c.name}
                                        width={28}
                                        height={28}
                                        className="w-[28px] h-[28px] rounded-[4px] object-cover"
                                    />
                                    <span className="font-primary font-[500] text-[14px]">{c.name}</span>
                                </Link>
                            ))}
                        </div>
                    </div>
                </div>
            </section>
            <JoinUs />
            <Faq />
            <FooterTop />
        </div>
    );
}
