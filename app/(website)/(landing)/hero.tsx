"use client";
import Image from "next/image";
import React from "react";

function HomeHero() {
  return (
    <div className="bg-white relative overflow-hidden min-h-[800px] max-lg:min-h-[700px] max-xlsm:min-h-[600px]">
      {/* Animated gradient styles */}
      <style jsx>{`
        @keyframes shimmer {
          0% { background-position: -200% center; }
          100% { background-position: 200% center; }
        }
        .gradient-text {
          background: linear-gradient(90deg, #2A0079 0%, #5645F5 25%, #45D5F5 50%, #5645F5 75%, #2A0079 100%);
          background-size: 200% auto;
          -webkit-background-clip: text;
          -webkit-text-fill-color: transparent;
          background-clip: text;
          animation: shimmer 4s linear infinite;
        }
        @keyframes pulse-glow {
          0%, 100% { box-shadow: 0 0 0 0 rgba(86, 69, 245, 0.4); }
          50% { box-shadow: 0 0 20px 5px rgba(86, 69, 245, 0.2); }
        }
        .btn-glow:hover {
          animation: pulse-glow 1.5s ease-in-out infinite;
        }
        @keyframes float {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-5px); }
        }
        .float-badge {
          animation: float 3s ease-in-out infinite;
        }
      `}</style>
      {/* <div className="relative w-full h-[784px]">
      </div> */}
      <div className="absolute inset-0 w-full h-full">
        <Image
          src="/assets/png/heroBg.png"
          blurDataURL="/assets/png/heroBg.png"
          priority
          unoptimized={false}
          alt="Hero background"
          fill
          className="object-cover object-center max-xlsm:blur-sm"
        />
      </div>
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2">
        <div className="flex items-center justify-center h-full  w-full">
          <div className="max-content">
            <div className="container">
              <div className="flex flex-col items-center w-[721px] max-mdxl:w-[500px] max-xlsm:w-[400px] max-sm:w-[270px]">
                {/* Floating Badge/Pill */}
                <div className="float-badge mb-[24px] inline-flex items-center gap-[8px] bg-[#F6F5FE] border border-[#CAC5FC] rounded-full px-[16px] py-[8px]">
                   <span className="w-[8px] h-[8px] bg-[#45D5F5] rounded-full animate-pulse"></span>
                  <span className="font-primary font-[500] text-[14px] leading-[20px] text-[#5645F5]">
                    The Future of African Payments
                  </span>
                
                </div>

                <p className="font-secondary text-center font-[400] text-[60px] leading-[86px] max-mdxl:text-[40px] max-mdxl:leading-[50px] max-xlsm:text-[30px] max-xlsm:leading-[40px] text-[#2A0079]">
                  Send Money{" "}
                  <span className="gradient-text">Without Borders</span>
                </p>
                <p className="mt-[32px] mr-[32px] ml-[32px] font-primary text-center font-[400] text-[16px] leading-[24px] text-[#302D53]">
                  Seamless international payments for everyone. <br />Send, receive, and manage money across Africa and beyond with Dayfi&apos;s secure platform.
                </p>

                {/* Social Proof Indicators */}
                <div className="mt-[24px] flex items-center gap-[12px]">
                  <div className="flex -space-x-[8px]">
                    <div className="w-[32px] h-[32px] rounded-full bg-[#CAC5FC] border-[2px] border-white flex items-center justify-center">
                      <span className="text-[12px]">👩🏾</span>
                    </div>
                    <div className="w-[32px] h-[32px] rounded-full bg-[#95DBC4] border-[2px] border-white flex items-center justify-center">
                      <span className="text-[12px]">👨🏿</span>
                    </div>
                    <div className="w-[32px] h-[32px] rounded-full bg-[#FFADD2] border-[2px] border-white flex items-center justify-center">
                      <span className="text-[12px]">👩🏽</span>
                    </div>
                    <div className="w-[32px] h-[32px] rounded-full bg-[#5645F5] border-[2px] border-white flex items-center justify-center text-white font-primary font-[600] text-[10px]">
                      +1K
                    </div>
                  </div>
                  <span className="font-primary font-[400] text-[12px] text-[#302D53]">
                    Active Users
                  </span>
                </div>


                <a
                  href="https://app.dayfi.co"
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <button className="mt-[68px] btn-primary !w-auto font-primary group flex items-center justify-center gap-[8px]">
                    Start Sending Money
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

                <p className="mt-[40px] font-primary text-center font-[400] text-[12px] leading-[16px] text-[#5A5775]">
                  Coming to
                </p>
                <Image
                  src="/assets/svg/comingArrow.svg"
                  blurDataURL="/assets/svg/comingArrow.svg"
                  priority
                  unoptimized={false}
                  alt="image"
                  width={17}
                  height={37}
                  className="mt-[4px] w-[17px] h-[37px]"
                />
                <div className="mt-[3px] flex items-center justify-center max-sm:flex-wrap gap-[8px]">
                  <button className="btn-secondary !w-auto !py-[10px] flex items-center justify-center gap-[5px]">
                    <Image
                      src="/assets/svg/appstore.svg"
                      blurDataURL="/assets/svg/appstore.svg"
                      priority
                      unoptimized={false}
                      alt="image"
                      width={13}
                      height={15}
                      className="w-[13px] h-[15px]"
                    />{" "}
                    App Store{" "}
                  </button>
                  <button className="btn-secondary !w-auto !py-[10px] flex items-center justify-center gap-[5px]">
                    <Image
                      src="/assets/svg/playstore.svg"
                      blurDataURL="/assets/svg/playstore.svg"
                      priority
                      unoptimized={false}
                      alt="image"
                      width={17}
                      height={17}
                      className="w-[17px] h-[17px]"
                    />{" "}
                    Play Store{" "}
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default HomeHero;
