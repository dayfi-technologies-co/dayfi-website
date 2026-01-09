"use client";

import React, { useState } from "react";
import Image from "next/image";
import JoinUs from "../(landing)/joinUs";
import Faq from "../(landing)/faq";
import FooterTop from "../(landing)/footerTop";

export default function ContactUs() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    const emailBody = `Name: ${formData.name}%0D%0AEmail: ${formData.email}%0D%0A%0D%0AMessage:%0D%0A${formData.message}`;
    const mailtoLink = `mailto:support@dayfi.co?subject=${encodeURIComponent(formData.subject || "Contact from Dayfi Website")}&body=${emailBody}`;
    
    window.location.href = mailtoLink;
  };

  return (
    <div className="bg-[#F6F5FE] pt-[64px]">
      {/* Hero Section */}
      <div className="max-content">
        <div className="container">
          <div className="bg-[url('/assets/png/faqHome.png')] bg-cover bg-no-repeat flex justify-center py-[80px] px-[20px] max-xlsm:py-[50px] rounded-[50px] w-full">
            <div className="max-w-[683px] flex flex-col items-center">
              <p className="font-secondary text-center font-[400] text-[60px] leading-[86px] max-md:text-[30px] max-md:leading-[48px] text-[#2A0079]">
                Let&apos;s {""}
                <span className="text-[#5645F5]">Connect</span> and {""}
                <span className="text-[#5645F5]">Talk!</span>
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Contact Content */}
      <div className="max-content pt-[32px]">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-[32px]">
            {/* Contact Info */}
            <div className="p-[40px] bg-[#E9E7FE] rounded-[50px] max-xlsm:p-[24px]">
              <p className="font-secondary font-[400] text-[24px] leading-[32px] text-[#2A0079] mb-[8px]">
                Let&apos;s Start a Conversation
              </p>
              <p className="font-primary text-[16px] text-[#302D53]/70 leading-[24px] mb-[32px]">
                Whether you&apos;re curious about our services, need help with a transaction, 
                or want to explore partnership opportunities, we&apos;re here to help.
              </p>

              {/* Contact Cards */}
              <div className="space-y-[16px]">
                <div className="flex items-start gap-4 p-[20px] bg-white rounded-[20px]">
                  <div className="w-[48px] h-[48px] rounded-full bg-[#5645F5]/10 flex items-center justify-center flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M4 4H20C21.1 4 22 4.9 22 6V18C22 19.1 21.1 20 20 20H4C2.9 20 2 19.1 2 18V6C2 4.9 2.9 4 4 4Z" stroke="#5645F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M22 6L12 13L2 6" stroke="#5645F5" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-primary font-[600] text-[16px] text-[#2A0079] mb-1">
                      Email Us
                    </p>
                    <a 
                      href="mailto:support@dayfi.co" 
                      className="font-primary text-[14px] text-[#5645F5] hover:underline"
                    >
                      support@dayfi.co
                    </a>
                    <p className="font-primary text-[13px] text-[#302D53]/60 mt-1">
                      We typically respond within 24 hours
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-[20px] bg-white rounded-[20px]">
                  <div className="w-[48px] h-[48px] rounded-full bg-[#95DBC4]/30 flex items-center justify-center flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M21 10C21 17 12 23 12 23C12 23 3 17 3 10C3 7.61305 3.94821 5.32387 5.63604 3.63604C7.32387 1.94821 9.61305 1 12 1C14.3869 1 16.6761 1.94821 18.364 3.63604C20.0518 5.32387 21 7.61305 21 10Z" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 13C13.6569 13 15 11.6569 15 10C15 8.34315 13.6569 7 12 7C10.3431 7 9 8.34315 9 10C9 11.6569 10.3431 13 12 13Z" stroke="#10B981" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-primary font-[600] text-[16px] text-[#2A0079] mb-1">
                      Our Coverage
                    </p>
                    <p className="font-primary text-[14px] text-[#302D53]/80">
                      Serving 20+ African Countries
                    </p>
                    <p className="font-primary text-[13px] text-[#302D53]/60 mt-1">
                      Nigeria, Ghana, Kenya, South Africa & more
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 p-[20px] bg-white rounded-[20px]">
                  <div className="w-[48px] h-[48px] rounded-full bg-[#FFADD2]/30 flex items-center justify-center flex-shrink-0">
                    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M12 6V12L16 14" stroke="#EC4899" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div>
                    <p className="font-primary font-[600] text-[16px] text-[#2A0079] mb-1">
                      Response Time
                    </p>
                    <p className="font-primary text-[14px] text-[#302D53]/80">
                      24/7 Support Available
                    </p>
                    <p className="font-primary text-[13px] text-[#302D53]/60 mt-1">
                      We&apos;re always here to help you
                    </p>
                  </div>
                </div>
              </div>

              {/* Social Links */}
              <div className="mt-[32px]">
                <p className="font-primary font-[600] text-[16px] text-[#2A0079] mb-4">
                  Follow Us
                </p>
                <div className="flex gap-3">
                  <a 
                    href="https://twitter.com/dayfi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center hover:bg-[#5645F5] transition-all group"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" fill="currentColor" className="text-[#302D53] group-hover:text-white"/>
                    </svg>
                  </a>
                  <a 
                    href="https://linkedin.com/company/dayfi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center hover:bg-[#5645F5] transition-all group"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <path d="M16 8C17.5913 8 19.1174 8.63214 20.2426 9.75736C21.3679 10.8826 22 12.4087 22 14V21H18V14C18 13.4696 17.7893 12.9609 17.4142 12.5858C17.0391 12.2107 16.5304 12 16 12C15.4696 12 14.9609 12.2107 14.5858 12.5858C14.2107 12.9609 14 13.4696 14 14V21H10V14C10 12.4087 10.6321 10.8826 11.7574 9.75736C12.8826 8.63214 14.4087 8 16 8Z" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M6 9H2V21H6V9Z" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M4 6C5.10457 6 6 5.10457 6 4C6 2.89543 5.10457 2 4 2C2.89543 2 2 2.89543 2 4C2 5.10457 2.89543 6 4 6Z" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                  <a 
                    href="https://instagram.com/dayfi" 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="w-[44px] h-[44px] rounded-full bg-white flex items-center justify-center hover:bg-[#5645F5] transition-all group"
                  >
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                      <rect x="2" y="2" width="20" height="20" rx="5" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M16 11.37C16.1234 12.2022 15.9813 13.0522 15.5938 13.799C15.2063 14.5458 14.5931 15.1514 13.8416 15.5297C13.0901 15.9079 12.2384 16.0396 11.4078 15.9059C10.5771 15.7723 9.80976 15.3801 9.21484 14.7852C8.61992 14.1902 8.22773 13.4229 8.09407 12.5922C7.9604 11.7615 8.09207 10.9099 8.47033 10.1584C8.84859 9.40685 9.45419 8.79374 10.201 8.40624C10.9478 8.01874 11.7978 7.87659 12.63 8C13.4789 8.12588 14.2649 8.52146 14.8717 9.12831C15.4785 9.73515 15.8741 10.5211 16 11.37Z" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                      <path d="M17.5 6.5H17.51" stroke="currentColor" className="text-[#302D53] group-hover:text-white" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </a>
                </div>
              </div>
            </div>

            {/* Contact Form */}
            <div className="p-[40px] bg-white rounded-[50px] max-xlsm:p-[24px]">
              <p className="font-secondary font-[400] text-[24px] leading-[32px] text-[#2A0079] mb-[8px]">
                Send Us a Message
              </p>
              <p className="font-primary text-[14px] text-[#302D53]/60 mb-[32px]">
                Fill out the form below and we&apos;ll get back to you shortly.
              </p>

              <form onSubmit={handleSubmit} className="space-y-[20px]">
                <div>
                  <label className="block font-primary font-[500] text-[14px] text-[#302D53] mb-2">
                    Your Name *
                  </label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    placeholder="John Doe"
                    className="w-full px-[16px] py-[14px] rounded-[16px] border border-[#E5E5E5] bg-[#F6F5FE]/50 font-primary text-[15px] text-[#302D53] placeholder:text-[#302D53]/40 focus:outline-none focus:border-[#5645F5] focus:ring-2 focus:ring-[#5645F5]/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block font-primary font-[500] text-[14px] text-[#302D53] mb-2">
                    Email Address *
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    placeholder="john@example.com"
                    className="w-full px-[16px] py-[14px] rounded-[16px] border border-[#E5E5E5] bg-[#F6F5FE]/50 font-primary text-[15px] text-[#302D53] placeholder:text-[#302D53]/40 focus:outline-none focus:border-[#5645F5] focus:ring-2 focus:ring-[#5645F5]/20 transition-all"
                  />
                </div>

                <div>
                  <label className="block font-primary font-[500] text-[14px] text-[#302D53] mb-2">
                    Subject *
                  </label>
                  <select
                    name="subject"
                    value={formData.subject}
                    onChange={handleChange}
                    required
                    className="w-full px-[16px] py-[14px] rounded-[16px] border border-[#E5E5E5] bg-[#F6F5FE]/50 font-primary text-[15px] text-[#302D53] focus:outline-none focus:border-[#5645F5] focus:ring-2 focus:ring-[#5645F5]/20 transition-all appearance-none cursor-pointer"
                  >
                    <option value="">Select a topic</option>
                    <option value="General Inquiry">General Inquiry</option>
                    <option value="Partnership Opportunity">Partnership Opportunity</option>
                    <option value="Technical Support">Technical Support</option>
                    <option value="Transaction Issue">Transaction Issue</option>
                    <option value="Feedback">Feedback</option>
                    <option value="Other">Other</option>
                  </select>
                </div>

                <div>
                  <label className="block font-primary font-[500] text-[14px] text-[#302D53] mb-2">
                    Your Message *
                  </label>
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleChange}
                    required
                    rows={5}
                    placeholder="Tell us how we can help you..."
                    className="w-full px-[16px] py-[14px] rounded-[16px] border border-[#E5E5E5] bg-[#F6F5FE]/50 font-primary text-[15px] text-[#302D53] placeholder:text-[#302D53]/40 focus:outline-none focus:border-[#5645F5] focus:ring-2 focus:ring-[#5645F5]/20 transition-all resize-none"
                  />
                </div>

                <button
                  type="submit"
                  className="btn-primary w-full flex items-center justify-center gap-2"
                >
                  <span>Send Message</span>
                  {/* <Image
                    src="/assets/svg/nextRoundArrow.svg"
                    alt="arrow"
                    width={20}
                    height={18}
                    className="w-[20px] h-[18px]"
                  /> */}
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>

      <JoinUs />
      <Faq />
      <FooterTop />
    </div>
  );
}
