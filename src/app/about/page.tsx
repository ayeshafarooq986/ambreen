import React from "react";

const About: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <img
        src="/front.jpg"
        alt="About Pic"
        width={120}
        height={120}
        className="mb-6 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold">About Us</h1>
      <p className="mt-4 text-lg">This page tells you about our company.</p>
    </main>
  );
};

export default About;
