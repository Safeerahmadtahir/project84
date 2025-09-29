import Image from "next/image";

const Contact = () => {
  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-pink-100 flex items-center justify-center px-4">
      <div className="text-center max-w-2xl">
        <h1 className="text-5xl font-bold text-gray-800 mb-6">Contact Us</h1>
        <p className="text-xl text-gray-600 mb-8">
          Get in touch with us for any inquiries or feedback.
        </p>
        <p className="text-lg text-gray-500 mb-8">
          Email: safeerpersonal@gmail.com<br />
          Phone: (123) 456-7890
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

export default Contact;