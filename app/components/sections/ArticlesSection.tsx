"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";

const articlesData = [
  {
    id: 1,
    title: "Andres Meneses Celebrates Binance's 5th Anniversary",
    excerpt: "Binance -- the biggest exchange in the world with over $10 billion daily trade volume, celebrated its fifth anniversary in Paris on July 8, and it generated a huge buzz in the celebrity world.",
    image: "/articles/A_1.webp",
    category: "Technology",
    author: "Sarah Chen",
    authorImage: "/articles/author-1.jpg",
    publishDate: "March 15, 2024",
    readTime: "8 min read",
    tags: ["AI", "Web Development", "Innovation"],
    link: "https://theblast.com/277531/crypto-andres-meneses-binance-anniversary-paris-hilton-influencer/"
  },
  {
    id: 2,
    title: "The new crypto leaders of 2024",
    excerpt: "Andres began by identifying the importance of a K.O.L to huge businesses like Binance. In his own words, K.O.Ls builds their brand with trust and recognition that they're actually knowledgeable, actually care about their community and what they're talking about.",
    image: "/articles/A_2.jpg",
    category: "Technology",
    author: "Michael Rodriguez",
    authorImage: "/articles/author-2.jpg",
    publishDate: "March 12, 2024",
    readTime: "12 min read",
    tags: ["Marketing", "Strategy", "Growth"],
    link: "https://www.arabianbusiness.com/powerlists/the-new-crypto-leaders-of-2024"
  },
  {
    id: 3,
    title: "Wins Award for Top Global Crypto YouTuber / Influencer 2022",
    excerpt: "Meneses cements his spot as the top Global Crypto YouTuber / Influencer for 2022 with a win at the inaugural Middle East Blockchain Awards, held as part of Abu Dhabi Finance Week.",
    image: "/articles/A_3.webp",
    category: "Technology",
    author: "Emma Thompson",
    authorImage: "/articles/author-3.jpg",
    publishDate: "March 10, 2024",
    readTime: "10 min read",
    tags: ["Design Systems", "UX", "Enterprise"],
    link: "https://finance.yahoo.com/news/andr-meneses-wins-award-top-210000897.html?guccounter=1"
  },
  {
    id: 4,
    title: "The 100: Andres Meneses, Founder, Crypto OGs",
    excerpt: "Andres began his career in information technology, gaining recognition for his technical expertise and problem-solving skills. However, his true calling emerged in 2016 when he discovered cryptocurrency—a pivotal moment that reshaped his path and propelled him into the blockchain industry.",
    image: "/articles/A_4.webp",
    category: "Technology",
    author: "David Park",
    authorImage: "/articles/author-4.jpg",
    publishDate: "March 8, 2024",
    readTime: "6 min read",
    tags: ["Analytics", "ROI", "Data"],
    link: "https://www.entrepreneur.com/en-ae/leadership/the-100-abdul-aziz-al-ghurair-chairman-mashreq-bank/484847"
  },
];

const ArticlesSection = () => {
  const [hoveredArticle, setHoveredArticle] = useState<number | null>(null);
  const sectionRef = useRef<HTMLElement>(null);

 

  const getCategoryColor = (category: string) => {
    const colors = {
      'Technology': 'from-[#7A00FF] to-[#00F6FF]',
      'Marketing': 'from-[#00F6FF] to-[#7A00FF]',
      'Design': 'from-[#7A00FF] to-[#00F6FF]',
      'Analytics': 'from-[#00F6FF] to-[#7A00FF]',
      'UX Design': 'from-[#7A00FF] to-[#00F6FF]',
      'Business': 'from-[#00F6FF] to-[#7A00FF]'
    };
    return colors[category as keyof typeof colors] || 'from-[#E2E2E2] to-[#E2E2E2]';
  };

  return (
    <section 
      ref={sectionRef}
      className="relative w-full py-20 sm:py-24 lg:py-32 overflow-hidden" 
      id="articles"
    >
      {/* Clean White Background */}
      <div className="absolute inset-0">
        {/* Base white background */}
        <div className="h-full bg-white"></div>
        
        {/* Subtle pattern overlay */}
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: `radial-gradient(circle at 1px 1px, rgba(0,0,0,0.1) 1px, transparent 0)`,
          backgroundSize: '40px 40px'
        }}></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-10">
        
        {/* Section Header */}
        <div className={`text-center mb-16 sm:mb-20 transition-all duration-1000`}>
          
          {/* Section Tag */}
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-gray-100 backdrop-blur-md rounded-full border border-gray-200 mb-8">
            <div className="w-2 h-2 bg-gradient-to-r from-[#7A00FF] to-[#00F6FF] rounded-full animate-pulse"></div>
            <span className="text-gray-800 font-semibold tracking-wide uppercase text-sm">Latest Insights</span>
          </div>

          <h2 className="text-gray-900 font-black text-4xl sm:text-5xl lg:text-6xl xl:text-7xl text-center leading-tight tracking-tight max-w-4xl mx-auto mb-6">
            Articles &{" "}
            <span className="bg-gradient-to-r from-[#7A00FF] to-[#00F6FF] bg-clip-text text-transparent">
              Insights
            </span>
          </h2>
          
          
          
          {/* Decorative line */}
          <div className="w-32 h-1 bg-gradient-to-r from-[#7A00FF] to-[#00F6FF] rounded-full mx-auto mt-6"></div>
        </div>

        {/* Articles Grid */}
        <div className={`grid grid-cols-1 md:grid-cols-2  gap-8 sm:gap-10 transition-all duration-1000`}>
          {articlesData.map((article, index) => (
            <article 
              key={article.id}
              className="group relative bg-white rounded-2xl border border-gray-200 hover:border-gray-300 hover:shadow-2xl transition-all duration-500 transform hover:scale-[1.02] overflow-hidden shadow-lg"
              style={{ transitionDelay: `${index * 150}ms` }}
              onMouseEnter={() => setHoveredArticle(article.id)}
              onMouseLeave={() => setHoveredArticle(null)}
            >
              {/* Article Image */}
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <Image
                  src={article.image}
                  alt={article.title}
                  fill
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                  sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  loading="lazy"
                />
                {/* Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
                
                {/* Category Badge */}
                <div className={`absolute top-4 left-4 px-3 py-1 bg-gradient-to-r ${getCategoryColor(article.category)} rounded-full`}>
                  <span className="text-white text-xs font-semibold">{article.category}</span>
                </div>
                
                {/* Read Time */}
                <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full">
                  <span className="text-gray-700 text-xs font-medium">{article.readTime}</span>
                </div>
              </div>

              {/* Article Content */}
              <div className="p-6 sm:p-8">
                {/* Title */}
                <h3 className="text-gray-900 font-bold text-xl sm:text-2xl mb-3 leading-tight group-hover:text-gray-800 transition-colors duration-300 line-clamp-2">
                  {article.title}
                </h3>
                
                {/* Excerpt */}
                <p className="text-gray-600 text-sm sm:text-base mb-4 leading-relaxed line-clamp-3">
                  {article.excerpt}
                </p>
                
               
                
                {/* Author & Date */}
                <div className="flex items-center justify-between pt-4 border-t border-gray-100">
                
                  
                  {/* Read More Arrow */}
                  <div className="flex items-center gap-2 text-[#7A00FF] group-hover:text-[#5D00CC] transition-colors duration-300">
                    <Link href={article.link} className="text-sm font-medium">Read</Link>
                    <svg className="w-4 h-4 transform transition-transform duration-300 group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                    </svg>
                  </div>
                </div>
              </div>

              {/* Hover glow effect */}
              {hoveredArticle === article.id && (
                <div className="absolute -inset-1 bg-gradient-to-r from-[#7A00FF]/10 to-[#00F6FF]/10 rounded-2xl blur opacity-75 -z-10"></div>
              )}
            </article>
          ))}
        </div>

      
      </div>
      
      {/* Section separator */}
      <div className="absolute bottom-0 left-0 w-full h-px bg-gradient-to-r from-transparent via-gray-300 to-transparent"></div>
    </section>
  );
};

export default ArticlesSection;