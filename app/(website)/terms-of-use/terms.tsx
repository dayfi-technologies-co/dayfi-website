"use client";
import { useRef, useState } from "react";
import Policy from "./policy";
import TermsOfUseList from "./termsOfUse";
import PolicyUse from "./policyUse";

export default function Terms() {
  const [selectedGroup, setSelectedGroup] = useState<string>("Privacy Policy");

  const policyRef = useRef<HTMLDivElement>(null);
  const termsOfUseRef = useRef<HTMLDivElement>(null);
  const policyUseRef = useRef<HTMLDivElement>(null);

  const groups = ["Privacy Policy", "Terms of Use", "Acceptable Use Policy"];

  const handleGroupClick = (group: string) => {
    setSelectedGroup(group);

    // Scroll to the corresponding section
    switch (group) {
      case "Privacy Policy":
        policyRef.current?.scrollIntoView({ behavior: "smooth" });
        break;
      case "Terms of Use":
        termsOfUseRef.current?.scrollIntoView({ behavior: "smooth" });
        break;
      case "Acceptable Use Policy":
        policyUseRef.current?.scrollIntoView({ behavior: "smooth" });
        break;
      case "Privacy Policy":
        // Scroll to top if "All" is selected
        window.scrollTo({ top: 0, behavior: "smooth" });
        break;
      default:
        break;
    }
  };

  return (
    <div className="max-content pt-[64px] pb-[100px]">
      <div className="container">
        <div className="flex justify-center">
          <div className="w-full max-w-6xl flex gap-8 max-mdxl:flex-col">
            {/* Sidebar */}
            <div className="">
              <div className="w-[249px] max-mdxl:hidden block bg-[#E9E7FE] rounded-[20px] p-4 shadow-sm">
                <ul className="flex flex-col gap-[16px]">
                  {groups.map((group) => (
                    <li key={group}>
                      <button
                        onClick={() => handleGroupClick(group)}
                        className={`block w-full cursor-pointer text-left rounded-md text-[16px] leading-[24px] font-[700] transition-colors duration-200 ${
                          selectedGroup === group
                            ? "text-[#2A0079]"
                            : "text-[#5A5775]"
                        }`}
                      >
                        {group}
                      </button>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="max-mdxl:block hidden">
                <select
                  value={selectedGroup}
                  onChange={(e) => handleGroupClick(e.target.value)}
                  className="w-full p-3 border border-[#D9D3FF] rounded-md bg-white text-[#2A0079] focus:outline-none focus:ring-2 focus:ring-[#BDB6FB]"
                >
                  {groups.map((group) => (
                    <option key={group} value={group}>
                      {group}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="max-w-[609px] max-xlsm:w-full">
              <div ref={policyRef}>
                <Policy />
              </div>
              <div ref={termsOfUseRef}>
                <TermsOfUseList />
              </div>
              <div ref={policyUseRef}>
                <PolicyUse />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
