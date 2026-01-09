import React from "react";
import FooterTop from "../(landing)/footerTop";
import DevelopersHero from "./developersHero";
import DevelopersFeatures from "./developersFeatures";
import HomeDevelopers from "../(landing)/homeDevelopers";

export default function Developers() {
    return (
        <div className="bg-[#F6F5FE] pt-[64px]">
            <DevelopersHero />
            <DevelopersFeatures />
            {/* <HomeDevelopers /> */}
            <FooterTop />
        </div>
    );
}
