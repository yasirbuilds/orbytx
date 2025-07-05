export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
      <div className="absolute   md:flex hidden w-full h-full bg-[url('/logo-transparent.png')] opacity-40 bg-contain bg-center bg-no-repeat" />
    {/* Gradient Orbs */}
    <div className="absolute top-20 left-20 w-[400px] h-[400px] bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl"></div>

    {/* Grid Pattern */}
    <div className="absolute inset-0 opacity-5">
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `linear-gradient(rgba(255,255,255,0.1) 1px, transparent 1px),
                         linear-gradient(90deg, rgba(255,255,255,0.1) 1px, transparent 1px)`,
          backgroundSize: "50px 50px",
        }}
      ></div>
    </div>
  </div>
  );
}