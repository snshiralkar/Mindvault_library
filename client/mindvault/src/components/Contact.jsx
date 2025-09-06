import Footer from "./Footer";
import Nav from "./Nav";

const Contact = () => {
  return (
    <>
      <Nav />
      <div className="mt-25">
        <div className="mt-10 bg-gray-200">
          <div className="min-h-screen flex justify-center items-center px-4">
            <div className="w-full max-w-lg bg-white p-6 sm:p-10 rounded-xl shadow-md">
              <h1 className="text-center font-semibold text-2xl sm:text-3xl mb-2">
                Contact Us
              </h1>
              <p className="text-lg font-semibold text-center mb-6">
                We would love to hear from you!
              </p>

              <form action="" className="flex flex-col gap-4">
                <div className="flex flex-col">
                  <label className="font-semibold text-base sm:text-lg mb-1">
                    Name
                  </label>
                  <input
                    type="text"
                    name="name"
                    placeholder="Enter your name"
                    className="px-3 py-2 border border-gray-300 rounded outline-blue-500"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-semibold text-base sm:text-lg mb-1">
                    Contact No.
                  </label>
                  <input
                    type="tel"
                    name="contact"
                    placeholder="9876543210"
                    className="px-3 py-2 border border-gray-300 rounded outline-blue-500"
                  />
                </div>

                <div className="flex flex-col">
                  <label className="font-semibold text-base sm:text-lg mb-1">
                    Message
                  </label>
                  <textarea
                    name="message"
                    placeholder="Enter Your Message Here"
                    rows="4"
                    className="px-3 py-2 border border-gray-300 rounded outline-blue-500 resize-none"
                  ></textarea>
                </div>

                <button className="bg-blue-600 text-white font-semibold py-2 rounded hover:bg-blue-700 transition-all">
                  Submit
                </button>
              </form>
            </div>
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
};

export default Contact;
