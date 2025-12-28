const express = require("express");
const router = express.Router();

router.get("/", (req, res) => {
  res.json([
    {
      id: "1",
      title: "Software Development",
      description:
        "Robust, scalable, and secure enterprise-grade software tailored for long-term business growth.",
      technologies:
        "Java, Spring Boot, Hibernate, REST APIs, Microservices, MySQL, Oracle",
      details:
        "We build enterprise software, internal tools, ERP systems, and cloud-ready applications with high security, performance, and scalability.",
      icon: "code",
    },
    {
      id: "2",
      title: "Website Development",
      description:
        "Modern, responsive websites focused on performance, SEO, and conversions.",
      technologies: "HTML, CSS, JavaScript, React.js, Node.js, Express.js, PHP",
      details:
        "From landing pages to full-scale business websites, we create visually stunning and fast-loading web experiences.",
      icon: "globe",
    },
    {
      id: "3",
      title: "Mobile App Development",
      description: "High-performance mobile apps with seamless UI/UX.",
      technologies: "React Native, Java, REST APIs, Node.js",
      details:
        "We design and develop Android & iOS apps with scalable backend integration.",
      icon: "mobile",
    },
    {
      id: "4",
      title: "AI Tools Development",
      description:
        "AI-powered tools that automate workflows and improve decision-making.",
      technologies: "AI APIs, Machine Learning, Node.js, Python",
      details:
        "Custom AI chatbots, automation tools, analytics engines, and smart assistants.",
      icon: "ai",
    },
    {
      id: "5",
      title: "Video Editing",
      description: "Cinematic video editing that enhances brand storytelling.",
      technologies: "Premiere Pro, After Effects, Motion Graphics",
      details:
        "Corporate videos, reels, ads, promotional edits with professional finish.",
      icon: "video",
    },
    {
      id: "6",
      title: "Digital Marketing",
      description: "ROI-focused digital marketing campaigns.",
      technologies: "SEO, Google Ads, Meta Ads, LinkedIn Marketing",
      details:
        "Lead generation, paid ads, SEO, and full-funnel marketing strategies.",
      icon: "marketing",
    },
  ]);
});

module.exports = router;
