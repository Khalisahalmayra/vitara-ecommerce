import React from 'react';
import { FaInstagram, FaTiktok, FaYoutube, FaXTwitter, FaPinterest } from 'react-icons/fa6';

const Footer = () => {
  return (
    <footer className="bg-white text-black py-12 px-6 md:px-16 text-sm">
      <div className="flex flex-col md:flex-row justify-between gap-12">

        {/* Column Sections */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 flex-1">
          {/* Resources */}
          <div>
            <h3 className="font-semibold mb-3">Resources</h3>
            <ul className="space-y-2">
              <li>Find A Store</li>
              <li>Become A Member</li>
              <li>Running Shoe Finder</li>
              <li>Education Discounts</li>
              <li>Send Us Feedback</li>
            </ul>
          </div>

          {/* Help */}
          <div>
            <h3 className="font-semibold mb-3">Help</h3>
            <ul className="space-y-2">
              <li>Get Help</li>
              <li>Order Status</li>
              <li>Delivery</li>
              <li>Returns</li>
              <li>Payment Options</li>
              <li>Contact Us</li>
              <li>Privacy Policy</li>
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold mb-3">Company</h3>
            <ul className="space-y-2">
              <li>About VITARA</li>
              <li>News</li>
              <li>Careers</li>
              <li>Investors</li>
              <li>Sustainability</li>
              <li>Report a Concern</li>
            </ul>
          </div>

          {/* Email + Social */}
          <div className="space-y-4">
            <h3 className="font-semibold">EMAIL REGISTRATION</h3>
            <div className="flex border border-black w-fit">
              <input
                type="email"
                placeholder="EMAIL"
                className="px-2 py-1 focus:outline-none"
              />
              <button className="px-4 border-l border-black">→</button>
            </div>
            <div>
              <h3 className="font-semibold mb-2">SOCIAL MEDIA</h3>
              <div className="flex space-x-4 text-xl">
                <FaInstagram />
                <FaTiktok />
                <FaYoutube />
                <FaXTwitter />
                <FaPinterest />
              </div>
            </div>
          </div>
        </div>

        {/* Address Section */}
        <div className="md:w-1/3 space-y-6">
          <div>
            <h3 className="font-semibold mb-2">VITARA ADDRESS</h3>
            <p>
              Gedung Dae Tower II Lt.5 Unit E03<br />
              Kawasan Mega Kuningan<br />
              Jl. Mega Kuningan Barat Kav. E4.3 No.1-2<br />
              Jakarta Selatan 12950
            </p>
          </div>
          <div>
            <h3 className="font-semibold mb-2">CONSUMER COMPLAINT SERVICE</h3>
            <p>
              <strong>PT VITARA SPORTS INDONESIA</strong><br />
              Working Hours: Weekdays, 10.00 WIB - 18.00 WIB<br />
              Email: service@sea.vitara.com<br />
              Phone: +62 8001 4091 47 atau +6221 5086 0281
            </p>
            <p className="mt-2">
              <strong>DIRECTORATE GENERAL OF CONSUMER PROTECTION AND TRADE ORDER<br />
              MINISTRY OF TRADE REPUBLIK INDONESIA</strong><br />
              Phone: 0853-1111-1010
            </p>
          </div>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="text-center mt-12 text-xs font-medium">
        ©VITARA Indonesia 2025
      </div>
    </footer>
  );
};

export default Footer;
