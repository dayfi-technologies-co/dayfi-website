"use client";
import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useRouter } from "next/navigation";

const navLinks = [
  { name: "Our Products", hasDropdown: true, href: "/products" },
  { name: "Countries", hasDropdown: true, href: "/countries", dropdownType: "countries" },
  { name: "Developers", hasDropdown: false, href: "/developers" },
  { name: "About Us", hasDropdown: false, href: "/about-us" },
  { name: "FAQs", hasDropdown: false, href: "/faqs" },
];

const productDropdownItems = [
  { name: "Swap Currency", href: "/currency-swap" },
  { name: "Transfer Funds", href: "/money-transfer" },
  { name: "One Wallet for Africa", href: "/one-wallet-for-africa" },
  { name: "Send with Dayfi ID", href: "/send-with-dayfi-id" },
];

const supportedCountries = [
  { code: "BJ", name: "Benin", flag: "/assets/icons/svgs/world_flags/benin.svg" },
  { code: "BW", name: "Botswana", flag: "/assets/icons/svgs/world_flags/botswana.svg" },
  { code: "BF", name: "Burkina Faso", flag: "/assets/icons/svgs/world_flags/burkina faso.svg" },
  { code: "CM", name: "Cameroon", flag: "/assets/icons/svgs/world_flags/cameroon.svg" },
  // { code: "CA", name: "Canada", flag: "/assets/icons/svgs/world_flags/canada.svg" },
  { code: "CG", name: "Congo", flag: "/assets/icons/svgs/world_flags/republic of the congo.svg" },
  { code: "CD", name: "DR Congo", flag: "/assets/icons/svgs/world_flags/democratic republic of congo.svg" },
  { code: "GA", name: "Gabon", flag: "/assets/icons/svgs/world_flags/gabon.svg" },
  { code: "GH", name: "Ghana", flag: "/assets/icons/svgs/world_flags/ghana.svg" },
  { code: "CI", name: "Ivory Coast", flag: "/assets/icons/svgs/world_flags/ivory coast.svg" },
  { code: "KE", name: "Kenya", flag: "/assets/icons/svgs/world_flags/kenya.svg" },
  { code: "MW", name: "Malawi", flag: "/assets/icons/svgs/world_flags/malawi.svg" },
  { code: "ML", name: "Mali", flag: "/assets/icons/svgs/world_flags/mali.svg" },
  { code: "NG", name: "Nigeria", flag: "/assets/icons/svgs/world_flags/nigeria.svg" },
  { code: "RW", name: "Rwanda", flag: "/assets/icons/svgs/world_flags/rwanda.svg" },
  { code: "SN", name: "Senegal", flag: "/assets/icons/svgs/world_flags/senegal.svg" },
  { code: "ZA", name: "South Africa", flag: "/assets/icons/svgs/world_flags/south africa.svg" },
  { code: "TZ", name: "Tanzania", flag: "/assets/icons/svgs/world_flags/tanzania.svg" },
  { code: "TG", name: "Togo", flag: "/assets/icons/svgs/world_flags/togo.svg" },
  { code: "UG", name: "Uganda", flag: "/assets/icons/svgs/world_flags/uganda.svg" },
  // { code: "GB", name: "United Kingdom", flag: "/assets/icons/svgs/world_flags/united kingdom.svg" },
  // { code: "US", name: "United States", flag: "/assets/icons/svgs/world_flags/united states.svg" },
  { code: "ZM", name: "Zambia", flag: "/assets/icons/svgs/world_flags/zambia.svg" },
];

export default function Header() {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isProductDropdownOpen, setIsProductDropdownOpen] = useState(false);
  const [isCountriesDropdownOpen, setIsCountriesDropdownOpen] = useState(false);
  const [isMobileProductDropdownOpen, setIsMobileProductDropdownOpen] =
    useState(false);
  const [isMobileCountriesDropdownOpen, setIsMobileCountriesDropdownOpen] =
    useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);
  const countriesDropdownRef = useRef<HTMLDivElement>(null);

  const router = useRouter();

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsProductDropdownOpen(false);
      }
      if (
        countriesDropdownRef.current &&
        !countriesDropdownRef.current.contains(event.target as Node)
      ) {
        setIsCountriesDropdownOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  const handleMobileNavigate = (href: string) => {
    setIsMobileProductDropdownOpen(false);
    setIsMobileCountriesDropdownOpen(false);
    router.push(href);
    setIsMobileMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full bg-white backdrop-blur-[100px] py-[22px]">
      <div className="max-content">
        <div className="container">
          <div className="flex items-center justify-between">
            <div
              className="flex items-center gap-2 cursor-pointer"
              onClick={() => router.push("/")}
            >
              <div className="cursor-pointer">
                <Image
                  src="/logo.svg"
                  blurDataURL="/logo.svg"
                  priority
                  unoptimized={false}
                  alt="image"
                  width={26}
                  height={26}
                />
              </div>
              <span className="font-primary text-[24px] font-[700] text-[#19156F]">
                dayfi
              </span>
            </div>

            {/* Desktop Navigation */}
            <nav className="max-mdxl:hidden flex items-center gap-[48px] relative">
              {navLinks.map((link) => (
                <div key={link.name} className="relative">
                  {link.hasDropdown ? (
                    link.dropdownType === "countries" ? (
                      <div>
                        <button className="font-tertiary font-[500] text-[16px] leading-[24px] text-[#838197]">
                          <div
                            className="flex items-center gap-1 cursor-pointer"
                            onClick={() =>
                              setIsCountriesDropdownOpen(!isCountriesDropdownOpen)
                            }
                          >
                            <span>{link.name}</span>
                            <Image
                              src="/assets/down.svg"
                              blurDataURL="/logo.svg"
                              priority
                              unoptimized={false}
                              alt="image"
                              width={20}
                              height={20}
                            />
                          </div>
                        </button>
                        {isCountriesDropdownOpen && (
                          <div
                            ref={countriesDropdownRef}
                            className="absolute top-full left-1/2 -translate-x-1/2 cursor-pointer mt-2 w-[480px] bg-white border border-gray-200 rounded-md shadow-lg z-50 p-4"
                          >
                            <p className="font-tertiary font-[600] text-[14px] text-[#2A0079] mb-3">Supported Countries</p>
                            <div className="grid grid-cols-3 gap-2 max-h-[320px] overflow-y-auto">
                              {supportedCountries.map((country) => (
                                <div
                                  key={country.code}
                                  className="flex items-center gap-2 px-2 py-2 rounded-md hover:bg-gray-100 cursor-pointer"
                                  onClick={() => {
                                    router.push(`/countries/${country.code.toLowerCase()}`);
                                    setIsCountriesDropdownOpen(false);
                                  }}
                                >
                                  <Image
                                    src={country.flag}
                                    alt={country.name}
                                    width={20}
                                    height={20}
                                    className="w-[20px] h-[20px] rounded-sm object-cover"
                                  />
                                  <span className="font-tertiary font-[500] text-[13px] leading-[20px] text-[#838197]">
                                    {country.name}
                                  </span>
                                </div>
                              ))}
                            </div>
                          </div>
                        )}
                      </div>
                    ) : (
                      <div>
                        <button className="font-tertiary font-[500] text-[16px] leading-[24px] text-[#838197]">
                          <div
                            className="flex items-center gap-1 cursor-pointer"
                            onClick={() =>
                              setIsProductDropdownOpen(!isProductDropdownOpen)
                            }
                          >
                            <span>{link.name}</span>
                            <Image
                              src="/assets/down.svg"
                              blurDataURL="/logo.svg"
                              priority
                              unoptimized={false}
                              alt="image"
                              width={20}
                              height={20}
                            />
                          </div>
                        </button>
                        {isProductDropdownOpen && (
                          <div
                            ref={dropdownRef}
                            className="absolute top-full left-0 cursor-pointer mt-2 w-48 bg-white border border-gray-200 rounded-md shadow-lg z-50"
                          >
                            {productDropdownItems.map((item) => (
                              <span
                                onClick={() => {
                                  router.push(item.href);
                                  setIsProductDropdownOpen(false);
                                }}
                                key={item.name}
                                className="block px-4 py-2 cursor-pointer font-tertiary font-[500] text-[16px] leading-[24px] text-[#838197] hover:bg-gray-100"
                              >
                                {item.name}
                              </span>
                            ))}
                          </div>
                        )}
                      </div>
                    )
                  ) : (
                    <Link
                      href={link.href}
                      className="font-tertiary font-[500] text-[16px] leading-[24px] text-[#838197]"
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}
            </nav>

            <div className="max-mdxl:hidden block">
              <a
                href="https://app.dayfi.co"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="btn-primary">Get Started</button>
              </a>
            </div>

            {/* Mobile Menu Button */}
            <button
              className="max-mdxl:block hidden p-2"
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            >
              {isMobileMenuOpen ? (
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12M6 12h12"
                  />
                </svg>
              ) : (
                <svg
                  className="w-6 h-6 text-gray-600"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M4 6h16M4 12h16M4 18h16"
                  />
                </svg>
              )}
            </button>
          </div>

          {/* Mobile Navigation */}
          {isMobileMenuOpen && (
            <div className="hidden max-mdxl:block bg-[#FFFFFF] mt-[30px] border-t-[2px] relative overflow-hidden border-[#02122E1A]  h-screen w-full pt-[30px]">
              <nav className="flex flex-col gap-4">
                {navLinks.map((link) => (
                  <div key={link.name}>
                    {link.hasDropdown ? (
                      link.dropdownType === "countries" ? (
                        <div>
                          <div className="font-tertiary font-[500] text-[16px] leading-[24px] text-[#838197] cursor-pointer w-full text-left">
                            <div
                              className="flex items-center gap-1 cursor-pointer"
                              onClick={(e) => {
                                e.stopPropagation();
                                setIsMobileCountriesDropdownOpen(
                                  !isMobileCountriesDropdownOpen
                                );
                              }}
                            >
                              <span>{link.name}</span>
                              <Image
                                src="/assets/down.svg"
                                blurDataURL="/logo.svg"
                                priority
                                unoptimized={false}
                                alt="image"
                                width={20}
                                height={20}
                                className={`transition-transform ${isMobileCountriesDropdownOpen ? 'rotate-180' : ''}`}
                              />
                            </div>
                          </div>
                          {isMobileCountriesDropdownOpen && (
                            <div className="ml-4 mt-2 space-y-2 max-h-[200px] overflow-y-auto">
                              {supportedCountries.map((country) => (
                                <div
                                  key={country.code}
                                  onClick={() => {
                                    router.push(`/countries/${country.code.toLowerCase()}`);
                                    setIsMobileCountriesDropdownOpen(false);
                                    setIsMobileMenuOpen(false);
                                  }}
                                  className="flex items-center gap-2 py-1 font-tertiary font-[500] text-[14px] leading-[20px] text-[#838197] hover:bg-gray-100"
                                >
                                  <Image
                                    src={country.flag}
                                    alt={country.name}
                                    width={18}
                                    height={18}
                                    className="w-[18px] h-[18px] rounded-sm object-cover"
                                  />
                                  <span>{country.name}</span>
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      ) : (
                        <div>
                          <div className="font-tertiary font-[500] text-[16px] leading-[24px] text-[#838197] cursor-pointer w-full text-left">
                            <div
                              className="flex items-center gap-1 cursor-pointer"
                              onClick={(e) => {
                                e.stopPropagation();
                                setIsMobileProductDropdownOpen(
                                  !isMobileProductDropdownOpen
                                );
                              }}
                            >
                              <span>{link.name}</span>
                              <Image
                                src="/assets/down.svg"
                                blurDataURL="/logo.svg"
                                priority
                                unoptimized={false}
                                alt="image"
                                width={20}
                                height={20}
                                className={`transition-transform ${isMobileProductDropdownOpen ? 'rotate-180' : ''}`}
                              />
                            </div>
                          </div>
                          {isMobileProductDropdownOpen && (
                            <div className="ml-4 mt-2 space-y-2">
                              {productDropdownItems.map((item) => (
                                <div
                                  key={item.name}
                                  onClick={() => handleMobileNavigate(item.href)}
                                  className="block font-tertiary font-[500] text-[16px] leading-[24px] text-[#838197] hover:bg-gray-100"
                                >
                                  {item.name}
                                </div>
                              ))}
                            </div>
                          )}
                        </div>
                      )
                    ) : (
                      <div
                        onClick={() => handleMobileNavigate(link.href)}
                        className="font-tertiary font-[500] text-[16px] leading-[24px] text-[#838197] hover:bg-gray-100"
                      >
                        {link.name}
                      </div>
                    )}
                  </div>
                ))}

                <div>
                  <a
                    href="https://app.dayfi.co"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="btn-primary">Get Started</button>
                  </a>
                </div>
              </nav>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}
