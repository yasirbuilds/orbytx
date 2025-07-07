export default function AnimatedBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden">
    <div className="absolute top-20 left-20 w-20 h-20 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full blur-3xl animate-pulse"></div>
    <div className="absolute bottom-0 right-0 w-20 h-20 bg-gradient-to-r from-blue-500 to-purple-500 rounded-full blur-3xl animate-pulse"></div>
  </div>
  );
}