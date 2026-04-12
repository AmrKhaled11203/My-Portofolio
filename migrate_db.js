const mongoose = require('mongoose');

const oldUri = "mongodb+srv://Amr:Amr@portfolio.shgv544.mongodb.net/test?appName=Portfolio";
const newUri = "mongodb+srv://Amr:Amr@portfolio.shgv544.mongodb.net/portfolio?appName=Portfolio";
const bcrypt = require('bcryptjs');

async function run() {
  try {
    // 1. Connect to 'test' and drop it
    console.log("Connecting to old 'test' DB...");
    await mongoose.connect(oldUri);
    console.log("Dropping 'test' DB...");
    await mongoose.connection.db.dropDatabase();
    await mongoose.disconnect();
    console.log("Successfully dropped 'test' DB");

    // 2. Connect to 'portfolio' and seed admin
    console.log("Connecting to new 'portfolio' DB...");
    await mongoose.connect(newUri);
    
    // We can define the schema inline just for this seed script
    const userSchema = new mongoose.Schema(
      {
        name: String,
        email: { type: String, unique: true },
        password: String,
        role: { type: String, default: "admin" },
      },
      { timestamps: true }
    );
    
    const User = mongoose.models.User || mongoose.model('User', userSchema);
    
    const email = 'admin@portfolio.com';
    const password = 'password123';
    
    const existingAdmin = await User.findOne({ email });
    if (!existingAdmin) {
      console.log("Seeding admin user...");
      const hashedPassword = await bcrypt.hash(password, 10);
      await User.create({ name: 'Admin', email, password: hashedPassword });
      console.log("Admin user created in 'portfolio' DB.");
    } else {
      console.log("Admin user already exists in 'portfolio' DB.");
    }

    await mongoose.disconnect();
    console.log("Done.");
    process.exit(0);
  } catch (error) {
    console.error("Error occurred:");
    console.error(error);
    process.exit(1);
  }
}

run();
