import Image from "next/image";
import { FaStar } from "react-icons/fa";
import ServiceForm from "../components/service-form";
import PageTitle from "../components/page-title";

export default function Aboutus() {
  return (
    <>
      <PageTitle
        title="About Us"
        description="The humble beginnings that made PatchMakers USA a globally trusted custom patches brand"
      />
      
      {/* Start: Our Story */}
      <section className=" pt-24 ">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-8 items-center">
          <div className="w-full lg:w-1/2 text-left">
            <h2 className="text-4xl pb-4">Our Story</h2>
            <p className="pb-4">
              Our story began when we founded Patch Maker USA after creating
              custom patches in our small garage in California inspired by the
              very patches we wore with pride during our time in the military.
            </p>
            <p className="pb-4">
              We remembered the sense of belonging, the esprit de corps, and the
              unwavering loyalty that came with wearing those patches.
            </p>
            <p>
              And we wanted to bring that same sense of pride and identity to
              others.
            </p>
          </div>
          <div className="w-full lg:w-1/2">
            <Image
              src="/assets/images/about/story.webp"
              width="500"
              height="500"
              alt="Our Story Image"
              className="mx-auto rounded-xl border-2 border-[#1f4f97]"
            />
          </div>
        </div>
      </section>
      {/* End: Our Story */}

      {/* Start: Our Mission */}
      <section className=" py-12">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-8 items-center">
          <div className="w-full lg:w-1/2">
            <Image
              src="/assets/images/about/mission.webp"
              width="500"
              height="500"
              alt="Our Mission Image"
              className="mx-auto w-[250px] "
            />
          </div>
          <div className="w-full lg:w-1/2 text-left">
            <h2 className="text-4xl pb-4">Our Mission</h2>
            <p className="pb-4">
              At Patch Maker USA, our mission is to empower individuals, groups,
              and organizations to express themselves through custom patches.
            </p>
            <p className="pb-4">
              We believe that every patch has the power to inspire pride, unity,
              and a sense of belonging.
            </p>
            <p>
              We are committed to deliver exceptional quality, timely delivery,
              and unparalleled customer service, so you can focus on what
              matters most – uniting your team, promoting your brand, and
              celebrating milestones.
            </p>
          </div>
        </div>
      </section>
      {/* End: Our Mission */}

      {/* Start: Our Approach */}
      <section className="bg-gray-50 py-12">
        <div className="container text-center flex flex-col justify-center items-center">
          <h2 className="text-4xl text-center">Our Approach</h2>
          <p className="max-w-2xl">
            At Patch Maker USA, we’re committed to delivering exceptional
            customer service and outstanding quality. As veterans, we understand
            the importance of pride, loyalty, and dedication.
          </p>
          <div className="flex gap-6 flex-wrap justify-center py-12">
            <div className="flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center text-center p-10 rounded-xl max-w-72 gap-6">
              <FaStar className="text-[#1f4f97] text-5xl" />
              <h3 className="text-xl">Your Vision, Our Expertise</h3>
              <p>
                We take the time to understand your unique needs and
                preferences, ensuring that your patch design meets your exact
                specifications.
              </p>
            </div>
            <div className="flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center text-center p-10 rounded-xl max-w-72 gap-6">
              <FaStar className="text-[#1f4f97] text-5xl" />
              <h3 className="text-xl">Collaboration</h3>
              <p>
                We work closely with you to bring your vision to life, providing
                guidance and expertise to ensure your patch design exceeds your
                expectations.
              </p>
            </div>
            <div className="flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center text-center p-10 rounded-xl max-w-72 gap-6">
              <FaStar className="text-[#1f4f97] text-5xl" />
              <h3 className="text-xl">Attention to Detail</h3>
              <p>
                Our team of skilled designers and artisans pour their heart and
                soul into every patch, ensuring that every stitch, every thread,
                and every detail is perfect.
              </p>
            </div>
            <div className="flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center text-center p-10 rounded-xl max-w-72 gap-6">
              <FaStar className="text-[#1f4f97] text-5xl" />
              <h3 className="text-xl">Quality Control</h3>
              <p>
                We maintain the highest standards of quality, ensuring that
                every patch that leaves our facility meets our rigorous quality
                control standards.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* End: Our Approach */}

      {/* Start: Our Patches */}
      <section className=" py-12">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-8 items-center">
          <div className="w-full lg:w-1/2">
            <Image
              src="/assets/images/about/patches.webp"
              width="500"
              height="500"
              alt="Our Patches Image"
              className="mx-auto"
            />
          </div>
          <div className="w-full lg:w-1/2 text-left">
            <h2 className="text-4xl pb-4">Our Patches</h2>
            <p className="pb-4">
              At Patch Maker USA, we’re dedicated to creating high-quality
              custom patches that unite teams, promote brands, and give
              recognition to your achievements.
            </p>
            <p className="pb-4">
              Our team of skilled designers and artisans, many of whom are
              veterans themselves, work closely with you to help achieve your
              goals.
            </p>
            <p>
              With a wide range of materials, shapes, and sizes to choose from,
              we offer:
            </p>
            <ul className="list-disc pl-6">
              <li>Embroidered patches for a classic look</li>
              <li>Woven patches for a more subtle approach</li>
              <li>Chenille patches for a soft, fuzzy feel</li>
              <li>PVC patches for a modern, durable look</li>
              <li>Applique patches for intricate designs</li>
              <li>Sequin patches for a sparkling effect</li>
              <li>Sublimated patches for vibrant colors</li>
              <li>Leather patches for a premium finish</li>
              <li>Lapel pins and challenge coins for a unique touch</li>
            </ul>
          </div>
        </div>
      </section>
      {/* End: Our Patches */}

      <ServiceForm />
    </>
  );
}
