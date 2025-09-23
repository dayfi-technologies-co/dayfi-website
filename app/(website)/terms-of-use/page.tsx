import React from "react";
import FooterTop from "../(landing)/footerTop";
import JoinUs from "../(landing)/joinUs";
import TermOfUseHero from "./termOfUseHero";
import Terms from "./terms";

export default function TermsOfUse() {
  return (
    <div className="bg-[#F6F5FE]">
      <TermOfUseHero />
      <Terms />
      <JoinUs />
      <FooterTop />
    </div>
  );
}
