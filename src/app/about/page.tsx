import Image from "next/image";

const About = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-teal-100 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">About Us</h1>
        <p className="text-xl text-gray-600 mb-8">
          We are a team dedicated to creating amazing web experiences using the latest technologies.
        </p>
        <p className="text-lg text-gray-500 mb-8">
          Learn more about our mission and values.
        </p>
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

export default About;