import React from "react";
import Link from "next/link";

const apiFeatures = [
    {
        title: "RESTful API",
        description: "Modern, well-documented REST APIs for seamless integration with your existing systems.",
    },
    {
        title: "Secure Webhooks",
        description: "Real-time event notifications with cryptographic verification for transaction updates.",
    },
    {
        title: "Analytics Dashboard",
        description: "Comprehensive reporting and analytics to track your transaction volumes and patterns.",
    },
    {
        title: "Multi-Currency Support",
        description: "Handle transactions in multiple African and international currencies through one API.",
    },
    {
        title: "Sandbox Environment",
        description: "Test your integration thoroughly with our fully-featured sandbox environment.",
    },
    {
        title: "SDKs & Libraries",
        description: "Official SDKs for Node.js, Python, PHP, and more to speed up your integration.",
    },
];

function DevelopersFeatures() {
    return (
        <div className="max-content pt-[48px] pb-[80px]">
            <div className="container">
                {/* Code Preview Card */}
                <div className="bg-[#040218] rounded-[24px] p-[32px] mb-[48px]">
                    <div className="flex items-center gap-[8px] mb-[24px]">
                        <div className="w-[12px] h-[12px] rounded-full bg-[#FF5F56]"></div>
                        <div className="w-[12px] h-[12px] rounded-full bg-[#FFBD2E]"></div>
                        <div className="w-[12px] h-[12px] rounded-full bg-[#27CA40]"></div>
                        <span className="ml-[12px] font-primary text-[14px] text-[#A9A6B8]">transfer.js</span>
                    </div>
                    <pre className="font-mono text-[14px] leading-[24px] text-[#A9A6B8] overflow-x-auto">
                        <code>
                            {`// Initialize Dayfi Transfer
const dayfi = require('dayfi-sdk');

const transfer = await dayfi.transfers.create({
  amount: 50000,
  currency: 'NGN',
  destination: {
    country: 'KE',
    currency: 'KES',
    account: '****4532'
  },
  reference: 'INV-2024-001'
});

console.log(transfer.status);
// => "processing"`}
                        </code>
                    </pre>
                </div>

                {/* Features Grid */}
                <div className="grid grid-cols-3 max-md:grid-cols-2 max-sm:grid-cols-1 gap-[24px]">
                    {apiFeatures.map((feature, index) => (
                        <div
                            key={index}
                            className="bg-white rounded-[20px] p-[32px]"
                        >
                            <p className="font-secondary font-[400] text-[20px] leading-[28px] text-[#2A0079]">
                                {feature.title}
                            </p>
                            <p className="mt-[12px] font-primary font-[400] text-[16px] leading-[24px] text-[#302D53]">
                                {feature.description}
                            </p>
                        </div>
                    ))}
                </div>

                {/* CTA */}
                <div className="mt-[48px] text-center">
                    <Link href="/contact-us" className="btn-primary inline-block">
                        Get In Touch
                    </Link>
                </div>
            </div>
        </div>
    );
}

export default DevelopersFeatures;
