import { blogData } from "@/db/blogData";
import Image from "next/image";
import Link from "next/link";
import React from "react";

function BlogArticles() {
  // Featured article is the first one
  const featuredArticle = blogData[0];
  // Rest of the articles for the grid
  const gridArticles = blogData.slice(1);

  return (
    <div className="max-content pt-[56px]">
      <div className="container">
        {/* Header */}
        <div className="flex flex-col items-center">
          <div className="relative inline-block mb-[8px]">
            <h3 className="text-[#5645F5] font-tertiary font-[700] text-[20px] leading-[28px] relative z-10">
              Latest Insights{" "}
            </h3>
            {/* Blue accent line behind text */}
            <div className="absolute inset-0 bg-[#45D5F5] h-[4px] top-[70%] transform -translate-y-[100%] opacity-60"></div>
          </div>

          <div className="w-[400px] max-xlsm:w-full relative">
            <p className="font-secondary text-center font-[400] text-[30px] leading-[48px] text-[#2A0079]">
              From Our Blog{" "}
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

          <p className="mt-[10px] w-[600px] text-center max-xlsm:w-full text-[#302D53] font-primary font-[400] text-[16px] leading-[24px]">
            Stay informed with the latest news, tips, and insights on cross-border payments, fintech, and building wealth across Africa.
          </p>
        </div>

        {/* Featured Article */}
        <div className="mt-[48px]">
          <Link 
            href={`/blog/${featuredArticle.slug}`} 
            className="group cursor-pointer block bg-white rounded-[30px] overflow-hidden hover:shadow-xl transition-all duration-300"
          >
            <div className="flex max-mdxl:flex-col">
              <div className="w-1/2 max-mdxl:w-full">
                <Image
                  src={featuredArticle.img}
                  blurDataURL={featuredArticle.img}
                  priority
                  unoptimized={false}
                  alt={featuredArticle.title}
                  width={600}
                  height={400}
                  className="w-full h-[400px] max-mdxl:h-[300px] object-cover"
                />
              </div>
              <div className="w-1/2 max-mdxl:w-full p-[40px] max-xlsm:p-[24px] flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 mb-[16px]">
                  <span className="bg-[#5645F5] text-white font-primary font-[500] text-[12px] px-3 py-1 rounded-full">
                    Featured
                  </span>
                  <span className="font-primary font-[400] text-[14px] text-[#5645F5]">
                    {featuredArticle.readTime}
                  </span>
                </div>
                <p className="font-primary font-[400] text-[14px] leading-[20px] text-[#5645F5]">
                  {featuredArticle.tag}
                </p>
                <p className="mt-[12px] font-tertiary font-[700] text-[28px] leading-[36px] max-xlsm:text-[22px] max-xlsm:leading-[30px] text-[#2A0079] group-hover:text-[#5645F5] transition-colors">
                  {featuredArticle.title}
                </p>
                <p className="mt-[16px] font-primary font-[400] text-[16px] leading-[26px] text-[#302D53]">
                  {featuredArticle.excerpt}
                </p>
                <div className="mt-[24px] flex items-center gap-[12px]">
                  <div className="w-[36px] h-[36px] rounded-full bg-[#CAC5FC] flex items-center justify-center text-[#2A0079] font-primary font-[600] text-[12px]">
                    {featuredArticle.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <div>
                    <p className="font-primary font-[500] text-[14px] leading-[18px] text-[#2A0079]">
                      {featuredArticle.author}
                    </p>
                    <p className="font-primary font-[400] text-[12px] leading-[16px] text-[#5A5775]">
                      {featuredArticle.date}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </Link>
        </div>

        {/* Article Grid - 3 columns */}
        <div className="mt-[64px] mb-[64px] grid grid-cols-3 max-mdxl:grid-cols-2 max-xlsm:grid-cols-1 gap-[32px]">
          {gridArticles.map((item, index) => (
            <Link 
              href={`/blog/${item.slug}`} 
              key={index} 
              className="group cursor-pointer bg-white rounded-[24px] overflow-hidden hover:shadow-lg transition-all duration-300"
            >
              <div className="relative overflow-hidden">
                <Image
                  src={item.img}
                  blurDataURL={item.img}
                  priority
                  unoptimized={false}
                  alt={item.title}
                  width={400}
                  height={280}
                  className="w-full h-[220px] object-cover group-hover:scale-105 transition-transform duration-500"
                />
                <div className="absolute top-[16px] right-[16px]">
                  <span className="bg-white/90 backdrop-blur-sm font-primary font-[400] text-[12px] text-[#5645F5] px-3 py-1 rounded-full">
                    {item.readTime}
                  </span>
                </div>
              </div>
              <div className="p-[24px]">
                <p className="font-primary font-[400] text-[12px] leading-[16px] text-[#5645F5]">
                  {item.tag}
                </p>
                <p className="mt-[8px] font-tertiary font-[700] text-[18px] leading-[26px] text-[#2A0079] group-hover:text-[#5645F5] transition-colors line-clamp-2">
                  {item.title}
                </p>
                <p className="mt-[12px] font-primary font-[400] text-[14px] leading-[22px] text-[#302D53] line-clamp-2">
                  {item.excerpt}
                </p>
                <div className="mt-[20px] pt-[16px] border-t border-[#E9E7FE] flex items-center justify-between">
                  <div className="flex items-center gap-[8px]">
                    <div className="w-[28px] h-[28px] rounded-full bg-[#CAC5FC] flex items-center justify-center text-[#2A0079] font-primary font-[600] text-[10px]">
                      {item.author.split(' ').map(n => n[0]).join('')}
                    </div>
                    <p className="font-primary font-[500] text-[12px] leading-[16px] text-[#2A0079]">
                      {item.author}
                    </p>
                  </div>
                  <p className="font-primary font-[400] text-[12px] leading-[16px] text-[#5A5775]">
                    {item.date}
                  </p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </div>
    </div>
  );
}

export default BlogArticles;
