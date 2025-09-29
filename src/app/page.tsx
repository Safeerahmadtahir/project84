import Image from "next/image";

const Home = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">Welcome to My Website</h1>
        <p className="text-xl text-gray-600 mb-8">Discover amazing things and connect with us.</p>
        <Image
          src="/globe.svg"
          alt="Globe illustration"
          width={300}
          height={300}
          className="mx-auto mb-8 rounded-lg shadow-lg"
          priority
        />
        <p className="text-lg text-gray-500 mb-8">Explore our pages to learn more.</p>
        <Image
          src="/meri.jpg"
          alt="Safeer Rajput"
          width={200}
          height={200}
          className="mx-auto mb-4 rounded-full shadow-lg"
        />
        <p className="text-base text-gray-600">
          My name is Safeer Rajput. I am a passionate learner who is exploring modern technologies like Next.js, TypeScript, and Tailwind CSS. I enjoy creating clean and professional web projects while improving my programming skills step by step.
        </p>
      </div>
    </div>
  );
};

export default Home;
