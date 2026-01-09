import React from "react";
import BlogHero from "./blogHero";
import BlogArticles from "./blogArticles";
import FooterTop from "../(landing)/footerTop";
import JoinUs from "../(landing)/joinUs";
import Faq from "../(landing)/faq";

export default function Blog() {
  return (
    <div className="bg-[#F6F5FE] pt-[64px]">
      <BlogHero />
      <BlogArticles />
      <JoinUs />
      <Faq />
      <FooterTop />
    </div>
  );
}
