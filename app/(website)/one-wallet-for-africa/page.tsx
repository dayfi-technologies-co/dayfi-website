import React from "react";
import SwapSteps from "../currency-swap/swapSteps";
import JoinUs from "../(landing)/joinUs";
import Faq from "../(landing)/faq";
import FooterTop from "../(landing)/footerTop";
import OneWalletHero from "./currenciesHero";

const steps = [
  {
    img: "",
    title: "Select your preferred wallet",
    description:
      "Choose from multiple currency wallets within a single Dayfi account to send or receive funds across Africa.",
  },
  {
    img: "",
    title: "Send or receive instantly",
    description:
      "Transfer money seamlessly between countries using local currencies—no complicated conversions needed.",
  },
  {
    img: "",
    title: "Track everything in one place",
    description: "Monitor all your transactions and balances across currencies from your unified dashboard.",
  },
];
function Page() {
  return (
    <div className="bg-[#F6F5FE] pt-[64px]">
      <OneWalletHero />
      <SwapSteps steps={steps} />
      <JoinUs />
      <Faq />
      <FooterTop />
    </div>
  );
}

export default Page;
