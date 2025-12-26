"use client";

export default function Banner() {
  return (
    <div
      className="relative w-full h-[500px] bg-cover bg-center flex flex-col justify-center items-center text-white"
      style={{ backgroundImage: "url('/BM.jpg')" }}
    >
      {/* Black overlay */}
      <div className="absolute inset-0 bg-black/40"></div>

      {/* Content */}
      <div className="relative flex flex-col justify-center items-center text-center px-4">
        <h2 className="text-5xl font-bold relative">
          Welcome to By Meter
          <span className="absolute left-1/2 -bottom-4 w-24 h-1 bg-white -translate-x-1/2"></span>
        </h2>
        <p className="mt-4 text-xl">Your textile printing solution</p>
      </div>
    </div>
  );
}
