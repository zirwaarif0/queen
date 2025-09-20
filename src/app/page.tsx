import React from "react";
import Image from "next/image";

const HomePage = () => {
  return (
    <div className="text-center">
      <h2 className="text-3xl font-bold mb-4">Welcome to My Website new project online business</h2>
      <p className="text-lg mb-6">
        This is the Home page built with Next.js 15 and TailwindCSS.
      </p>

      {/* Hero Image */}
      <div className="flex justify-center">
        <Image 
          src="/jiya.jpg" 
          alt="jiya Image" 
          width={600} 
          height={400} 
          className="rounded-2xl shadow-lg"
        />
      </div>
    </div>
  );
};

export default HomePage;
