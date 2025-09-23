import React from "react";

function TermOfUseHero() {
  return (
    <div className="max-content">
      <div className="container">
        <div className="bg-[url('/assets/png/termsOfServiceHeroBg.png')] bg-cover bg-no-repeat flex justify-center  py-[105px] px-[20px] max-xlsm:py-[50px] rounded-[50px] w-full">
          <div className="max-w-[736px] flex flex-col items-center">
            <p className="font-secondary  text-center font-[400] text-[60px] leading-[86px] max-md:text-[30px] max-md:leading-[48px] text-[#2A0079]">
              Terms & Conditions
            </p>
            <p className="max-w-[322px] mt-[6px] text-center max-xlsm:w-full text-[#302D53] font-primary font-[400] text-[16px] leading-[24px]">
              UPDATED: 20th July, 2023
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default TermOfUseHero;
