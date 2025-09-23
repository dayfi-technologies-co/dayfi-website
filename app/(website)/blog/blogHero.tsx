import React from "react";

function BlogHero() {
  return (
    <div className="max-content">
      <div className="container">
        <div className="bg-[url('/assets/png/blogHeroBg.png')] bg-cover bg-no-repeat flex justify-center  py-[130px] px-[20px] max-xlsm:py-[60px] rounded-[50px] w-full">
          <div className="max-w-[728px] flex flex-col items-center">
            <p className="font-secondary  text-center font-[400] text-[60px] leading-[86px] max-md:text-[30px] max-md:leading-[48px] text-[#2A0079]">
              <span className="text-[#5645F5]">Dayfi</span> Blog
            </p>
            <p className="max-w-[322px] mt-[6px] text-center max-xlsm:w-full text-[#302D53] font-primary font-[400] text-[16px] leading-[24px]">
              News, app update, funding and every gist on Dayfi will be found
              here
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default BlogHero;
