import { useEffect, useState } from "react";
import {
  Code2,
  Globe,
  Smartphone,
  BrainCircuit,
  Video,
  Megaphone,
} from "lucide-react";
import ServiceModal from "../components/ServiceModal";

const iconMap: any = {
  code: Code2,
  globe: Globe,
  mobile: Smartphone,
  ai: BrainCircuit,
  video: Video,
  marketing: Megaphone,
};

export default function Services() {
  const [services, setServices] = useState<any[]>([]);
  const [activeService, setActiveService] = useState<any>(null);

  useEffect(() => {
    setServices([
      {
        id: 1,
        icon: "code",
        title: "Software Development",
        description:
          "Custom, scalable, and secure software solutions tailored to business needs.",
      },
      {
        id: 2,
        icon: "globe",
        title: "Website & E-Commerce Development",
        description:
          "Modern, responsive websites and powerful e-commerce platforms that convert visitors into customers.",
      },
      {
        id: 3,
        icon: "mobile",
        title: "Mobile App Development",
        description:
          "High-performance Android and iOS applications with smooth user experience.",
      },
      {
        id: 4,
        icon: "ai",
        title: "AI & Automation Solutions",
        description:
          "Smart AI-driven systems, automation tools, and intelligent workflows.",
      },
      {
        id: 5,
        icon: "marketing",
        title: "Digital Marketing",
        description:
          "SEO, social media marketing, paid ads, and strategies to grow your online presence.",
      },
      {
        id: 6,
        icon: "video",
        title: "Branding & Logo Design",
        description:
          "Professional logo design and complete brand identity that makes you stand out.",
      },
    ]);
  }, []);

  return (
    <section className="py-20 bg-gray-50 dark:bg-slate-950">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-center text-4xl font-extrabold mb-14 dark:text-white">
          Our Services
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {services.map((service) => {
            const Icon = iconMap[service.icon];
            return (
              <div
                key={service.id}
                className="gradient-border rounded-xl p-6 bg-white dark:bg-slate-900 hover:scale-[1.03] transition-all"
              >
                <div className="w-14 h-14 flex items-center justify-center bg-blue-600 rounded-lg mb-6 animate-pulse">
                  <Icon className="text-white w-7 h-7" />
                </div>

                <h3 className="text-xl font-semibold mb-3 dark:text-white">
                  {service.title}
                </h3>

                <p className="text-gray-600 dark:text-gray-400">
                  {service.description}
                </p>

                <button
                  onClick={() => setActiveService(service)}
                  className="mt-5 text-blue-600 font-semibold"
                >
                  Read More →
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <ServiceModal
        service={activeService}
        onClose={() => setActiveService(null)}
      />
    </section>
  );
}
