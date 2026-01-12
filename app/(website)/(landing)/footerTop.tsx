import Image from "next/image";
import React from "react";

function FooterTop() {
  return (
    <div className="max-content pb-[63px]">
      <div className="container">
        <div className="bg-[url('/assets/svg/footerPattern.svg')] bg-[#040218] px-[64px] max-md:px-[20px] pt-[30px] rounded-[50px] w-full overflow-hidden">
          <div className="w-full h-full flex justify-between items-center max-md:flex-col max-md:gap-[20px]">
            <div className="">
              {" "}
              <p className="max-w-[516px] max-xlsm:w-full font-secondary  text-left font-[400] text-[30px] leading-[48px] max-xlsm:text-[20px] max-xlsm:leading-[30px] max-xlsm:text-center text-white">
                Ready to move money across Africa?
              </p>
              <div className="max-w-[230px] max-xlsm:w-full flex flex-col items-center mt-[35px]">
                <Image
                  src="/assets/svg/comingArrow.svg"
                  blurDataURL="/assets/svg/comingArrow.svg"
                  priority
                  unoptimized={false}
                  alt="image"
                  width={17}
                  height={37}
                  className="mt-[4px] w-[17px] h-[37px] mb-[36px]"
                />
                <div className="flex justify-center mt-[0px]">
                  <a
                    href="https://app.dayfi.co"
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <button className="btn-primary flex justify-center items-center gap-2">
                      Get Started{" "}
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
            <Image
              src="/assets/svg/footerPhone.svg"
              blurDataURL="/assets/svg/footerPhone.svg"
              priority
              unoptimized={false}
              alt="image"
              width={355}
              height={315}
              className="w-[355px] h-[315px]"
            />{" "}
          </div>
        </div>
      </div>
    </div>
  );
}

export default FooterTop;
