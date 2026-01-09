import Faq from "./faq";
import FooterTop from "./footerTop";
import HomeHero from "./hero";
import HomeProducts from "./homeProducts";
import JoinUs from "./joinUs";
import HomePartners from "./homePartners";
import HomeValueProp from "./homeValueProp";
import HomeStats from "./homeStats";
import HomeDevelopers from "./homeDevelopers";
import HomeSecurity from "./homeSecurity";

export default function Page() {
  return (
    <div className="bg-[#F6F5FE]">
      <HomeHero />
      <HomePartners />
      <HomeProducts />
      <HomeValueProp />
      <HomeSecurity />
      {/* <HomeStats /> */}
      {/* <HomeDevelopers /> */}
      <JoinUs />
      <Faq />
      <FooterTop />
    </div>
  );
}
