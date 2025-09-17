import React from "react";

const Home: React.FC = () => {
  return (
    <main className="flex flex-col items-center justify-center min-h-screen text-center">
      <img
        src="/front.jpg"
        alt="Home Pic"
        width={120}
        height={120}
        className="mb-6 rounded-full shadow-lg"
      />
      <h1 className="text-4xl font-bold">Welcome to Home Page</h1>
      <p className="mt-4 text-lg">This is a simple Next.js 15 website.</p>
    </main>
  );
};

export default Home;
