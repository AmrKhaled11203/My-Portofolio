const mongoose = require('mongoose');
const uri = "mongodb+srv://Amr:Amr@portfolio.shgv544.mongodb.net/portfolio?appName=Portfolio";

async function seedSkills() {
  try {
    await mongoose.connect(uri);
    console.log("Connected to MongoDB for seeding skills...");

    // Define schema
    const skillSchema = new mongoose.Schema({
      name: { type: String, required: true },
      category: { type: String, default: "Frontend" },
      level: { type: Number, default: 80 },
      icon: { type: String },
    });

    const Skill = mongoose.models.Skill || mongoose.model("Skill", skillSchema);

    // Clear existing skills
    await Skill.deleteMany({});
    console.log("Cleared existing skills.");

    const skills = [
      // Frontend
      { name: "React", category: "Frontend", level: 95, icon: "react" },
      { name: "Next.js", category: "Frontend", level: 90, icon: "next_plan" },
      { name: "TypeScript", category: "Frontend", level: 85, icon: "code" },
      { name: "Tailwind CSS", category: "Frontend", level: 95, icon: "palette" },
      { name: "Redux", category: "Frontend", level: 80, icon: "account_tree" },
      { name: "HTML5/CSS3", category: "Frontend", level: 98, icon: "html" },

      // Backend
      { name: "Node.js", category: "Backend", level: 90, icon: "terminal" },
      { name: "Express.js", category: "Backend", level: 92, icon: "api" },
      { name: "MongoDB", category: "Backend", level: 88, icon: "database" },
      { name: "Mongoose", category: "Backend", level: 90, icon: "link" },
      { name: "REST APIs", category: "Backend", level: 95, icon: "cloud_sync" },

      // Mobile
      { name: "React Native", category: "Mobile", level: 85, icon: "smartphone" },
      { name: "Expo", category: "Mobile", level: 90, icon: "rocket" },

      // Tools
      { name: "Git & GitHub", category: "Tools", level: 92, icon: "history" },
      { name: "Docker", category: "Tools", level: 75, icon: "dock" },
      { name: "Postman", category: "Tools", level: 95, icon: "send" },
      { name: "Vercel", category: "Tools", level: 90, icon: "publish" },
      { name: "Firebase", category: "Tools", level: 80, icon: "local_fire_department" }
    ];

    await Skill.insertMany(skills);
    console.log(`Successfully seeded ${skills.length} skills!`);

    await mongoose.disconnect();
    console.log("Disconnected from MongoDB.");
    process.exit(0);
  } catch (error) {
    console.error("Seeding error:", error);
    process.exit(1);
  }
}

seedSkills();
