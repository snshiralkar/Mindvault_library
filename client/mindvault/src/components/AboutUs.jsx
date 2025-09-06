import Footer from "./Footer";
import Nav from "./Nav";

const AboutUs = () => {
  return (
    <div>
      <Nav />
      <div className="mt-25 bg-gray-100 p-10">
        <h1 className="text-3xl font-bold text-center text-[rgb(38,43,55)]">
          About Us
        </h1>
        <p className="text-center text-xl text-slate-500 mb-10">
          Welcome to Mindvault Library, your premier study room for dedicated
          students.
        </p>
        <div className="grid md:grid-cols-2">
          <div className="flex flex-col gap-5">
            <div className="bg-white rounded-xl flex flex-col gap-5 p-10">
              <h1 className="text-xl font-semibold">Our Mission</h1>
              <p className="text-slate-500 text-lg">
                Our mission is to provide a conducive environment for students
                preparing for various exams, helping them achieve their academic
                goals.
              </p>
            </div>
            <div className="bg-white rounded-xl flex flex-col gap-5 p-10">
              <h1 className="text-xl font-semibold">Our Vision</h1>
              <p className="text-slate-500 text-lg">
                We envision a future where every student has access to quality
                study spaces that enhance their learning experience and success.
              </p>
            </div>
          </div>
          <div>
            <img src="images/about-us.png" alt="" />
          </div>
        </div>
      </div>
      <Footer />
    </div>
  );
};

export default AboutUs;
