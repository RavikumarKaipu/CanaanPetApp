import React from "react";
import { FaFacebookF, FaInstagram, FaCommentDots } from "react-icons/fa";
import type { SVGProps } from "react";

// ✅ Cast icons as proper React components
const FacebookIcon: React.FC<SVGProps<SVGSVGElement>> = FaFacebookF as any;
const InstagramIcon: React.FC<SVGProps<SVGSVGElement>> = FaInstagram as any;
const CommentIcon: React.FC<SVGProps<SVGSVGElement>> = FaCommentDots as any;

const Footer: React.FC = () => {
  const footerData = [
    {
      logo: "/assets/petwalk.png",
      title: "Ourkids Pet Care",
      location: "Yelahanka, Bangalore",
    },
    {
      logo: "/assets/logo.webp",
      title: "Canaan Pet Resort",
      location: "Kannur, Bangalore",
    },
    {
      logo: "/assets/pet Grooming.png",
      title: "The SouthPaws Pet Resort",
      location: "Sus Road, Pune",
    },
  ];

  return (
    <footer className="bg-[#1061a7] text-white text-center">
      {/* Main Footer Content */}
      <div className="flex flex-wrap justify-around py-10 px-5">
        {footerData.map((item, idx) => (
          <div key={idx} className="m-5 max-w-xs">
            <img
              src={item.logo}
              alt={`${item.title} logo`}
              className="h-20 w-20 rounded-full p-2 mx-auto"
            />
            <h3 className="text-xl font-bold mt-2">{item.title}</h3>
            <p className="text-base mt-1">{item.location}</p>
            <div className="flex justify-center gap-4 mt-3 text-2xl">
              <FacebookIcon />
              <InstagramIcon />
              <CommentIcon />
            </div>
          </div>
        ))}
      </div>

      {/* Bottom Section */}
      <div className="border-t border-white/30 py-4">
        <p className="text-sm m-0">
          © 2025 Ourkids Pet Care. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
