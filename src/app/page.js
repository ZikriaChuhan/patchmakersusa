import Link from "next/link";
import Image from "next/image";
import { FaStar } from "react-icons/fa";
import HomeCarousel from "./components/home-carousel";
import FaqAccordion from "./components/faq-accordion";
import Testimonials from "./components/testimonials";
import PopUpForm from "./components/popup-form";

export default function Home() {
  return (
    <>

      {/* Start: Heor Section  */}
      <section className=" relative w-full overflow-hidden -mt-36 pt-36 bg-black  text-white">
        <video
          autoPlay
          loop
          muted
          playsInline
          className="absolute top-0 left-0 w-full h-full object-cover opacity-60"
          poster="/assets/videos/hero-thumbnail.webp"
        >
          <source src="/assets/videos/hero-video.webm" type="video/webm" />
          Your browser does not support the video tag.
        </video>

        {/* Content Overlay */}
        <div className="container relative z-10   px-6 py-24 text-left space-y-2">
          <h4 className="text-lg md:text-xl text-[#fcb200] uppercase font-semibold tracking-wide">
            Patch, Standout, Repeat
          </h4>
          <h2 className="text-3xl md:text-5xl font-bold leading-tight max-w-2xl text-shadow-lg/20">
            Best Custom Patch Maker in the US
          </h2>
          <p className="text-base md:text-lg text-gray-100 max-w-2xl text-shadow-lg/20">
            Turn your vision into reality with Patch Makers USA, your go-to
            custom patch creator for personalized custom patches and emblems.
            Whether you’re a fashion enthusiast showcasing your unique style, a
            brand aiming for greater visibility, or a group seeking unity — our
            custom patches capture your identity with precision and quality.
          </p>

          {/* Star Rating + Reviews */}
          <div className="flex items-center justify-start space-x-1 text-[#fcb200] mt-4">
            {[...Array(5)].map((_, i) => (
              <FaStar key={i} />
            ))}
            <p className="ml-3 text-white text-sm">1000+ reviews on</p>
          </div>
          <div className=" flex items-center gap-4 mb-4">
            <Image
              src="/assets/images/google-reviews.webp"
              alt="google reviews image"
              width={128}
              height={64}
            />
            <Image
              src="/assets/images/trust-reviews.webp"
              alt="trustpilot reviews image"
              width={128}
              height={64}
            />
          </div>
          <span className="px-8 py-2 rounded-md duration-200 bg-[#fcb200] text-black hover:text-[#fcb200] hover:bg-[#1f4f97]">
            <PopUpForm title="Free Quote / Fast Order" />
          </span>
        </div>
      </section>
      <section className=" bg-[#1f4f97] text-white">
        <div className="container py-2.5 flex md:flex-row flex-col flex-wrap gap-3 justify-between">
          <div className=" flex justify-center gap-4 items-center">
            <Image
              src="/assets/images/free-shipping.webp"
              alt="Free Shipping icon"
              width={30}
              height={25}
            />
            <p>Free Shipping</p>
          </div>
          <div className=" flex justify-center gap-4 items-center">
            <Image
              src="/assets/images/free-art.webp"
              alt="Free Art icon"
              width={30}
              height={25}
            />
            <p>Free Art</p>
          </div>
          <div className=" flex justify-center gap-4 items-center">
            <Image
              src="/assets/images/competitive-prices.webp"
              alt="Competitive Prices icon"
              width={30}
              height={25}
            />
            <p>10 Minimum Order Qty</p>
          </div>
          <div className=" flex justify-center gap-4 items-center">
            <Image
              src="/assets/images/competitive-prices.webp"
              alt="Competitive Prices icon"
              width={30}
              height={25}
            />
            <p>Competitive Prices</p>
          </div>
        </div>
      </section>
      {/* End: Heor Section  */}

      <HomeCarousel />

      {/* Start: Custom Patches with Free Mockup */}
      <section className=" py-12">
        <div className="container text-center flex flex-col items-center justify-center ">
          <h2 className="text-3xl md:text-4xl ">
            Design Your Own Custom Patches with Free Mockup
          </h2>

          <div className="flex flex-wrap justify-evenly gap-7 items-center py-10">
            <Link href={"/"}>
              <Image
                src="/assets/images/home/mockup-1.webp"
                width={265}
                height={265}
                alt="Mockup Image"
                className="hover:scale-[1.1] duration-200 rounded-xl md:w-64 w-36"
              />
            </Link>
            <Link href={"/"}>
              <Image
                src="/assets/images/home/mockup-2.webp"
                width={265}
                height={265}
                alt="Mockup Image"
                className="hover:scale-[1.1] duration-200 rounded-xl md:w-64 w-36"
              />
            </Link>
            <Link href={"/"}>
              <Image
                src="/assets/images/home/mockup-3.webp"
                width={265}
                height={265}
                alt="Mockup Image"
                className="hover:scale-[1.1] duration-200 rounded-xl md:w-64 w-36"
              />
            </Link>
            <Link href={"/"}>
              <Image
                src="/assets/images/home/mockup-4.webp"
                width={265}
                height={265}
                alt="Mockup Image"
                className="hover:scale-[1.1] duration-200 rounded-xl md:w-64 w-36"
              />
            </Link>
            <Link href={"/"}>
              <Image
                src="/assets/images/home/mockup-5.webp"
                width={265}
                height={265}
                alt="Mockup Image"
                className="hover:scale-[1.1] duration-200 rounded-xl md:w-64 w-36"
              />
            </Link>
            <Link href={"/"}>
              <Image
                src="/assets/images/home/mockup-6.webp"
                width={265}
                height={265}
                alt="Mockup Image"
                className="hover:scale-[1.1] duration-200 rounded-xl md:w-64 w-36"
              />
            </Link>
            <Link href={"/"}>
              <Image
                src="/assets/images/home/mockup-7.webp"
                width={265}
                height={265}
                alt="Mockup Image"
                className="hover:scale-[1.1] duration-200 rounded-xl md:w-64 w-36"
              />
            </Link>
            <Link href={"/"}>
              <Image
                src="/assets/images/home/mockup-8.webp"
                width={265}
                height={265}
                alt="Mockup Image"
                className=" hover:scale-[1.1] duration-200 rounded-xl md:w-64 w-36"
              />
            </Link>
          </div>
          <Link
            href={"/custom-patches/"}
            className="px-8 py-2 rounded-md duration-200 bg-[#fcb200] text-black hover:text-[#fcb200] hover:bg-[#1f4f97]"
          >
            View More
          </Link>
        </div>
      </section>
      {/* End: Custom Patches with Free Mockup */}

      {/* Start: Custom Patch Journey */}
      <section className="bg-gray-50 py-12">
        <div className="container text-center flex flex-col items-center justify-center ">
          <h2 className="text-3xl md:text-4xl">Start Your Custom Patch Journey! </h2>
          <p className="">Three steps to get your custom patch done</p>

          <div className="flex flex-wrap justify-center gap-7 items-stretch py-10">
            <div className="bg-white shadow-xl rounded-xl gap-4 py-5 px-5 flex flex-col items-center justify-center text-center max-w-2xs">
              <Image
                src="/assets/images/home/design-sketch.webp"
                width={265}
                height={265}
                alt="Patch Journey Image"
                className=" w-[230px]"
              />
              <h3>Design Sketch</h3>
              <p>Share your vision with a sketch or idea</p>
            </div>
            <div className="bg-white shadow-xl rounded-xl gap-4 py-5 px-5 flex flex-col items-center justify-center text-center max-w-2xs">
              <Image
                src="/assets/images/home/digital-proof.webp"
                width={165}
                height={165}
                alt="Patch Journey Image"
                className=" w-[110px]"
              />
              <h3>Digital Proof</h3>
              <p>Approve the digitized design preview</p>
            </div>
            <div className="bg-white shadow-xl rounded-xl gap-4 py-5 px-5 flex flex-col items-center justify-center text-center max-w-2xs">
              <Image
                src="/assets/images/home/final-patch.webp"
                width={265}
                height={265}
                alt="Patch Journey Image"
                className=" w-[230px]"
              />
              <h3>Final Patch</h3>
              <p>Receive your custom-made patch, ready to use!</p>
            </div>
          </div>
        </div>
      </section>
      {/* End: Custom Patch Journey */}

      {/* Start: FAQ */}
      <section className="bg-[#1f4f97] bg-[url('/assets/images/home/faq-bg.webp')] bg-cover bg-center bg-no-repeat py-12">
        <div className=" container flex justify-center">
          <div className="md:w-3/4 bg-white text-center p-10 rounded-xl ">
            <h2 className="text-3xl md:text-4xl">
              Best Place to Buy Custom Patches Online?
            </h2>
            <h3 className="text-xl text-[#1f4f97] mt-5 mb-3">
              Patch Makers USA with 18 YEARS OF EXCELLENCE. EXPERIENCE.
              EXPERTISE
            </h3>
            <p>
              At Patch Makers USA, we understand that you’re looking to buy
              custom patches online that aren’t just long-lasting but also
              perfectly capture your vision. Whether you’re looking for security
              service patches, fire department patches or a custom one, we the
              custom patch maker provides you high quality of the patches and
              you don’t have to worry about delivery timing since our quick
              turnaround times and commitment to customer satisfaction ensure
              you get the best product and service. Elevate your gear with our
              expertly made patches today!
            </p>
            <FaqAccordion />

            <div className=" flex gap-3 justify-center">
              <span
                className="px-8 py-2 rounded-md duration-200 bg-[#fcb200] text-black hover:text-black hover:bg-white border hover:border"
              >
                 <PopUpForm title="Get A Quote" />
              </span>
              <Link
                href={"/contact-us"}
                className="px-8 py-2 rounded-md duration-200 bg-[#1f4f97] text-[#fcb200] hover:text-black hover:bg-white border hover:border"
              >
                Let’s Talk
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* End: FAQ */}

      {/* Start: Quality Assurance */}
      <section className="bg-[#1f4f97] bg-[url('/assets/images/carousel-bg.webp')] bg-cover bg-center bg-no-repeat py-12">
        <div className=" container text-center">
          <h3 className="text-[#1f4f97]">Quality Assurance</h3>
          <h2 className="text-3xl md:text-4xl">
            From Design to Delivery, We Ensure Quality Patches
          </h2>
          <div className="flex flex-wrap py-10 justify-center gap-8">
            <Image
              src="/assets/images/home/quality.webp"
              width={1500}
              height={900}
              className="w-full md:w-3/5 "
              alt="Patch Journey Image"
            />
            <div className="p-6 bg-[#1f4f97] flex flex-col justify-center items-center gap-6 text-white rounded-xl w-full md:max-w-80">
              <h4 className="text-3xl md:text-4xl">Patch Creator You Can Trust</h4>
              <p>
                At Patch Makers USA, quality is our top priority. Even though we
                produce patches in large quantities, our QA team rigorously
                inspects every custom patchs and embroidery to ensure it meets
                the highest standards. From the initial design to the final
                product, we pay attention to every detail. Whether it’s jackets,
                bags, or hats, our patches are crafted to perfection. Choose
                Patch Makers USA for custom patches that stand out with
                exceptional quality and precision.
              </p>
              <Link href="/contact-us" className="px-8 py-2 rounded-md duration-200 bg-[#fcb200] text-black hover:text-black hover:bg-white border hover:border">
                Contact Us
              </Link>
            </div>
          </div>
        </div>
      </section>
      {/* End: Quality Assurance */}

      {/* Start: Any Occasion */}
      <section className="bg-gray-50 py-12">
        <div className=" container flex flex-wrap justify-center items-center gap-8">
          <Image
            src="/assets/images/home/occasion.webp"
            width={500}
            height={500}
            className="w-full md:w-1/3 "
            alt="Patch Journey Image"
          />
          <div className="w-full md:max-w-1/2  flex flex-col justify-center items-start gap-6 ">
            <h5 className=" text-[#1f4f97]">
              High-end fashion labels for Any Occasion
            </h5>
            <h4 className="text-3xl md:text-5xl">
              Fast custom patches supplier for bulk orders
            </h4>
            <p>
              Looking to order custom patches for your brands? Share your idea
              with us and we’ll turn it into a patch in no time. It’s easy, fun,
              and lets you express what’s important at events like fundraisers,
              community gatherings or marketing campaigns.
            </p>
            <span className="px-8 py-2 rounded-md duration-200 bg-[#fcb200] text-black hover:text-[#fcb200] hover:bg-[#1f4f97]">
               <PopUpForm title="Get a Free Quote" />
            </span>
          </div>
        </div>
      </section>
      {/* End: Any Occasion */}

      {/* Start: Big Impact */}
      <section className="bg-[#fcb200] pt-12 pb-44">
        <div className=" container text-center md:text-left flex flex-col items-start justify-center ">
          <h3 className="text-[#1f4f97] mx-auto md:mx-0">Welcome To Patch Makers USA</h3>
          <h2 className="text-3xl md:text-4xl">Personalized Custom Patches, Big Impact</h2>
        </div>
      </section>
      <section className="container -mt-24 ">
        <div className="flex flex-wrap justify-center md:justify-between gap-2  pb-10">
          <div className="gap-4 flex flex-col items-center justify-center text-center">
            <Image
              src="/assets/images/home/impact-1.webp"
              width={265}
              height={265}
              alt="Patch Journey Image"
              className=" w-full"
            />
            <div className="bg-white shadow-xl -mt-14 mx-6 rounded-xl gap-4 py-5 px-5 flex items-center justify-center">
              <div className="text-left w-52">
                <h3 className="text-[#fcb200] text-2xl">Empower:</h3>
                <h4 className="text-lg">
                  Communities, Individuals, Innovations
                </h4>
              </div>
              <Image
                src="/assets/images/home/favicon.webp"
                width={50}
                height={50}
                alt="Patch Journey Image"
              />
            </div>
          </div>
          <div className=" gap-4 flex flex-col items-center justify-center text-center ">
            <Image
              src="/assets/images/home/impact-2.webp"
              width={265}
              height={265}
              alt="Patch Journey Image"
              className=" w-full"
            />

            <div className="bg-white shadow-xl -mt-14 mx-6 rounded-xl gap-4 py-5 px-5 flex items-center justify-center">
              <div className="text-left w-52">
                <h3 className="text-[#fcb200] text-2xl">Support:</h3>
                <h4 className="text-lg">Initiatives, Projects, Movements</h4>
              </div>
              <Image
                src="/assets/images/home/favicon.webp"
                width={50}
                height={50}
                alt="Patch Journey Image"
              />
            </div>
          </div>
          <div className="gap-4 flex flex-col items-center justify-center text-center">
            <Image
              src="/assets/images/home/impact-3.webp"
              width={265}
              height={265}
              alt="Patch Journey Image"
              className=" w-full "
            />

            <div className="bg-white shadow-xl -mt-14 mx-6 rounded-xl gap-4 py-5 px-5 flex items-center justify-center">
              <div className="text-left w-52">
                <h3 className="text-[#fcb200] text-2xl">Transform:</h3>
                <h4 className="text-lg">Practices, Mindsets, Futures</h4>
              </div>
              <Image
                src="/assets/images/home/favicon.webp"
                width={50}
                height={50}
                alt="Patch Journey Image"
              />
            </div>
          </div>
        </div>
      </section>
      {/* End: Big Impact */}

      <Testimonials />

      {/* Start: USA Unique */}
      <section className="bg-gray-50 py-12">
        <div className="container text-center">
          <h2 className="text-3xl md:text-4xl text-center">
            What Makes Patch Makers USA Unique
          </h2>
          <div className="flex gap-6 flex-wrap justify-center py-10">
            <div className="flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center text-center p-10 rounded-xl max-w-72 gap-6">
              <Image
                src="/assets/images/home/unique-1.webp"
                className=" w-20"
                width={265}
                height={265}
                alt="Unique Patch Image"
              />
              <h3 className="text-2xl">18 Years of Excellence</h3>
              <p>
                {" "}
                With over 18 years in the patch-making industry, we’ve honed our
                craft to deliver unmatched quality and precision.{" "}
              </p>
            </div>
            <div className="flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center text-center p-10 rounded-xl max-w-72 gap-6">
              <Image
                src="/assets/images/home/unique-2.webp"
                className=" w-20"
                width={265}
                height={265}
                alt="Unique Patch Image"
              />
              <h3 className="text-2xl">11,000+ Satisfied Clients</h3>
              <p>
                Our dedication to customer satisfaction has led to over 11,000
                happy clients. These clients span various industries and
                interests, reflecting our ability to adapt and cater to a wide
                range of quality custom patches.
              </p>
            </div>
            <div className="flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center text-center p-10 rounded-xl max-w-72 gap-6">
              <Image
                src="/assets/images/home/unique-3.webp"
                className=" w-20"
                width={265}
                height={265}
                alt="Unique Patch Image"
              />
              <h3 className="text-2xl">5-Star Customer Service Rating</h3>
              <p>
                We are proud of our consistent 5-star rating in customer
                service. This achievement underscores our focus on providing
                responsive, helpful, and personalized service to each client,
                ensuring their experience is seamless and satisfactory.
              </p>
            </div>
            <div className="flex flex-col shadow-[0px_4px_16px_rgba(17,17,26,0.1),_0px_8px_24px_rgba(17,17,26,0.1),_0px_16px_56px_rgba(17,17,26,0.1)] items-center text-center p-10 rounded-xl max-w-72 gap-6">
              <Image
                src="/assets/images/home/unique-4.webp"
                className=" w-20"
                width={265}
                height={265}
                alt="Unique Patch Image"
              />
              <h3 className="text-2xl">Reliable Bulk Patch Production</h3>
              <p>
                rom handling small batches to large-scale production, we’ve got
                you covered. Our team is equipped to handle bulk custom patch
                orders with fast turnaround and impeccable quality.
              </p>
            </div>
          </div>
        </div>
      </section>
      {/* End: USA Unique */}

    </>
  );
}
