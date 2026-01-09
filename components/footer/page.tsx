"use client";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";

export const footerDataA = {
  heading: "Our Products",
  list: [
    {
      title: "Swap Currency",
      path: "/currency-swap",
    },
    {
      title: "Transfer Funds",
      path: "/money-transfer",
    },
    {
      title: "One Wallet for Africa",
      path: "/one-wallet-for-africa",
    },
    {
      title: "Send with Dayfi ID",
      path: "/send-with-dayfi-id",
    },
  ],
};

export const footerDataB = {
  heading: "Company",
  list: [
    {
      title: "About Us",
      path: "/about-us",
    },
    {
      title: "FAQs",
      path: "/faqs",
    },
    {
      title: "Our Blog",
      path: "/blog",
    },
    {
      title: "Developers",
      path: "/developers",
    },
    // {
    //   title: "Investors",
    //   path: "/investors",
    // },
  ],
};

export const footerCountries = {
  heading: "Countries",
  list: [
    { title: "Nigeria", path: "/countries/ng" },
    // { title: "Ghana", path: "/countries/gh" },
    { title: "Kenya", path: "/countries/ke" },
    { title: "South Africa", path: "/countries/za" },
    { title: "Tanzania", path: "/countries/tz" },
    { title: "Uganda", path: "/countries/ug" },
  ],
  moreCount: 15,
};

export const footerDataC = {
  heading: "Contact",
  email: "support@dayfi.co",
  country: "Nigeria",
  address: "371, Borno Way, Alagomeji, Yaba, Lagos",
};

export const footerLegalLinks = [
  {
    title: "Privacy Policy",
    path: "/privacy-policy",
  },
  {
    title: "Terms of Use",
    path: "/terms-of-use",
  },
];

export const footerSocialIcons = [
  {
    name: "x",
    link: "https://twitter.com/dayfi",
  },
  {
    name: "linkedin",
    link: "https://linkedin.com/company/dayfi",
  },
  {
    name: "instagram",
    link: "https://instagram.com/dayfi",
  },
];

export default function Footer() {
  const router = useRouter();

  return (
    <footer className=" w-full bg-[#E9E7FE]  pt-[40px] pb-[40px]">
      <div className="max-content">
        <div className="container">
          <div className="flex gap-[87px] max-mdxl:flex-col max-mdxl:gap-[40px]">
            <div className="w-[389px] max-xlsm:w-full ">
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
              <div className="">
                <p className="mt-[16px] font-primary font-[400] text-[14px] leading-[20px] text-[#5A5775]">
                  Dayfi offers a reliable way to send and receive money from any
                  part of the world. We eliminate the risks and hiccups
                  associated with online transactions by delivering a cheap,
                  quick, and secure portal for completing financial obligations.
                </p>
                <p className="mt-[16px] font-primary font-[400] text-[12px] leading-[16px] text-[#5A5775]">
                  © 2026 Dayfi Technologies Co. All rights reserved.
                </p>
              </div>
            </div>

            <div className="flex gap-[35px] max-mdxl:flex-wrap ">
              <div className="w-[170px]">
                <p className="font-tertiary font-[700] text-[16px] leading-[24px] text-[#2A0079]">
                  {footerDataA?.heading.toUpperCase()}
                </p>
                <div className="mt-[16px] flex flex-col gap-[19px]">
                  {footerDataA?.list?.map((item, i) => (
                    <Link
                      key={i}
                      href={item?.path}
                      className="text-[#5A5775] font-primary font-[300] text-[16px] leading-[24px] hover:text-[#5645F5] transition-colors"
                    >
                      {item?.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="w-[130px]">
                <p className="font-tertiary font-[700] text-[16px] leading-[24px] text-[#2A0079]">
                  {footerDataB?.heading.toUpperCase()}
                </p>
                <div className="mt-[16px] flex flex-col gap-[19px]">
                  {footerDataB?.list?.map((item, i) => (
                    <Link
                      key={i}
                      href={item?.path}
                      className="text-[#5A5775] font-primary font-[300] text-[16px] leading-[24px] hover:text-[#5645F5] transition-colors"
                    >
                      {item?.title}
                    </Link>
                  ))}
                </div>
              </div>

              <div className="w-[130px]">
                <p className="font-tertiary font-[700] text-[16px] leading-[24px] text-[#2A0079]">
                  {footerCountries?.heading.toUpperCase()}
                </p>
                <div className="mt-[16px] flex flex-col gap-[19px]">
                  {footerCountries?.list?.map((item, i) => (
                    <Link
                      key={i}
                      href={item?.path}
                      className="text-[#5A5775] font-primary font-[300] text-[16px] leading-[24px] hover:text-[#5645F5] transition-colors"
                    >
                      {item?.title}
                    </Link>
                  ))}
                  <span className="text-[#5645F5] font-primary font-[400] text-[16px] leading-[24px]">
                    +{footerCountries?.moreCount} more
                  </span>
                </div>
              </div>

              <div className="w-[250px] max-sm:w-full">
                <p className="font-tertiary font-[700] text-[16px] leading-[24px] text-[#2A0079]">
                  {footerDataC?.heading.toUpperCase()}
                </p>
                <div className="mt-[16px]">
                  <div>
                    <a href={`mailto:${footerDataC?.email}`} className="hover:text-[#5645F5] transition-colors">
                      <p className="text-[#5A5775] font-primary font-[300] text-[16px] leading-[24px] cursor-pointer hover:text-[#5645F5]">
                        {footerDataC?.email}
                      </p>
                    </a>
                    <p className="mt-[19px] text-[#5A5775] font-primary font-[700] text-[16px] leading-[24px]">
                      {footerDataC?.country}
                    </p>

                    <p className="mt-[19px] text-[#5A5775] font-primary font-[300] text-[16px] leading-[24px] cursor-pointer">
                      {footerDataC?.address}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Socials */}
      <div className="max-content">
        <div className="container">
          <div className="w-full flex flex-col items-end max-mdxl:items-start">
            <div className="flex gap-[8px] mt-[24px] max-xlsm:mt-[32px]">
              <a
                href="https://x.com/UseDayfi"
                target="_blank"
                rel="noopener noreferrer"
                className="w-[42px] h-[42px] rounded-full bg-[#CAC5FC] flex items-center justify-center hover:bg-[#5645F5] transition-all group"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor" className="text-[#302D53] group-hover:text-white" />
                </svg>
              </a>
              <a
                href="https://www.linkedin.com/company/daily-finance-dayfi/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-[42px] h-[42px] rounded-full bg-[#CAC5FC] flex items-center justify-center hover:bg-[#5645F5] transition-all group"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M6 9H2V21H6V9Z" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
              <a
                href="https://www.instagram.com/dayfipay/"
                target="_blank"
                rel="noopener noreferrer"
                className="w-[42px] h-[42px] rounded-full bg-[#CAC5FC] flex items-center justify-center hover:bg-[#5645F5] transition-all group"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M16 11.37C16.1234 12.2022 15.9813 13.0522 15.5938 13.799C15.2063 14.5458 14.5931 15.1514 13.8416 15.5297C13.0901 15.9079 12.2384 16.0396 11.4078 15.9059C10.5771 15.7723 9.80976 15.3801 9.21484 14.7852C8.61992 14.1902 8.22773 13.4229 8.09407 12.5922C7.9604 11.7615 8.09207 10.9099 8.47033 10.1584C8.84859 9.40685 9.45419 8.79374 10.201 8.40624C10.9478 8.01874 11.7978 7.87659 12.63 8C13.4789 8.12588 14.2649 8.52146 14.8717 9.12831C15.4785 9.73515 15.8741 10.5211 16 11.37Z" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                  <path d="M17.5 6.5H17.51" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </a>
            </div>
            <div className="flex items-center max-xlsm:flex-wrap gap-[16px] mt-[16px]">
              {footerLegalLinks?.map((link, i) => (
                <Link
                  key={i}
                  href={link?.path}
                  className="font-primary font-[400] text-[14px] leading-[20px] text-[#5A5775] hover:text-[#5645F5] transition-colors"
                >
                  {link?.title}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
