export default function ServiceForm() {
  return (
    <section className="bg-[#fcb200] p-12">
      <div className="container flex flex-col justify-center items-center text-center">
        <h2 className="text-4xl max-w-3xl">
          Our Team Always Stands Behind the Value and Quality of Each Custom
          Patch
        </h2>
        <p className="max-w-2xl mt-4">
          Don’t hesitate to get in contact with us at{" "}
          <a
            href="tel:7609990265"
            className="text-white hover:text-[#1f4f97] duration-200"
          >
            (760) 999-0265
          </a>{" "}
          or{" "}
          <a
            href="mailto:info@patchmakersusa.com"
            className="text-white hover:text-[#1f4f97] duration-200"
          >
            info@patchmakersusa.com
          </a>{" "}
          if you have any queries. To get a FREE QUOTE please fill out this
          form.
        </p>

        <div className="mt-8 w-full max-w-3xl">
          <form className="flex flex-col gap-4">
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="text"
                placeholder="First Name"
                className="flex-1 p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
              />
              <input
                type="text"
                placeholder="Last Name"
                className="flex-1 p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
              />
            </div>
            <div className="flex flex-col md:flex-row gap-4">
              <input
                type="email"
                placeholder="Email"
                className="flex-1 p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
              />
              <input
                type="tel"
                placeholder="Phone"
                className="flex-1 p-2 rounded bg-white border border-[#1f4f97] focus:outline-none"
              />
            </div>
            <textarea
              placeholder="Message"
              className="p-2 rounded min-h-[120px] bg-white border border-[#1f4f97] focus:outline-none"
            ></textarea>

            <button
              type="submit"
              className="px-8 py-2 rounded-md duration-200 bg-[#1f4f97] text-[#fcb200] hover:text-black hover:bg-white border hover:border"
            >
              Get Quote Now
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
