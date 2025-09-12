import ContactForm from "./contact-form";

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
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
