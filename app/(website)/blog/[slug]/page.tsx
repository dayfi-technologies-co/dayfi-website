import { blogData } from "@/db/blogData";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import FooterTop from "../../(landing)/footerTop";
import React from "react";

export function generateStaticParams() {
  return blogData.map((post) => ({
    slug: post.slug,
  }));
}

function parseMarkdown(content: string) {
  // Simple markdown parsing for headings, bold, lists, and paragraphs
  const lines = content.trim().split('\n');
  const elements: React.ReactNode[] = [];
  let currentList: string[] = [];
  let listKey = 0;

  const flushList = () => {
    if (currentList.length > 0) {
      elements.push(
        <ul key={`list-${listKey++}`} className="list-disc list-inside space-y-2 my-4 text-[#302D53] font-primary text-[16px] leading-[28px]">
          {currentList.map((item, i) => (
            <li key={i} dangerouslySetInnerHTML={{ __html: item.replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#2A0079]">$1</strong>') }} />
          ))}
        </ul>
      );
      currentList = [];
    }
  };

  lines.forEach((line, index) => {
    const trimmedLine = line.trim();
    
    if (trimmedLine === '') {
      flushList();
      return;
    }

    if (trimmedLine.startsWith('## ')) {
      flushList();
      elements.push(
        <h2 key={index} className="font-tertiary font-[700] text-[28px] leading-[36px] text-[#2A0079] mt-[40px] mb-[16px]">
          {trimmedLine.replace('## ', '')}
        </h2>
      );
    } else if (trimmedLine.startsWith('### ')) {
      flushList();
      elements.push(
        <h3 key={index} className="font-tertiary font-[600] text-[22px] leading-[30px] text-[#2A0079] mt-[32px] mb-[12px]">
          {trimmedLine.replace('### ', '')}
        </h3>
      );
    } else if (trimmedLine.startsWith('- ')) {
      currentList.push(trimmedLine.replace('- ', ''));
    } else if (trimmedLine.startsWith('---')) {
      flushList();
      elements.push(
        <hr key={index} className="my-[40px] border-[#E9E7FE]" />
      );
    } else if (trimmedLine.startsWith('*') && trimmedLine.endsWith('*') && !trimmedLine.startsWith('**')) {
      flushList();
      elements.push(
        <p key={index} className="font-primary italic text-[16px] leading-[28px] text-[#5645F5] my-4">
          {trimmedLine.replace(/^\*|\*$/g, '')}
        </p>
      );
    } else {
      flushList();
      const formattedLine = trimmedLine.replace(/\*\*(.*?)\*\*/g, '<strong class="text-[#2A0079]">$1</strong>');
      elements.push(
        <p key={index} className="font-primary text-[16px] leading-[28px] text-[#302D53] my-4" dangerouslySetInnerHTML={{ __html: formattedLine }} />
      );
    }
  });

  flushList();
  return elements;
}

export default async function BlogPost({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const post = blogData.find((p) => p.slug === slug);

  if (!post) {
    notFound();
  }

  return (
    <div className="bg-[#F6F5FE] pt-[64px]">
      {/* Hero Section */}
      <div className="max-content">
        <div className="container">
          <div className="bg-[url('/assets/png/blogHeroBg.png')] bg-cover bg-no-repeat py-[80px] px-[40px] max-xlsm:px-[20px] max-xlsm:py-[50px] rounded-[50px] w-full">
            <div className="max-w-[800px] mx-auto">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-[#5645F5] font-primary font-[500] text-[14px] mb-[24px] hover:underline"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Back to Blog
              </Link>
              <p className="font-primary font-[400] text-[14px] leading-[20px] text-[#5645F5] mb-[12px]">
                {post.tag}
              </p>
              <h1 className="font-secondary font-[400] text-[48px] leading-[60px] max-md:text-[32px] max-md:leading-[42px] text-[#2A0079]">
                {post.title}
              </h1>
              <p className="mt-[20px] font-primary font-[400] text-[18px] leading-[28px] text-[#302D53]">
                {post.excerpt}
              </p>
              <div className="mt-[32px] flex items-center gap-[16px] flex-wrap">
                <div className="flex items-center gap-[8px]">
                  <div className="w-[40px] h-[40px] rounded-full bg-[#5645F5] flex items-center justify-center text-white font-primary font-[600]">
                    {post.author.split(' ').map(n => n[0]).join('')}
                  </div>
                  <span className="font-primary font-[500] text-[14px] text-[#2A0079]">{post.author}</span>
                </div>
                <span className="text-[#CAC5FC]">•</span>
                <span className="font-primary font-[400] text-[14px] text-[#5A5775]">{post.date}</span>
                <span className="text-[#CAC5FC]">•</span>
                <span className="font-primary font-[400] text-[14px] text-[#5645F5]">{post.readTime}</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Article Content */}
      <div className="max-content py-[64px]">
        <div className="container">
          <div className="max-w-[800px] mx-auto">
            <Image
              src={post.img}
              blurDataURL={post.img}
              priority
              unoptimized={false}
              alt={post.title}
              width={800}
              height={450}
              className="w-full h-[450px] rounded-[30px] overflow-hidden object-cover mb-[40px]"
            />
            
            <article className="prose-custom">
              {parseMarkdown(post.content)}
            </article>

            {/* Share & CTA */}
            <div className="mt-[64px] bg-[#E9E7FE] rounded-[20px] p-[32px] text-center">
              <p className="font-secondary font-[400] text-[24px] leading-[32px] text-[#2A0079]">
                Ready to experience seamless payments?
              </p>
              <p className="mt-[12px] font-primary font-[400] text-[16px] leading-[24px] text-[#302D53]">
                Join thousands of users who are already enjoying fast, secure cross-border transfers with Dayfi.
              </p>
              <a
                href="https://app.dayfi.co"
                target="_blank"
                rel="noopener noreferrer"
              >
                <button className="mt-[20px] btn-primary inline-flex items-center gap-2">
                  Get Started
                  <Image
                    src="/assets/svg/nextRoundArrow.svg"
                    alt="arrow"
                    width={22}
                    height={20}
                    className="w-[22px] h-[20px]"
                  />
                </button>
              </a>
            </div>

            {/* Back to Blog */}
            <div className="mt-[40px] flex justify-center">
              <Link
                href="/blog"
                className="inline-flex items-center gap-2 text-[#5645F5] font-primary font-[500] text-[16px] hover:underline"
              >
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <path d="M19 12H5M5 12L12 19M5 12L12 5" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
                Back to All Articles
              </Link>
            </div>
          </div>
        </div>
      </div>

      <FooterTop />
    </div>
  );
}
