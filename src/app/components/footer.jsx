import Link from "next/link";
import Image from "next/image";
import {
  FaFacebook,
  FaInstagramSquare,
  FaPinterest,
  FaTiktok,
  FaLinkedin,
  FaYoutube,
} from "react-icons/fa";

export default function Footer() {
  return (
    <footer className="bg-[#1f4f97] text-white pt-10 ">
      <div className="container px-4 grid grid-cols-1 md:grid-cols-4 gap-8">
        {/* Logo and Social Media */}
        <div className=" flex flex-col items-center gap-6">
          <Link href="/">
            <Image
              src="/assets/images/footer-logo.webp"
              alt="Patch Makers USA Logo"
              width={128}
              height={64}
            />
          </Link>
          <p className="mb-4 text-md">Say Hello!</p>
          <div className="flex space-x-4">
            <Link href="#" className="hover:text-gray-300">
              <FaFacebook />
            </Link>
            <Link href="#" className="hover:text-gray-300">
              <FaInstagramSquare />
            </Link>
            <Link href="#" className="hover:text-gray-300">
              <FaPinterest />
            </Link>
            <Link href="#" className="hover:text-gray-300">
              <FaTiktok />
            </Link>
            <Link href="#" className="hover:text-gray-300">
              <FaLinkedin />
            </Link>
            <Link href="#" className="hover:text-gray-300">
              <FaYoutube />
            </Link>
          </div>
        </div>

        {/* Quick Links */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Quick Links</h3>
          <ul className="space-y-2">
            <li>
              <Link href="#" className="hover:text-gray-300">
                Home
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Patch Style
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                About Us
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Contact Us
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Portfolio
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Privacy Policy
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Terms and Conditions
              </Link>
            </li>
          </ul>
        </div>

        {/* Custom Pins & Patches */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Custom Pins</h3>
          <ul className="space-y-2 mb-6">
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom Enamel Pins
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom Baseball Pins
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom Hat Pins
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom Lapel Pins
              </Link>
            </li>
          </ul>

          {/* <h3 className="text-lg font-semibold mb-4">Custom Patches</h3>
          <ul className="space-y-2">
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom Embroidered Patches
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom Chenille Patches
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom Leather Patches
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom PVC Patches
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom Sublimated Patches
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom Woven Patches
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom Applique Patches
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom Sequin Patches
              </Link>
            </li>
            <li>
              <Link href="#" className="hover:text-gray-300">
                Custom 3D Embroidery Patches
              </Link>
            </li>
          </ul> */}
        </div>

        {/* Contact Us */}
        <div>
          <h3 className="text-lg font-semibold mb-4">Contact Us</h3>
          <p className="mb-2">(888) 710-7455</p>
          <p className="mb-2">info@patchmakersusa.com</p>
          <p className="mb-2">
            336 W Burleigh Blvd, Tavares, FL 32778, United States
          </p>
          <p>Boulder Springs 1620E, 1450S #13 St George, UT. 84790</p>
        </div>
      </div>

      {/* Footer Bottom */}
      <div className="mt-10 border-t border-gray-700 py-2 text-center text-sm text-black bg-[#fcb200]">
        &copy; {new Date().getFullYear()} PatchMakers USA. All rights reserved.
      </div>
    </footer>
  );
}
