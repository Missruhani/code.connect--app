
import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from './models/User.js';
import Post from './models/Post.js';
import dns from 'dns';

dns.setServers(['8.8.8.8', '1.1.1.1']);
dotenv.config();

const seedDatabase = async () => {
  try {
    await mongoose.connect(
      process.env.MONGO_URI ||
        process.env.MONGODB_URI ||
        process.env.MONGO_URL ||
        process.env.DATABASE_URL
    );
    console.log('✅ Connected to MongoDB Atlas for seeding...');

    // Clear old test posts so the feed looks clean and realistic
    await Post.deleteMany({});

    // Pass plain 'password123' because User.js automatically hashes passwordHash on save()
    const demoUsers = [
      {
        username: 'aarav_dev',
        email: 'aarav@codeconnect.io',
        passwordHash: 'password123',
        bio: 'Full-stack MERN developer building clean APIs and React UIs.',
        education: 'B.Tech Computer Science',
        currentlyWorkingOn: 'React & Node.js microservices',
      },
      {
        username: 'meera_codes',
        email: 'meera@codeconnect.io',
        passwordHash: 'password123',
        bio: 'Frontend engineer obsessed with CSS Grid, animations, and UX.',
        education: 'BCA Honours',
        currentlyWorkingOn: 'Design systems & accessibility',
      },
      {
        username: 'kabir_js',
        email: 'kabir@codeconnect.io',
        passwordHash: 'password123',
        bio: 'JavaScript enthusiast & open-source contributor.',
        education: 'B.Sc IT',
        currentlyWorkingOn: 'Real-time WebSocket apps',
      },
      {
        username: 'sana_py',
        email: 'sana@codeconnect.io',
        passwordHash: 'password123',
        bio: 'Python developer exploring data structures and backend automation.',
        education: 'M.Sc Computer Science',
        currentlyWorkingOn: 'FastAPI & data pipelines',
      },
    ];

    const createdUsers = [];
    for (const u of demoUsers) {
      let existing = await User.findOne({ email: u.email });
      if (existing) {
        existing.username = u.username;
        existing.passwordHash = u.passwordHash;
        existing.bio = u.bio;
        existing.education = u.education;
        existing.currentlyWorkingOn = u.currentlyWorkingOn;
        await existing.save();
      } else {
        existing = await User.create(u);
      }
      createdUsers.push(existing);
    }

    const [aarav, meera, kabir, sana] = createdUsers;

    // Create realistic coding posts with real likes from other users
    const demoPosts = [
      {
        author: aarav._id,
        content: 'Just refactored my React API calls using async/await with proper error handling. So much cleaner!',
        codeSnippet: `const fetchPosts = async () => {\n  try {\n    const res = await fetch('/api/posts');\n    return await res.json();\n  } catch (err) {\n    console.error('Failed to load:', err);\n  }\n};`,
        language: 'javascript',
        likes: [meera._id, kabir._id, sana._id],
      },
      {
        author: sana._id,
        content: 'Quick Python one-liner to flatten a 2D list using list comprehension. Saved me 5 lines of nested loops!',
        codeSnippet: `matrix = [[1, 2], [3, 4], [5, 6]]\nflat = [num for row in matrix for num in row]\nprint(flat)  # [1, 2, 3, 4, 5, 6]`,
        language: 'python',
        likes: [aarav._id, meera._id],
      },
      {
        author: kabir._id,
        content: 'Reminder: You can remove duplicates from a JavaScript array in a single line using Set.',
        codeSnippet: `const tags = ['react', 'node', 'react', 'mongodb', 'node'];\nconst uniqueTags = [...new Set(tags)];\nconsole.log(uniqueTags);`,
        language: 'javascript',
        likes: [aarav._id, sana._id],
      },
      {
        author: meera._id,
        content: 'Centered a div both vertically and horizontally with 2 lines of CSS Grid. Never going back to margins!',
        codeSnippet: `.center-box {\n  display: grid;\n  place-items: center;\n  min-height: 100vh;\n}`,
        language: 'css',
        likes: [aarav._id, kabir._id, sana._id],
      },
      {
        author: aarav._id,
        content: 'Express middleware pattern I use to protect private backend routes with JWT.',
        codeSnippet: `const authMiddleware = (req, res, next) => {\n  const token = req.headers.authorization?.split(' ')[1];\n  if (!token) return res.status(401).json({ message: 'No token' });\n  next();\n};`,
        language: 'javascript',
        likes: [kabir._id],
      },
      {
        author: sana._id,
        content: 'Handy Python dictionary merge operator introduced in Python 3.9+.',
        codeSnippet: `defaults = {'theme': 'dark', 'font': 14}\nuser_prefs = {'font': 16}\nsettings = defaults | user_prefs\nprint(settings)  # {'theme': 'dark', 'font': 16}`,
        language: 'python',
        likes: [meera._id, aarav._id],
      },
    ];

    await Post.insertMany(demoPosts);
    console.log('🎉 Database seeded successfully with 4 dev profiles and 6 real posts!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Seeding failed:', error);
    process.exit(1);
  }
};

seedDatabase();