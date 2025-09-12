"use client";

import Image from "next/image";
import { useState } from "react";
import PageTitle from "../components/page-title";
import ServiceForm from "../components/service-form";

export default function Pricing() {
  const [height, setHeight] = useState("");
  const [width, setWidth] = useState("");
  const [result, setResult] = useState("");
  const [errors, setErrors] = useState({ height: "", width: "" });
  const [activeTab, setActiveTab] = useState("tab1");

  const tabs = [
    {
      id: "tab1",
      label: '1"',
      title: 'Pricing for 1" Patch',
      url: "/assets/images/pricing/t-1.webp",
    },
    {
      id: "tab2",
      label: '1.5"',
      title: 'Pricing for 1.5" Patch',
      url: "/assets/images/pricing/t-1.webp",
    },
    {
      id: "tab3",
      label: '2"',
      title: 'Pricing for 2" Patch',
      url: "/assets/images/pricing/t-1.webp",
    },
    {
      id: "tab4",
      label: '2.5"',
      title: 'Pricing for 2.5" Patch',
      url: "/assets/images/pricing/25.webp",
    },
    {
      id: "tab5",
      label: '3"',
      title: 'Pricing for 3" Patch',
      url: "/assets/images/pricing/3.webp",
    },
    {
      id: "tab6",
      label: '3.5"',
      title: 'Pricing for 3.5" Patch',
      url: "/assets/images/pricing/35.webp",
    },
    {
      id: "tab7",
      label: '4"',
      title: 'Pricing for 4" Patch',
      url: "/assets/images/pricing/4.webp",
    },
    {
      id: "tab8",
      label: '4.5"',
      title: 'Pricing for 4.5" Patch',
      url: "/assets/images/pricing/45.webp",
    },
    {
      id: "tab9",
      label: '5"',
      title: 'Pricing for 5" Patch',
      url: "/assets/images/pricing/5.webp",
    },
    {
      id: "tab10",
      label: '5.5"',
      title: 'Pricing for 5.5" Patch',
      url: "/assets/images/pricing/55.webp",
    },
    {
      id: "tab11",
      label: '6"',
      title: 'Pricing for 6" Patch',
      url: "/assets/images/pricing/6.webp",
    },
    {
      id: "tab12",
      label: '6.5"',
      title: 'Pricing for 6.5" Patch',
      url: "/assets/images/pricing/65.webp",
    },
    {
      id: "tab13",
      label: '7"',
      title: 'Pricing for 7" Patch',
      url: "/assets/images/pricing/7.webp",
    },
  ];
  const activeContent = tabs.find((tab) => tab.id === activeTab);

  return (
    <>
      <PageTitle
        title="Pricing"
        description="Struggling to get accurate pricing for custom patches? At Patch Makers USA, transparency is our top priority. We’ve laid out our pricing clearly, so you know exactly what you’re paying for. No hidden fees, no surprises—just straightforward, honest pricing. Get high-quality custom patches with confidence!"
      />

      {/* Start: Measuring Your Patch */}
      <section className=" pt-24 ">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-8 items-center">
          <div className="w-full lg:w-1/2 text-left">
            <h2 className="text-4xl pb-4">Measuring Your Patch</h2>
            <p className="pb-4">
              Accurately measuring your patch is crucial for determining the
              correct pricing. Use the chart below to find the base price for
              your specific size and type of patch. This ensures you get an
              accurate quote with no surprises or hidden fees.
            </p>
          </div>
          <div className="w-full lg:w-1/2">
            <Image
              src="/assets/images/pricing/measuring.webp"
              width="500"
              height="500"
              alt="Measuring Patch Image"
              className="mx-auto"
            />
          </div>
        </div>
      </section>
      {/* End: Measuring Your Patch */}

      {/* Start: Calculate Your Patch Size */}
      <section className=" py-12">
        <div className="container mx-auto px-4 flex flex-col lg:flex-row gap-8 items-center">
          <div className="w-full lg:w-1/2">
            <Image
              src="/assets/images/pricing/calculate.webp"
              width="500"
              height="500"
              alt="Calculate Your Patch Size Image"
              className="mx-auto"
            />
          </div>
          <div className="w-full lg:w-1/2 text-left">
            <h2 className="text-4xl pb-4">Calculate Your Patch Size</h2>
            <p className="pb-4">
              Determining the size of your patch for pricing is simple. Just
              measure the height and width of your patch in inches, add them
              together, and divide by 2.
            </p>
            <p className="pb-4">
              For instance, if your patch is 2″ high and 4″ wide, add 2″ + 4″ to
              get 6″. Then, divide 6″ by 2, resulting in a 3″ patch size. This
              helps us provide accurate pricing for your custom patch.
            </p>
            <p>
              Get accurate dimensions of your patch by using the calculator
              below
            </p>

            <div className="max-w-xl mx-auto mt-3 bg-white p-6 rounded-md shadow-md">
              <div className="space-y-4">
                {/* Height */}
                <div>
                  <label
                    htmlFor="height"
                    className="block font-medium text-gray-700"
                  >
                    Height (in inches):
                  </label>
                  <input
                    type="number"
                    id="height"
                    name="height"
                    value={height}
                    onChange={(e) => {
                      const val = e.target.value;
                      setHeight(val);

                      if (val > 15) {
                        setErrors((prev) => ({
                          ...prev,
                          height: "Height must not exceed 15.",
                        }));
                      } else {
                        setErrors((prev) => ({ ...prev, height: "" }));
                      }
                    }}
                    className={`w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring ${
                      errors.height
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-[#1f4f97]"
                    }`}
                  />
                  {errors.height && (
                    <p className="text-sm text-red-600 mt-1">{errors.height}</p>
                  )}
                </div>

                {/* Width */}
                <div>
                  <label
                    htmlFor="width"
                    className="block font-medium text-gray-700"
                  >
                    Width (in inches):
                  </label>
                  <input
                    type="number"
                    id="width"
                    name="width"
                    value={width}
                    onChange={(e) => {
                      const val = e.target.value;
                      setWidth(val);

                      if (val > 15) {
                        setErrors((prev) => ({
                          ...prev,
                          width: "Width must not exceed 15.",
                        }));
                      } else {
                        setErrors((prev) => ({ ...prev, width: "" }));
                      }
                    }}
                    className={`w-full border rounded px-3 py-2 mt-1 focus:outline-none focus:ring ${
                      errors.width
                        ? "border-red-500 focus:ring-red-500"
                        : "border-gray-300 focus:ring-[#1f4f97]"
                    }`}
                  />
                  {errors.width && (
                    <p className="text-sm text-red-600 mt-1">{errors.width}</p>
                  )}
                </div>

                {/* Button */}
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={() => {
                      if (!errors.height && !errors.width && height && width) {
                        const h = parseFloat(height);
                        const w = parseFloat(width);
                        const patchSize = (h + w) / 2;
                        setResult(
                          `The size of the ${h}" x ${w}" patch is ${patchSize}"`
                        );
                      } else {
                        setResult(
                          "Please enter valid numbers before calculating."
                        );
                      }
                    }}
                    className="px-8 py-2 rounded-md duration-200 bg-[#fcb200] text-black hover:text-[#fcb200] hover:bg-[#1f4f97]"
                  >
                    Calculate Patch Size
                  </button>
                </div>

                {/* Result */}
                {result && (
                  <p className="text-center text-black font-medium underline mt-4">
                    {result}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
      {/* End: Calculate Your Patch Size */}

      <section className="bg-gray-50 py-12">
        <div className="container">
          <h2 className="text-4xl text-center max-w-3xl mx-auto">
            Choose your patch size to view the per piece pricing. For patches
            over 7&quot;, please contact us for a custom quote.
          </h2>

          <div className="  mx-auto mt-10">
            {/* Tabs Header */}
            <div className="flex flex-wrap justify-center">
              {tabs.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`py-2 px-4 text-lg font-medium transition border-b-2 -mb-px focus:outline-none ${
                    activeTab === tab.id
                      ? "border-[#1f4f97] text-[#1f4f97]"
                      : "border-transparent text-gray-500 hover:text-[#fcb200]"
                  }`}
                  role="tab"
                  aria-selected={activeTab === tab.id}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            {/* Tab Content */}
            <div className="p-4 mt-6" role="tabpanel">
              <h2 className="text-2xl text-center mb-4">
                {activeContent.title}
              </h2>
              <Image
                src={activeContent.url}
                width={1600}
                height={1600}
                alt={activeContent.title}
                className="mx-auto select-none"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="bg-gray-50 py-12">
        <div className="container">
          <h2 className="text-4xl text-center">Thread Color chart</h2>
          <Image
            src="/assets/images/pricing/thread.webp"
            width={1000}
            height={1000}
            alt="Thread Color chart"
            className="mx-auto"
          />
        </div>
      </section>

      <ServiceForm />
    </>
  );
}
