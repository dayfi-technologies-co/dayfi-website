import { blogData } from "@/db/blogData";
import Image from "next/image";
import React from "react";

function BlogArticles() {
  return (
    <div className="max-content pt-[56px]">
      <div className="container">
        <div className="flex flex-col items-center">
          <div className="relative inline-block mb-[8px]">
            <h3 className="text-[#5645F5] font-tertiary font-[700] text-[20px] leading-[28px] relative z-10">
              All time faves{" "}
            </h3>
            {/* Blue accent line behind text */}
            <div className="absolute inset-0 bg-[#45D5F5] h-[4px] top-[70%] transform -translate-y-[100%] opacity-60"></div>
          </div>

          <div className="w-[400px] max-xlsm:w-full relative">
            <p className="font-secondary  text-center font-[400] text-[30px] leading-[48px] text-[#2A0079]">
              Spotlight Stories{" "}
            </p>
            <Image
              src="/assets/svg/productStar.svg"
              blurDataURL="/assets/svg/productStar.svg"
              priority
              unoptimized={false}
              alt="image"
              width={23}
              height={23}
              className="absolute top-0 right-4 w-[23px] h-[23px]"
            />{" "}
          </div>
        </div>

        <div className="mt-[88px] grid grid-cols-3 max-mdxl:grid-cols-2 max-xlsm:grid-cols-1 gap-[60px]">
          {blogData?.map((item, index) => (
            <div key={index} className="">
              <Image
                src={item.img}
                blurDataURL={item.img}
                priority
                unoptimized={false}
                alt="image"
                width={395}
                height={360}
                className="w-[395px] h-[360px]  max-xlsm:w-full rounded-[30px] overflow-hidden object-cover"
              />{" "}
              <p className="mt-[16px] font-primary font-[400] text-[14px] leading-[20px] text-[#3A25F4]">
                {item.tag}
              </p>
              <p className="mt-[1px] max-h-[90px] font-tertiary font-[700] text-[20px] leading-[28px] max-xlsm:text-[16px] max-xlsm:leading-[24px] text-[#2A0079]">
                {item.title}
              </p>
              <div className="mt-[42px] flex justify-between items-center">
                <p className=" font-primary font-[400] text-[14px] leading-[20px] text-[#3A25F4]">
                  {item.date}
                </p>
                <p className=" font-primary font-[400] text-[14px] leading-[20px] text-[#3A25F4]">
                  Gbenga Olaibi
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogArticles;
