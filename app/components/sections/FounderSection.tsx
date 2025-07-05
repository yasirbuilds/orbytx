"use client";
import Image from "next/image";
import { useState, useRef, useEffect } from "react";
import { Quote, Award, Users, TrendingUp, ArrowRight, Star } from "lucide-react"

const achievements = [
  {
    icon: <Award className="w-6 h-6" />,
    title: "Top 10 People in Crypto",
    subtitle: "Arabian Business",
    color: "from-yellow-500 to-orange-500",
  },
  {
    icon: <TrendingUp className="w-6 h-6" />,
    title: "Top 100 Entrepreneurs",
    subtitle: "Entrepreneur Magazine ME",
    color: "from-blue-500 to-purple-500",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "#1 Podcast on Binance Live",
    subtitle: "@crypto0gs",
    color: "from-green-500 to-teal-500",
  },
]

const FounderSection = () => {
  const [isVisible, setIsVisible] = useState(false)
  const [imageLoaded, setImageLoaded] = useState(false)
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
        }
      },
      { threshold: 0.2 },
    )

    if (sectionRef.current) {
      observer.observe(sectionRef.current)
    }

    return () => observer.disconnect()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative w-full py-20 bg-gradient-to-br from-gray-50 via-white to-gray-100 overflow-hidden"
      id="founder"
    >
      {/* Background Pattern */}
      <div className="absolute inset-0 opacity-5">
        <div className="absolute top-20 left-10 w-72 h-72 bg-gradient-to-r from-purple-400 to-blue-400 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-full blur-3xl animate-pulse delay-1000"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 md:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Content Section */}
          <div className="space-y-8">
            {/* Section Header */}
            <div
              className={`transition-all duration-1000 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-purple-100 to-blue-100 rounded-full mb-6">
                <Quote className="w-4 h-4 text-purple-600" />
                <span className="text-sm font-medium text-purple-800">Meet Our Visionary</span>
              </div>
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-gray-900 leading-tight">
                The{" "}
                <span className="bg-gradient-to-r from-purple-600 to-blue-600 bg-clip-text text-transparent">
                  Founder
                </span>
              </h2>
            </div>

            {/* Founder Name & Title */}
            <div
              className={`transition-all duration-1000 delay-200 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <h3 className="text-3xl md:text-4xl font-bold text-gray-900 mb-2">Andres Meneses</h3>
              <p className="text-xl text-gray-600 font-medium">Serial Entrepreneur & Visionary Leader</p>
              <div className="flex items-center gap-2 mt-2">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                ))}
                <span className="text-sm text-gray-500 ml-2">Industry Recognition</span>
              </div>
            </div>

            {/* Achievements Grid */}
            <div
              className={`grid gap-4 transition-all duration-1000 delay-300 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="group flex items-center gap-4 p-4 bg-white/70 backdrop-blur-sm rounded-2xl border border-gray-200/50 hover:bg-white/90 hover:shadow-lg hover:scale-105 transition-all duration-300 cursor-pointer"
                  style={{ animationDelay: `${index * 100}ms` }}
                >
                  <div
                    className={`flex-shrink-0 w-12 h-12 bg-gradient-to-r ${achievement.color} rounded-xl flex items-center justify-center text-white group-hover:scale-110 transition-transform duration-300`}
                  >
                    {achievement.icon}
                  </div>
                  <div>
                    <h4 className="font-semibold text-gray-900 group-hover:text-purple-600 transition-colors duration-300">
                      {achievement.title}
                    </h4>
                    <p className="text-sm text-gray-600">{achievement.subtitle}</p>
                  </div>
                </div>
              ))}
            </div>

            {/* Story Text */}
            <div
              className={`space-y-6 transition-all duration-1000 delay-400 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <p className="text-lg text-gray-700 leading-relaxed">
                Andres Meneses is a Colombian serial entrepreneur and speaker, recognized as one of Arabian Business&apos;s
                <span className="font-semibold text-purple-600"> Top 10 People in Crypto</span> and one of Entrepreneur
                Magazine&apos;s
                <span className="font-semibold text-blue-600"> Top 100 Entrepreneurs in the Middle East</span>.
              </p>

              <p className="text-lg text-gray-700 leading-relaxed">
                He is also the founder of <span className="font-semibold text-gray-900">@crypto0gs</span>, the #1
                podcast on Binance Live. From extreme poverty to industry leadership, Andres embodies the execution
                mindset that drives Orbytx.
              </p>
            </div>

            {/* CTA Button */}
            <div
              className={`transition-all duration-1000 delay-500 ${
                isVisible ? "translate-y-0 opacity-100" : "translate-y-10 opacity-0"
              }`}
            >
              <button className="group relative px-8 py-4 bg-gradient-to-r from-purple-600 to-blue-600 text-white font-semibold rounded-2xl overflow-hidden hover:shadow-2xl hover:shadow-purple-500/25 transition-all duration-300 hover:scale-105">
                <span className="relative z-10 flex items-center gap-2">
                  Book Consultation
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform duration-300" />
                </span>
                <div className="absolute inset-0 bg-gradient-to-r from-blue-600 to-purple-600 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
              </button>
            </div>
          </div>

          {/* Image Section */}
          <div
            className={`relative transition-all duration-1000 delay-300 ${
              isVisible ? "translate-x-0 opacity-100" : "translate-x-10 opacity-0"
            }`}
          >
            <div className="relative">
              {/* Floating Elements */}
              <div className="absolute -top-6 -left-6 w-24 h-24 bg-gradient-to-r from-purple-400 to-pink-400 rounded-2xl opacity-20 animate-pulse"></div>
              <div className="absolute -bottom-6 -right-6 w-32 h-32 bg-gradient-to-r from-blue-400 to-cyan-400 rounded-2xl opacity-20 animate-pulse delay-1000"></div>

              {/* Main Image Container */}
              <div className="relative bg-gradient-to-br from-purple-100 to-blue-100 rounded-3xl p-8 hover:scale-105 transition-transform duration-500">
                <div className="relative overflow-hidden rounded-2xl bg-white shadow-2xl">
                  {!imageLoaded && (
                    <div className="absolute inset-0 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 animate-pulse"></div>
                  )}
                  <Image
                    className={`w-full h-auto object-cover transition-all duration-700 ${
                      imageLoaded ? "opacity-100 scale-100" : "opacity-0 scale-105"
                    }`}
                    alt="Andres Meneses - Founder"
                    src="/image-1-1.png"
                    width={600}
                    height={700}
                    onLoad={() => setImageLoaded(true)}
                    priority
                  />

                  {/* Image Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 hover:opacity-100 transition-opacity duration-300"></div>
                </div>

                {/* Floating Stats */}
                <div className="absolute -top-4 -right-4 bg-white rounded-2xl shadow-xl p-4 hover:scale-110 transition-transform duration-300">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-purple-600">10+</div>
                    <div className="text-xs text-gray-600">Years Experience</div>
                  </div>
                </div>

                <div className="absolute -bottom-4 -left-4 bg-white rounded-2xl shadow-xl p-4 hover:scale-110 transition-transform duration-300">
                  <div className="text-center">
                    <div className="text-2xl font-bold text-blue-600">50+</div>
                    <div className="text-xs text-gray-600">Projects Launched</div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default FounderSection
