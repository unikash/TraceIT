import React from "react";

const AboutUs = () => {
  return (
    <div className="min-h-screen bg-white dark:bg-gray-900 text-gray-800 dark:text-gray-200 p-8 flex flex-col items-center justify-center">
      <h1 className="text-4xl font-bold text-blue-600 dark:text-blue-400 mb-6 text-center">
        About TraceIT
      </h1>
      <p className="max-w-3xl text-lg text-center text-gray-700 dark:text-gray-300 leading-relaxed">
        TraceIT is a cutting-edge digital forensics platform dedicated to assisting
        investigators, legal professionals, and cybersecurity experts in uncovering
        the truth hidden within digital evidence. Our mission is to provide reliable,
        efficient, and easy-to-use tools to reconstruct cybercrime scenes, analyze
        digital footprints, and maintain the integrity of evidence.
      </p>
      <p className="max-w-3xl text-lg text-center text-gray-700 dark:text-gray-300 leading-relaxed mt-4">
        Founded by passionate experts in cybersecurity and law enforcement, TraceIT
        combines the latest technology with an intuitive user experience, making
        forensic investigations accessible to professionals and enthusiasts alike.
        Join us as we bring clarity to complex digital investigations.
      </p>
    </div>
  );
};

export default AboutUs;
