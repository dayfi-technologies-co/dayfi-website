import React from "react";
import BlogHero from "./blogHero";
import BlogArticles from "./blogArticles";
import JoinUs from "../(landing)/joinUs";
import Faq from "../(landing)/faq";
import FooterTop from "../(landing)/footerTop";

export default function Blog() {
  return (
    <div className="bg-[#F6F5FE]">
      <BlogHero />
      <BlogArticles />
      <JoinUs />
      <Faq />
      <FooterTop />
    </div>
  );
}
