import React, { useState, useRef, useContext } from "react";
import { Upload } from "lucide-react";
import { MediaItem } from "../types";
import { AppContext } from "../App";

/* ================= DEFAULT GALLERY DATA ================= */

const defaultGallery = [
  {
    id: "s1",
    category: "Software",
    type: "image",
    url: "/gallary/enterprise softwares.jpg",
    title: "Enterprise Software",
    description:
      "Scalable, secure, and high-performance software solutions for modern businesses.",
  },
  {
    id: "w1",
    category: "Website",
    type: "image",
    url: "/gallary/website.jpg",
    title: "Website Development",
    description:
      "Responsive, fast, and SEO-friendly websites that convert visitors into customers.",
  },
  {
    id: "a1",
    category: "Apps",
    type: "image",
    url: "/gallary/app.jpg",
    title: "Mobile App Development",
    description:
      "User-friendly Android & iOS applications with smooth performance.",
  },
  {
    id: "d1",
    category: "Digital Marketing",
    type: "image",
    url: "/gallary/marketing.png",
    title: "Digital Marketing",
    description:
      "ROI-driven marketing strategies to grow your brand visibility online.",
  },
  {
    id: "l1",
    category: "Logo Design",
    type: "image",
    url: "/gallary/logo.jpg",
    title: "Logo Design",
    description:
      "Creative and memorable logos that define your brand identity.",
  },
  {
    id: "p1",
    category: "Photo Editing",
    type: "image",
    url: "/gallary/photo.jpg",
    title: "Photo Editing",
    description: "Professional photo retouching and enhancement services.",
  },
];

const categories = [
  "All",
  "Software",
  "Website",
  "Apps",
  "Digital Marketing",
  "Logo Design",
  "Photo Editing",
];

/* ================= GALLERY COMPONENT ================= */

const Gallery: React.FC = () => {
  const { galleryItems, addGalleryItem } = useContext(AppContext);
  const [activeCategory, setActiveCategory] = useState("All");
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsUploading(true);

    setTimeout(() => {
      const newItem: MediaItem = {
        id: Date.now().toString(),
        type: file.type.startsWith("video") ? "video" : "image",
        url: URL.createObjectURL(file),
        title: file.name,
      };
      addGalleryItem(newItem);
      setIsUploading(false);
      if (fileInputRef.current) fileInputRef.current.value = "";
    }, 1000);
  };

  const combinedGallery = [
    ...defaultGallery,
    ...galleryItems.map((item) => ({
      ...item,
      category: "All",
      description: "User uploaded media content",
    })),
  ];

  const filteredGallery =
    activeCategory === "All"
      ? combinedGallery
      : combinedGallery.filter((item) => item.category === activeCategory);

  return (
    <section className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* HEADER */}
        <div className="flex flex-col md:flex-row justify-between items-center mb-10">
          <div>
            <h2 className="text-3xl font-extrabold text-gray-900">
              Our Gallery
            </h2>
            <p className="mt-2 text-gray-600 max-w-xl">
              Explore our work across software, websites, mobile apps, branding,
              digital marketing, and creative design.
            </p>
          </div>

          <div className="mt-4 md:mt-0">
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*,video/*"
              className="hidden"
              id="media-upload"
            />
            <label
              htmlFor="media-upload"
              className={`cursor-pointer inline-flex items-center px-4 py-2 rounded-md text-sm font-medium text-white bg-accent hover:bg-blue-600 ${
                isUploading ? "opacity-70" : ""
              }`}
            >
              <Upload className="h-5 w-5 mr-2" />
              {isUploading ? "Uploading..." : "Upload Media"}
            </label>
          </div>
        </div>

        {/* FILTERS */}
        <div className="flex flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                activeCategory === cat
                  ? "bg-accent text-white"
                  : "bg-white border text-gray-600 hover:bg-gray-100"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* GRID */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredGallery.map((item) => (
            <div
              key={item.id}
              className="group relative rounded-xl overflow-hidden bg-white shadow-md border"
            >
              {item.type === "video" ? (
                <video
                  src={item.url}
                  controls
                  className="w-full h-64 object-cover"
                />
              ) : (
                <img
                  src={item.url}
                  alt={item.title}
                  className="w-full h-64 object-cover transition-transform duration-500 group-hover:scale-110"
                />
              )}

              {/* OVERLAY */}
              <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/40 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
                <div className="absolute bottom-0 p-5">
                  <h3 className="text-white font-semibold text-lg">
                    {item.title}
                  </h3>
                  <p className="text-gray-200 text-sm mt-1">
                    {item.description}
                  </p>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* EMPTY STATE */}
        {filteredGallery.length === 0 && (
          <div className="text-center py-20 text-gray-500">
            No media available in this category.
          </div>
        )}
      </div>
    </section>
  );
};

export default Gallery;
