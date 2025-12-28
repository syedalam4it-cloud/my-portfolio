import React from "react";
import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";

const Home: React.FC = () => {
  return (
    <div className="flex flex-col min-h-screen">
      {/* Hero Section */}
      <div className="relative bg-primary overflow-hidden min-h-[90vh] flex items-center justify-center">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0">
          <img
            className="w-full h-full object-cover transform scale-105"
            src="https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?ixlib=rb-4.0.3&auto=format&fit=crop&w=2000&q=80"
            alt="Beautiful Mountains Background"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-gray-900/95 via-gray-900/80 to-gray-900/40"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full py-12 sm:py-20">
          <div className="lg:grid lg:grid-cols-12 lg:gap-16 items-center">
            {/* Text Content */}
            <div className="sm:text-center md:max-w-2xl md:mx-auto lg:col-span-7 lg:text-left">
              <h1 className="text-4xl tracking-tight font-extrabold text-white sm:text-5xl md:text-6xl mb-6">
                <span className="block text-gray-300 text-lg sm:text-xl font-medium uppercase tracking-wider mb-2">
                  Portfolio
                </span>
                <span className="block">Creating Visual</span>
                <span className="block text-accent">Masterpieces</span>
              </h1>
              <p className="mt-4 text-lg text-gray-300 sm:mt-5 sm:text-xl lg:text-lg xl:text-xl font-light leading-relaxed">
                Hello, I am{" "}
                <span className="text-white font-semibold">
                  Syed Akhlaque Alam
                </span>
                . I specialize in designing and developing robust software
                systems and digital applications that solve real-world business
                challenges.
              </p>
              <div className="mt-8 sm:mt-10 sm:flex sm:justify-center lg:justify-start gap-4">
                <Link
                  to="/gallery"
                  className="flex items-center justify-center px-8 py-4 border border-transparent text-base font-bold rounded-full text-white bg-accent hover:bg-blue-600 transition-all transform hover:-translate-y-1 shadow-lg hover:shadow-blue-500/30"
                >
                  View Gallery
                </Link>
                <Link
                  to="/contact"
                  className="flex items-center justify-center px-8 py-4 border border-gray-500 text-base font-bold rounded-full text-gray-200 hover:bg-white hover:text-primary transition-all transform hover:-translate-y-1 backdrop-blur-sm"
                >
                  Contact Me
                </Link>
              </div>
            </div>

            {/* Profile Image Card */}
            <div className="mt-16 lg:mt-0 lg:col-span-5 relative">
              {/* Decorative elements behind image */}
              <div className="absolute top-0 right-0 -mr-8 -mt-8 w-64 h-64 bg-accent/20 rounded-full blur-3xl"></div>
              <div className="absolute bottom-0 left-0 -ml-8 -mb-8 w-64 h-64 bg-blue-500/20 rounded-full blur-3xl"></div>

              <div className="relative mx-auto w-72 h-96 sm:w-80 sm:h-[28rem] lg:w-[400px] lg:h-[500px] rounded-2xl overflow-hidden shadow-2xl border border-white/10 group">
                {/* User Image - Ensure 'profile.jpg' is in your public folder */}
                <img
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110"
                  src="/akhlaque.jpeg"
                  alt="Syed Akhlaque Alam"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-60 group-hover:opacity-40 transition-opacity"></div>

                <div className="absolute bottom-6 left-6 right-6">
                  <div className="bg-white/10 backdrop-blur-md rounded-xl p-4 border border-white/20">
                    <p className="text-white font-bold text-lg">
                      Syed Akhlaque Alam
                      <br />
                      M.Tech(CS & E), M.Sc.
                    </p>
                    <p className="text-blue-300 text-sm">Creative Director</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Feature Preview */}
      <section className="py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto">
            <h2 className="text-base text-accent font-semibold tracking-wide uppercase">
              Expertise
            </h2>
            <p className="mt-2 text-3xl leading-8 font-extrabold tracking-tight text-gray-900 sm:text-4xl">
              Professional Services Tailored For You
            </p>
            <p className="mt-4 text-xl text-gray-500">
              We bring a unique perspective to every project, ensuring quality
              and creativity in every shot.
            </p>
          </div>

          <div className="mt-16">
            <div className="space-y-10 md:space-y-0 md:grid md:grid-cols-3 md:gap-x-8 md:gap-y-10">
              {/* Feature 1 */}
              <div className="relative group p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gray-100">
                <div className="absolute top-0 left-0 -mt-4 -ml-4 h-16 w-16 bg-blue-100 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform"></div>
                <h3 className="relative text-xl font-bold text-gray-900 mt-2">
                  Software Engineering
                </h3>
                <p className="relative mt-4 text-base text-gray-500">
                  Creating Software with various technologies like java, Spring
                  Boot, Hibernate,Rest WebServices, Microservices, React Js,Node
                  Js, MySql, Oracle, MangoDb and so on. Software development
                  involves building robust and scalable applications using
                  modern technologies like Java, Spring Boot, Hibernate for
                  backend logic, and React.js or Node.js for dynamic frontend
                  experiences. It focuses on creating efficient, secure, and
                  maintainable software solutions tailored to business needs.
                </p>
              </div>
              {/* Feature 2 */}
              <div className="relative group p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gray-100">
                <div className="absolute top-0 left-0 -mt-4 -ml-4 h-16 w-16 bg-blue-100 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform"></div>
                <h3 className="relative text-xl font-bold text-gray-900 mt-2">
                  Interactibe and Mordern Web Site Development
                </h3>
                <p className="relative mt-4 text-base text-gray-500">
                  Website development involves creating and maintaining
                  websites, including designing layouts, coding functionality,
                  and integrating content to provide an engaging user
                  experience. It covers both frontend (visuals and
                  interactivity) and backend (server, database, and application
                  logic) development. Effective websites are responsive, fast,
                  and optimized for accessibility and SEO.
                </p>
              </div>
              {/* Feature 3 */}
              <div className="relative group p-8 bg-gray-50 rounded-2xl hover:bg-white hover:shadow-xl transition-all border border-transparent hover:border-gray-100">
                <div className="absolute top-0 left-0 -mt-4 -ml-4 h-16 w-16 bg-blue-100 rounded-2xl transform rotate-6 group-hover:rotate-12 transition-transform"></div>
                <h3 className="relative text-xl font-bold text-gray-900 mt-2">
                  Apps Developments
                </h3>
                <h3 className="relative text-xl font-bold text-gray-900 mt-2">
                  Design
                </h3>
                <p className="relative mt-4 text-base text-gray-500">
                  App development focuses on creating intuitive and
                  high-performance mobile and web applications that provide
                  seamless user experiences. Using modern frameworks and
                  technologies, apps are designed to be scalable, secure, and
                  responsive across all devices.
                </p>
              </div>
            </div>
          </div>
          <div className="mt-16 text-center">
            <Link
              to="/services"
              className="inline-flex items-center text-accent font-bold hover:text-blue-700 transition-colors"
            >
              Explore all services <ArrowRight className="ml-2 h-5 w-5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
