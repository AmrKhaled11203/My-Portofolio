const mongoose = require("mongoose");
const uri =
  "mongodb+srv://Amr:Amr@portfolio.shgv544.mongodb.net/portfolio?appName=Portfolio";

async function seedProjects() {
  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB for seeding projects...");

    const projectSchema = new mongoose.Schema(
      {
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
      },
      { timestamps: true },
    );

    const Project =
      mongoose.models.Project || mongoose.model("Project", projectSchema);

    // Clear existing projects
    await Project.deleteMany({});
    console.log("Cleared existing projects.");

    const projects = [
      {
        _id: "69db7a10d49e7d4bc84ecccc",
        title: "Fruit Leaves",
        type: "React · E-commerce",
        description:
          "A premium agricultural products platform focused on organic leaves and fruits.",
        category: "primary",
        techStack: ["React", "Tailwind CSS", "Framer Motion"],
        liveUrl: "https://fruitleaves.com/",
        githubUrl: "#",
        image: null,
        featured: true,
      },
      {
        _id: "69db7a10d49e7d4bc84ecccd",
        title: "Bam Burger",
        type: "React · Interactive Menu",
        description:
          "High-performance interactive landing page with smooth GSAP animations and dynamic menus.",
        category: "secondary",
        techStack: ["React", "GSAP", "Tailwind CSS", "SmoothScroll"],
        liveUrl: "https://bam-burger.com/",
        githubUrl: "#",
        image: null,
        featured: true,
      },
      {
        _id: "69db7a10d49e7d4bc84eccce",
        title: "WeMisc",
        type: "Next.js · Business Solution",
        description:
          "Main corporate platform for WeMisc, focusing on digital transformation and cloud services.",
        category: "primary",
        techStack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma"],
        liveUrl: "https://main.wemisc.net/",
        githubUrl: "#",
        image: null,
        featured: true,
      },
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
