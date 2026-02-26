import React from "react";
import second from "../assets/transfer/1.1-03.png";

const ContactUs = () => {
  return (
    <>
      {/* Title & Description Section */}
      <div className="max-w-7xl mx-auto px-6 mb-5 ">
        <h2 className="text-2xl uppercase text-center">Contact Us</h2>
        <div className="h-px mx-auto bg-gray-300 w-24" />
        <p className="mt-4 text-gray-600 text-sm leading-relaxed text-center">
          At 4K, we welcome all inquiries. <br />
          Our team is ready to assist you with solutions tailored to your project needs.

        </p>
      </div>

      {/* Contact Section */}
      <section
        id="contact"
        className="relative bg-cover bg-center bg-fixed bg-no-repeat h-[1050px] md:h-[700px] scroll-mt-[35vh]"
        style={{ backgroundImage: `url(${second})` }}
      >
        <div className="absolute inset-0 bg-black/50 z-0" />

        <div className="relative z-10 max-w-7xl lg:mx-auto py-20 px-5 text-white">
          <form>
            <div className="flex flex-col md:flex-row gap-16">
              <div className="md:w-1/2 ">
                <h2 className="text-3xl font-light mb-10">Let’s get in touch</h2>
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm">Full Name</label>
                    <input
                      type="text"
                      placeholder="John Doe"
                      className="w-full bg-transparent border-b border-gray-300 placeholder-white/60 focus:outline-none focus:border-white py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm">Telephone Number</label>
                    <input
                      type="tel"
                      placeholder="+971 50 123 4567"
                      className="w-full bg-transparent border-b border-gray-300 placeholder-white/60 focus:outline-none focus:border-white py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm">Message Title</label>
                    <input
                      type="text"
                      placeholder="Request for product information"
                      className="w-full bg-transparent border-b border-gray-300 placeholder-white/60 focus:outline-none focus:border-white py-2"
                    />
                  </div>
                  <div className="hidden md:block">
                    <label className="block text-sm">Message</label>
                    <textarea
                      rows="4"
                      placeholder="Please provide more details about your products and pricing."
                      className="w-full bg-transparent border-b border-gray-300 placeholder-white/60 focus:outline-none focus:border-white py-2 resize-none"
                    />
                  </div>
                </div>
              </div>

              <div className="md:w-1/2 md:py-[75px]">
                <div className="space-y-8">
                  <div>
                    <label className="block text-sm">Email</label>
                    <input
                      type="email"
                      placeholder="example@company.com"
                      className="w-full bg-transparent border-b border-gray-300 placeholder-white/60 focus:outline-none focus:border-white py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm">Company</label>
                    <input
                      type="text"
                      placeholder="ABC Building Materials LLC"
                      className="w-full bg-transparent border-b border-gray-300 placeholder-white/60 focus:outline-none focus:border-white py-2"
                    />
                  </div>

                  <div>
                    <label className="block text-sm">Country of Interest</label>
                    <input
                      type="text"
                      placeholder="United Arab Emirates"
                      className="w-full bg-transparent border-b border-gray-300 placeholder-white/60 focus:outline-none focus:border-white py-2"
                    />
                  </div>

                  <div className="md:hidden">
                    <label className="block text-sm">Message</label>
                    <textarea
                      rows="4"
                      placeholder="Please provide more details about your products and pricing."
                      className="w-full bg-transparent border-b border-gray-300 placeholder-white/60 focus:outline-none focus:border-white py-2 resize-none"
                    />
                  </div>
                </div>
              </div>
            </div>
            <button
              type="submit"
              className="mt-10 px-10 py-3 border border-white text-sm tracking-wide hover:bg-white hover:text-black transition"
            >
              Send Message
            </button>
          </form>
        </div>
      </section>
    </>
  );
};

export default ContactUs;
