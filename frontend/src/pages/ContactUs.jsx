import React from 'react';

const ContactUs = () => {
  return (
    <div className="bg-gray-50 dark:bg-gray-900 text-gray-800 dark:text-white p-6 rounded-xl shadow-lg space-y-4">

      <div>
  
        TraceIT
      </div>

      <div>
        <strong>Address</strong><br />
        Kalimati, Kathmandu, Bagmati Province, Nepal
      </div>

      <div>
        <strong>Phone Number</strong><br />
        📱 +977-9841999999<br />
        📞 01-1234567 (Landline)
      </div>

      <div>
        <strong>Email Address</strong><br />
        📧 info@traceit.com<br />
        📩 support@traceit.com
      </div>

      <div>
        <strong>You can find us on</strong><br />
        🔗 <a href="#" className="text-blue-600 hover:underline">Facebook</a><br />
        🔗 <a href="#" className="text-blue-600 hover:underline">Instagram</a><br />
        🔗 <a href="#" className="text-blue-600 hover:underline">LinkedIn</a><br />
        🔗 <a href="#" className="text-blue-600 hover:underline">YouTube</a>
      </div>

      <div>
        <strong>You can visit us during our business hours for in-person assistance or inquiries.</strong>
        🕒 Sunday – Friday: 9:00 AM – 5:00 PM<br />
        🕒 Saturday: 10:00 AM – 2:00 PM<br />
      </div>

      <div>
        <strong>Our location</strong><br />
        <iframe
          className="w-full h-64 mt-2 rounded-xl"
          src="https://www.google.com/maps/place/Chandi+Complex/@27.698388,85.2959888,17z/data=!3m1!4b1!4m6!3m5!1s0x39eb185bfbae30c5:0xc87ce3761f5100ba!8m2!3d27.6983833!4d85.2985691!16s%2Fg%2F11b6hv3tsc?entry=ttu&g_ep=EgoyMDI1MDYzMC4wIKXMDSoASAFQAw%3D%3D"
          allowFullScreen=""
          loading="lazy"
        ></iframe>
      </div>
    </div>
  );
};

export default ContactUs;
