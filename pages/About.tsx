import React from "react";
import {
  Code2,
  Globe,
  Smartphone,
  Brain,
  Database,
  CheckCircle,
} from "lucide-react";

const About: React.FC = () => {
  return (
    <section className="bg-gray-50">
      {/* ================= HERO ================= */}
      <div className="bg-gradient-to-r from-blue-600 to-indigo-700 text-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
          <h1 className="text-4xl sm:text-5xl font-extrabold">
            About AkhlaqueViews
          </h1>
          <p className="mt-4 max-w-3xl mx-auto text-lg text-blue-100">
            Crafting powerful software, websites, mobile applications, and
            digital solutions using modern technologies to help businesses grow.
          </p>
        </div>
      </div>

      {/* ================= WHO I AM ================= */}
      <div className="max-w-7xl mx-auto px-6 py-20">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-14 items-center">
          <img
            src="https://picsum.photos/800/600"
            alt="Working"
            className="rounded-2xl shadow-xl"
          />

          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">Who I Am</h2>
            <p className="mt-4 text-gray-600 leading-relaxed">
              I am <strong>Syed Akhlaque Alam</strong>, a passionate Software
              Engineer and Full-Stack Developer specializing in building
              scalable software systems, high-performance websites, and modern
              mobile applications. I combine technical expertise with creativity
              to deliver reliable and future-ready digital products.
            </p>
            <p className="mt-4 text-gray-600 leading-relaxed">
              From startups to growing businesses, I help transform ideas into
              secure, efficient, and user-friendly solutions using the latest
              technologies and industry best practices.
            </p>
          </div>
        </div>
      </div>

      {/* ================= WHAT I DO ================= */}
      <div className="bg-white py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-center text-gray-900">
            What I Do
          </h2>
          <p className="mt-4 text-center text-gray-600 max-w-2xl mx-auto">
            End-to-end development services tailored to your business needs.
          </p>

          <div className="mt-14 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
            <ServiceCard
              icon={Code2}
              title="Software Development"
              desc="Enterprise-grade, scalable, and secure software solutions."
            />
            <ServiceCard
              icon={Globe}
              title="Website Development"
              desc="Modern, responsive, and SEO-optimized websites."
            />
            <ServiceCard
              icon={Smartphone}
              title="App Development"
              desc="High-performance Android & iOS mobile applications."
            />
            <ServiceCard
              icon={Brain}
              title="AI & Automation"
              desc="Smart tools, automation, and AI-powered solutions."
            />
          </div>
        </div>
      </div>

      {/* ================= TECHNOLOGIES ================= */}
      <div className="bg-gray-50 py-20">
        <div className="max-w-7xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-center text-gray-900">
            Technologies I Specialize In
          </h2>

          <div className="mt-12 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-6 text-center">
            {[
              "HTML",
              "CSS",
              "JavaScript",
              "React",
              "Node.js",
              "Express",
              "Java",
              "Spring Boot",
              "Hibernate",
              "REST APIs",
              "MySQL",
              "MongoDB",
            ].map((tech) => (
              <div
                key={tech}
                className="bg-white py-4 rounded-xl shadow-sm border font-medium text-gray-700"
              >
                {tech}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= WHY CHOOSE ME ================= */}
      <div className="bg-white py-20">
        <div className="max-w-6xl mx-auto px-6">
          <h2 className="text-3xl font-extrabold text-center text-gray-900">
            Why Choose Me
          </h2>

          <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-8">
            {[
              "Full-stack expertise across multiple technologies",
              "Clean, scalable, and maintainable code",
              "Client-focused & result-driven approach",
              "On-time delivery with quality assurance",
            ].map((point) => (
              <div
                key={point}
                className="flex items-start gap-3 bg-gray-50 p-5 rounded-lg border"
              >
                <CheckCircle className="text-green-500 mt-1" />
                <p className="text-gray-700">{point}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* ================= VISION ================= */}
      <div className="bg-gradient-to-r from-indigo-700 to-blue-600 text-white py-16">
        <div className="max-w-5xl mx-auto text-center px-6">
          <h2 className="text-3xl font-extrabold">My Vision</h2>
          <p className="mt-4 text-blue-100 text-lg">
            To empower businesses and individuals through innovative software,
            reliable technology, and impactful digital experiences.
          </p>
        </div>
      </div>
    </section>
  );
};

/* ================= SERVICE CARD ================= */

const ServiceCard = ({ icon: Icon, title, desc }: any) => (
  <div className="bg-gray-50 p-6 rounded-xl shadow-sm border hover:shadow-lg transition">
    <Icon className="h-10 w-10 text-blue-600 mb-4" />
    <h3 className="text-lg font-semibold text-gray-900">{title}</h3>
    <p className="mt-2 text-gray-600 text-sm">{desc}</p>
  </div>
);

export default About;
