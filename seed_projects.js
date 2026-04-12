const mongoose = require('mongoose');
const uri = "mongodb+srv://Amr:Amr@portfolio.shgv544.mongodb.net/portfolio?appName=Portfolio";

async function seedProjects() {
  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB for seeding projects...");

    const projectSchema = new mongoose.Schema({
      title: String,
      type: String,
      description: String,
      longDescription: String,
      category: {
        type: String,
        enum: ["primary", "secondary", "white"],
        default: "primary",
      },
      techStack: [String],
      liveUrl: String,
      githubUrl: String,
      image: String,
      featured: { type: Boolean, default: false },
    });

    const Project = mongoose.models.Project || mongoose.model("Project", projectSchema);

    // Clear existing projects
    await Project.deleteMany({});
    console.log("Cleared existing projects.");

    const projects = [
      {
        title: "Fruit Leaves",
        type: "React · E-commerce",
        description: "A premium agricultural products platform focused on organic leaves and fruits.",
        category: "primary",
        techStack: ["React", "Tailwind CSS", "Framer Motion"],
        liveUrl: "https://fruitleaves.com/",
        githubUrl: "#",
        image: "https://res.cloudinary.com/dzt3wegyf/image/upload/v1/portfolio_projects/fruitleaves",
        featured: true
      },
      {
        title: "Bam Burger",
        type: "React · Interactive Menu",
        description: "High-performance interactive landing page with smooth GSAP animations and dynamic menus.",
        category: "secondary",
        techStack: ["React", "GSAP", "Tailwind CSS", "SmoothScroll"],
        liveUrl: "https://bam-burger.com/",
        githubUrl: "#",
        image: "https://res.cloudinary.com/dzt3wegyf/image/upload/v1/portfolio_projects/bamburger",
        featured: true
      },
      {
        title: "WeMisc",
        type: "Next.js · Business Solution",
        description: "Main corporate platform for WeMisc, focusing on digital transformation and cloud services.",
        category: "primary",
        techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
        liveUrl: "https://main.wemisc.net/",
        githubUrl: "#",
        image: "https://res.cloudinary.com/dzt3wegyf/image/upload/v1/portfolio_projects/wemisc",
        featured: true
      },
      {
        title: "El-Rwad ATC",
        type: "Next.js · Professional Training",
        description: "Comprehensive educational platform for accounting and technical certifications.",
        category: "white",
        techStack: ["Next.js", "React", "Tailwind CSS", "Strapi CMS"],
        liveUrl: "https://elrowad-atc.wemisc.net/",
        githubUrl: "#",
        image: "https://res.cloudinary.com/dzt3wegyf/image/upload/v1/portfolio_projects/elrowad",
        featured: true
      },
      {
        title: "Snap Phone",
        type: "React · Mobile Store",
        description: "KSA-based mobile phones and accessories e-commerce interface with modern UI.",
        category: "secondary",
        techStack: ["React", "Tailwind CSS", "Context API"],
        liveUrl: "http://snapphoneksa.com/",
        githubUrl: "#",
        image: "https://res.cloudinary.com/dzt3wegyf/image/upload/v1/portfolio_projects/snapphone",
        featured: false
      },
      {
        title: "Oriental Touches",
        type: "React · Interior Design",
        description: "Portfolio showcase for a premium interior design firm specializing in oriental aesthetics.",
        category: "white",
        techStack: ["React", "Tailwind CSS", "AOS"],
        liveUrl: "http://orientaltouches.com/",
        githubUrl: "#",
        image: "https://res.cloudinary.com/dzt3wegyf/image/upload/v1/portfolio_projects/oriental",
        featured: false
      },
      {
        title: "Twing",
        type: "React · Logistics Platform",
        description: "Digital logistics and shipping management solution for modern enterprises.",
        category: "primary",
        techStack: ["React", "Tailwind CSS", "Redux Toolkit"],
        liveUrl: "https://www.ti-wing.com/",
        githubUrl: "#",
        image: "https://res.cloudinary.com/dzt3wegyf/image/upload/v1/portfolio_projects/twing",
        featured: false
      },
      {
        title: "Dr. Mohamed Mamdouh",
        type: "React · Medical Portal",
        description: "Professional medical services landing page and appointment inquiry system.",
        category: "secondary",
        techStack: ["React", "Tailwind CSS", "React Hook Form"],
        liveUrl: "https://doctor.wemisc.net/",
        githubUrl: "#",
        image: "https://res.cloudinary.com/dzt3wegyf/image/upload/v1/portfolio_projects/mamdouh",
        featured: false
      },
      {
        title: "Dr. Ahmed Mansour",
        type: "React · Specialized Service",
        description: "Clinical portfolio and patient communication interface for Dr. Ahmed Mansour.",
        category: "white",
        techStack: ["React", "Tailwind CSS", "Material Symbols"],
        liveUrl: "https://drahmedmansour.wemisc.net/",
        githubUrl: "#",
        image: "https://res.cloudinary.com/dzt3wegyf/image/upload/v1/portfolio_projects/mansour",
        featured: false
      }
    ];

    await Project.insertMany(projects);
    console.log(`Successfully seeded ${projects.length} projects!`);

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
}

seedProjects();
