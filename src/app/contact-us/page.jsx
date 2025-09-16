import { IoMail } from "react-icons/io5";
import { FaPhone, FaLocationDot } from "react-icons/fa6";
import PageTitle from "../components/page-title";
import ContactForm from "../components/contact-form";
import PopUpForm from "../components/popup-form";

export default function ContactUs() {

  return (
    <>
      <PageTitle
        title="Contact Us"
        description="The humble beginnings that made PatchMakers USA a globally trusted custom patches brand"
      />

      {/* Start: Contact Info */}
      <section className="py-12">
        <div className="container text-center flex flex-col justify-center items-center">
          <h2 className="text-4xl mb-2">
            Looking For the Best Custom Patches and Support to Match?
          </h2>
          <p className="max-w-2xl">
            Send us a message and we’ll be happy to provide more information and
            to help you every step of the way
          </p>
          <div className="flex gap-6 flex-wrap justify-evenly py-12 w-full">
            <div className="flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center text-center p-10 rounded-xl w-80 gap-6">
              <IoMail className="text-[#1f4f97] text-5xl" />
              <h3 className="text-xl">Email Us</h3>
              <a href="mailto:info@patchmakersusa.com" target="_blank">
                info@patchmakersusa.com
              </a>
            </div>
            <div className="flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center text-center p-10 rounded-xl w-80 gap-6">
              <FaPhone className="text-[#1f4f97] text-5xl" />
              <h3 className="text-xl">Call Us</h3>
              <a href="tel:+8887107455" target="_blank">
                + (888) 710-7455
              </a>
            </div>
            <div className="flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center text-center p-10 rounded-xl w-80 gap-6">
              <FaLocationDot className="text-[#1f4f97] text-5xl" />
              <h3 className="text-xl">Address</h3>
              <a href="https://g.co/kgs/gFNWdrc" target="_blank">
                336 W Burleigh Blvd, Tavares, FL 32778, United States
              </a>
            </div>
          </div>
        </div>
      </section>
      {/* End: Contact Info */}

      {/* Start: Contact Form */}
      <section className="bg-gray-50 py-12">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-8 items-center">
          <div className="w-full lg:w-1/2 text-left">
            <h2 className="text-4xl pb-4">
              Want to turn your project into something unforgettable?
            </h2>
            <p className="pb-4">
              With industry leading turnaround times, unique custom patches, and
              expert design tips, we’re essentially here for you. So, what’s
              stopping you?
            </p>
          </div>
          <div className="mt-8 w-full max-w-2xl">
            <ContactForm 
            mystyle="bg-white p-10 shadow"
            />
          </div>
        </div>
      </section>
      {/* End: Contact Form */}


    </>
  );
}
