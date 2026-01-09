"use client";
import React, { useEffect, useState, useRef } from "react";
import Image from "next/image";
import Link from "next/link";

const stats = [
  {
    value: 1000,
    suffix: "+",
    label: "Active Users",
    description: "Ready to transact",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M17 21V19C17 17.9391 16.5786 16.9217 15.8284 16.1716C15.0783 15.4214 14.0609 15 13 15H5C3.93913 15 2.92172 15.4214 2.17157 16.1716C1.42143 16.9217 1 17.9391 1 19V21" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M9 11C11.2091 11 13 9.20914 13 7C13 4.79086 11.2091 3 9 3C6.79086 3 5 4.79086 5 7C5 9.20914 6.79086 11 9 11Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M23 21V19C22.9993 18.1137 22.7044 17.2528 22.1614 16.5523C21.6184 15.8519 20.8581 15.3516 20 15.13" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M16 3.13C16.8604 3.35031 17.623 3.85071 18.1676 4.55232C18.7122 5.25392 19.0078 6.11683 19.0078 7.005C19.0078 7.89318 18.7122 8.75608 18.1676 9.45769C17.623 10.1593 16.8604 10.6597 16 10.88" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-[#5645F5] to-[#8B7BF7]",
  },
  {
    value: 20,
    suffix: "+",
    label: "African Countries",
    description: "Expanding coverage",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <circle cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="2"/>
        <path d="M2 12H22" stroke="currentColor" strokeWidth="2" strokeLinecap="round"/>
        <path d="M12 2C14.5013 4.73835 15.9228 8.29203 16 12C15.9228 15.708 14.5013 19.2616 12 22C9.49872 19.2616 8.07725 15.708 8 12C8.07725 8.29203 9.49872 4.73835 12 2Z" stroke="currentColor" strokeWidth="2"/>
      </svg>
    ),
    gradient: "from-[#10B981] to-[#34D399]",
  },
  {
    value: 99.9,
    suffix: "%",
    label: "Uptime",
    description: "Reliable infrastructure",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M22 12H18L15 21L9 3L6 12H2" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-[#45D5F5] to-[#67E8F9]",
  },
  {
    value: 24,
    suffix: "/7",
    label: "Support",
    description: "Always available",
    icon: (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
        <path d="M12 22C12 22 20 18 20 12V5L12 2L4 5V12C4 18 12 22 12 22Z" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        <path d="M12 8V12L14 14" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    ),
    gradient: "from-[#EC4899] to-[#F472B6]",
  },
];

function AnimatedCounter({ value, suffix, isVisible }: { value: number; suffix: string; isVisible: boolean }) {
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (!isVisible) return;
    
    const duration = 2000;
    const steps = 60;
    const stepDuration = duration / steps;
    const increment = value / steps;
    let current = 0;

    const timer = setInterval(() => {
      current += increment;
      if (current >= value) {
        setCount(value);
        clearInterval(timer);
      } else {
        setCount(Math.floor(current * 10) / 10);
      }
    }, stepDuration);

    return () => clearInterval(timer);
  }, [value, isVisible]);

  return (
    <span>
      {Number.isInteger(value) ? Math.floor(count).toLocaleString() : count.toFixed(1)}
      {suffix}
    </span>
  );
}

function HomeStats() {
  const [isVisible, setIsVisible] = useState(false);
  const sectionRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true);
        }
      },
      { threshold: 0.2 }
    );

    if (sectionRef.current) {
      observer.observe(sectionRef.current);
    }

    return () => observer.disconnect();
  }, []);

  return (
    <div ref={sectionRef}>
      <section className="py-[100px] bg-gradient-to-br from-[#040218] via-[#0D0830] to-[#040218] relative overflow-hidden">
        {/* Animated background elements */}
        <style jsx>{`
          @keyframes float {
            0%, 100% { transform: translateY(0px); }
            50% { transform: translateY(-15px); }
          }
          @keyframes pulse {
            0%, 100% { opacity: 0.3; transform: scale(1); }
            50% { opacity: 0.5; transform: scale(1.05); }
          }
          @keyframes rotate-slow {
            from { transform: rotate(0deg); }
            to { transform: rotate(360deg); }
          }
          .float-1 { animation: float 6s ease-in-out infinite; }
          .float-2 { animation: float 8s ease-in-out infinite 1s; }
          .pulse-bg { animation: pulse 4s ease-in-out infinite; }
          .rotate-slow { animation: rotate-slow 30s linear infinite; }
        `}</style>

        {/* Background decorative elements */}
        <div className="absolute top-[20%] left-[10%] w-[400px] h-[400px] bg-[#5645F5]/8 rounded-full blur-[120px] pulse-bg"></div>
        <div className="absolute bottom-[20%] right-[10%] w-[350px] h-[350px] bg-[#45D5F5]/8 rounded-full blur-[100px] pulse-bg" style={{ animationDelay: '2s' }}></div>
        
        {/* Floating geometric shapes */}
        <div className="absolute top-[15%] right-[15%] w-[80px] h-[80px] border border-[#5645F5]/20 rounded-full float-1 max-lg:hidden"></div>
        <div className="absolute bottom-[25%] left-[12%] w-[60px] h-[60px] border border-[#45D5F5]/20 rounded-[16px] rotate-45 float-2 max-lg:hidden"></div>
        <div className="absolute top-[50%] right-[8%] w-[40px] h-[40px] bg-[#EC4899]/10 rounded-full float-1 max-lg:hidden" style={{ animationDelay: '0.5s' }}></div>

        {/* Rotating ring */}
        <div className="absolute top-[30%] left-[5%] w-[150px] h-[150px] border border-dashed border-[#5645F5]/10 rounded-full rotate-slow max-lg:hidden"></div>
        
        <div className="max-content relative z-10">
          <div className="container">
            <div className="flex flex-col items-center">
              {/* Header */}
              <div className="relative inline-block mb-[8px]">
                <h3 className="text-[#45D5F5] font-tertiary font-[700] text-[20px] leading-[28px] relative z-10">
                  Platform Metrics
                </h3>
                <div className="absolute inset-0 bg-[#5645F5] h-[4px] top-[70%] transform -translate-y-[100%] opacity-60"></div>
              </div>

              <div className="max-w-[550px] relative">
                <p className="font-secondary text-center font-[400] text-[36px] leading-[48px] max-xlsm:text-[28px] max-xlsm:leading-[38px] text-white">
                  Building momentum{" "}
                  <span className="text-[#45D5F5]">across Africa</span>
                </p>
                <Image
                  src="/assets/svg/productStar.svg"
                  blurDataURL="/assets/svg/productStar.svg"
                  priority
                  unoptimized={false}
                  alt="star"
                  width={23}
                  height={23}
                  className="absolute top-0 -right-8 w-[23px] h-[23px] max-lg:hidden"
                />
              </div>

              <p className="mt-[16px] max-w-[600px] text-center text-[#A9A6B8] font-primary font-[400] text-[16px] leading-[26px]">
                Our traction speaks for itself. Join thousands ready to experience seamless cross-border payments.
              </p>

              {/* Stats Grid */}
              <div className="mt-[56px] w-full max-w-[1000px] grid grid-cols-4 max-lg:grid-cols-2 max-sm:grid-cols-1 gap-[20px]">
                {stats.map((stat, index) => (
                  <div
                    key={index}
                    className="group relative bg-white/[0.03] backdrop-blur-sm border border-white/10 rounded-[24px] p-[32px] flex flex-col items-center text-center hover:border-[#5645F5]/50 hover:bg-white/[0.06] transition-all duration-500"
                    style={{ 
                      transitionDelay: `${index * 100}ms`,
                      opacity: isVisible ? 1 : 0,
                      transform: isVisible ? 'translateY(0)' : 'translateY(20px)'
                    }}
                  >
                    {/* Icon with gradient background */}
                    <div className={`w-[56px] h-[56px] rounded-[14px] bg-gradient-to-br ${stat.gradient} flex items-center justify-center text-white mb-[20px] group-hover:scale-110 transition-transform duration-300`}>
                      {stat.icon}
                    </div>
                    
                    {/* Animated number */}
                    <p className="font-secondary font-[400] text-[42px] leading-[52px] text-white">
                      <AnimatedCounter value={stat.value} suffix={stat.suffix} isVisible={isVisible} />
                    </p>
                    
                    {/* Label */}
                    <p className="mt-[8px] font-tertiary font-[600] text-[16px] leading-[24px] text-white">
                      {stat.label}
                    </p>
                    
                    {/* Description */}
                    <p className="mt-[4px] font-primary font-[400] text-[13px] leading-[20px] text-[#A9A6B8]">
                      {stat.description}
                    </p>

                    {/* Subtle glow on hover */}
                    <div className={`absolute inset-0 rounded-[24px] bg-gradient-to-br ${stat.gradient} opacity-0 group-hover:opacity-[0.08] transition-opacity duration-500 -z-10`}></div>
                  </div>
                ))}
              </div>

              {/* Bottom CTA */}
              <div className="mt-[60px] flex flex-col items-center">
                <p className="text-[#A9A6B8] font-primary font-[400] text-[14px] mb-[16px]">
                  Ready to be part of the movement?
                </p>
                <Link 
                  href="/investors" 
                  className="group flex items-center gap-[8px] text-[#45D5F5] font-tertiary font-[600] text-[16px] hover:text-[#5645F5] transition-colors duration-300"
                >
                  Learn about investing
                  <svg 
                    width="20" 
                    height="20" 
                    viewBox="0 0 24 24" 
                    fill="none" 
                    xmlns="http://www.w3.org/2000/svg"
                    className="group-hover:translate-x-1 transition-transform duration-300"
                  >
                    <path d="M5 12H19M19 12L12 5M19 12L12 19" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default HomeStats;
