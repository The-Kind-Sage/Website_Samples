import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import dotenv from 'dotenv';
import path from 'path';
import fs from 'fs';
import { fileURLToPath } from 'url';
import multer from 'multer';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcrypt';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
dotenv.config({ path: path.join(__dirname, '.env') });

const isServerless = process.env.VERCEL === '1' || !!process.env.FUNCTIONS_WORKER_RUNTIME;
const UPLOADS_DIR = isServerless ? path.join('/tmp', 'uploads') : path.join(__dirname, 'uploads');
const CV_DIR = path.join(UPLOADS_DIR, 'cv');
const IMAGES_DIR = path.join(UPLOADS_DIR, 'images');
try {
  fs.mkdirSync(CV_DIR, { recursive: true });
  fs.mkdirSync(IMAGES_DIR, { recursive: true });
} catch (err) {
  console.warn('⚠ Could not create upload directories:', err.message);
}

const app = express();
app.use(cors());
app.use(express.json({ limit: '2mb' }));
app.use('/uploads', express.static(UPLOADS_DIR));

const PORT = process.env.PORT || 5000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/';
const DB_NAME = process.env.MONGODB_DB_NAME || 'portfolio';
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key-change-in-production';

let connectionPromise = null;

const ensureConnection = async () => {
  if (mongoose.connection.readyState === 1) {
    return;
  }
  
  if (!connectionPromise) {
    connectionPromise = mongoose.connect(MONGODB_URI, {
      dbName: DB_NAME,
      serverSelectionTimeoutMS: 15000,
      socketTimeoutMS: 45000,
      connectTimeoutMS: 15000,
      maxPoolSize: 10,
    })
      .then(() => {
        let maskedUri = MONGODB_URI;
        try {
          maskedUri = MONGODB_URI.replace(/(mongodb(?:\+srv)?:\/\/)([^@]+)@/, '$1<redacted>@');
        } catch (e) {
          maskedUri = '<unavailable>';
        }
        console.log(`✓ Connected to MongoDB at ${maskedUri} (database: ${DB_NAME})`);
        seedData();
      })
      .catch(err => {
        connectionPromise = null; // Reset to allow retry on next request
        console.warn('⚠ Could not connect to MongoDB:', err.name, err.message);
        throw err;
      });
  }
  
  await connectionPromise;
};

// Try to auto-connect at startup, but ignore errors (we will retry inside requests)
ensureConnection().catch(() => {});

// --- SCHEMAS (aligned with admin + public site) ---

const HomeSchema = new mongoose.Schema({
  navbarBrand: { type: String, default: 'COSMOS' },
  title: { type: String, default: 'FUTURE' },
  subtitle: { type: String, default: 'DEVELOPER' },
  profession: String,
  description: String,
  homeImage: String,
  ctaPrimary: { type: String, default: 'EXPLORE PROJECTS' },
  ctaSecondary: { type: String, default: 'DOWNLOAD CV' },
  cvUrl: String,
  stats: [{ value: String, label: String }],
  techStack: [{
    icon: String,
    label: String,
    top: String,
    right: String,
    left: String,
    delay: Number,
  }],
}, { timestamps: true });

const AboutSchema = new mongoose.Schema({
  badge: { type: String, default: 'MERCURY • CORE PROFILE' },
  headline: { type: String, default: 'ENGINEER OF' },
  headlineAccent: { type: String, default: 'TOMORROW' },
  bio: String,
  image: String,
  imageCaption: { type: String, default: 'SPACE ARCHITECT' },
  imageSubcaption: { type: String, default: 'STATION COMMANDER' },
  name: String,
  role: String,
  location: String,
  email: String,
  github: String,
  linkedin: String,
  twitter: String,
  website: String,
  highlights: [{ label: String, value: String }],
  traits: [{ icon: String, label: String, desc: String }],
}, { timestamps: true });

const SkillSchema = new mongoose.Schema({
  category: String,
  icon: String,
  skills: [String],
  gradient: { type: String, default: 'from-violet-600 to-indigo-600' },
}, { timestamps: true });

const ProjectSchema = new mongoose.Schema({
  title: String,
  desc: String,
  image: String,
  tags: [String],
  gradient: { type: String, default: 'from-violet-600 to-indigo-600' },
  size: { type: String, default: 'lg:col-span-6' },
  github: String,
  demo: String,
  featured: { type: Boolean, default: false },
}, { timestamps: true });

const ExperienceSchema = new mongoose.Schema({
  year: String,
  duration: String,
  company: String,
  role: String,
  description: String,
  gradient: { type: String, default: 'from-violet-600 to-fuchsia-600' },
  location: String,
  type: String,
  logo: String,
  bullets: [String],
  tech: [String],
  stats: [{ label: String, value: String }],
}, { timestamps: true });

const ContactSettingsSchema = new mongoose.Schema({
  badge: { type: String, default: 'NEPTUNE • DEEPEST REACHES' },
  title: { type: String, default: "LET'S BUILD" },
  titleAccent: { type: String, default: 'THE FUTURE' },
  description: String,
  email: { type: String, default: 'hello@cosmos.dev' },
  ctaText: { type: String, default: 'INITIATE CONTACT' },
  socialLinks: [{ label: String, href: String, icon: String }],
  stats: [{ label: String, value: String, icon: String }],
}, { timestamps: true });

const MessageSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  message: { type: String, required: true },
}, { timestamps: true });

const AdminSchema = new mongoose.Schema({
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
}, { timestamps: true });

const Home = mongoose.model('Home', HomeSchema);
const About = mongoose.model('About', AboutSchema);
const Skill = mongoose.model('Skill', SkillSchema);
const Project = mongoose.model('Project', ProjectSchema);
const Experience = mongoose.model('Experience', ExperienceSchema);
const ContactSettings = mongoose.model('ContactSettings', ContactSettingsSchema);
const Message = mongoose.model('Message', MessageSchema);
const Admin = mongoose.model('Admin', AdminSchema);

// --- HELPERS ---

const dbReady = async (req, res, next) => {
  try {
    await ensureConnection();
    next();
  } catch (err) {
    return res.status(503).json({ message: 'Database not connected', error: err.message });
  }
};

const authenticateToken = (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    return res.status(401).json({ message: 'Access denied' });
  }

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Invalid token' });
    }
    req.user = user;
    next();
  });
};

const getAll = (Model) => async (req, res) => {
  try {
    const data = await Model.find().sort({ createdAt: 1 });
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const create = (Model) => async (req, res) => {
  try {
    const body = normalizeBody(req.body, Model.modelName);
    const newItem = new Model(body);
    await newItem.save();
    res.status(201).json(newItem);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const update = (Model) => async (req, res) => {
  try {
    const body = normalizeBody(req.body, Model.modelName);
    const updated = await Model.findByIdAndUpdate(req.params.id, body, { new: true, runValidators: true });
    if (!updated) return res.status(404).json({ message: 'Not found' });
    res.json(updated);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

const remove = (Model) => async (req, res) => {
  try {
    const deleted = await Model.findByIdAndDelete(req.params.id);
    if (!deleted) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const getSingleton = (Model) => async (req, res) => {
  try {
    const data = await Model.findOne().sort({ updatedAt: -1 });
    if (data?.image && (Model.modelName === 'About' || Model.modelName === 'Project')) {
      const doc = data.toObject ? data.toObject() : { ...data };
      doc.image = normalizeImageField(doc.image);
      return res.json(doc);
    }
    res.json(data);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
};

const evaluateFallback = (fallbackDataOrFn) =>
  (typeof fallbackDataOrFn === 'function' ? fallbackDataOrFn() : fallbackDataOrFn);

const getSingletonWithFallback = (Model, fallbackDataOrFn) => async (req, res) => {
  try {
    await ensureConnection();
    return getSingleton(Model)(req, res);
  } catch (err) {
    console.warn(`Database not available, using fallback for ${Model.modelName}:`, err.message);
    return res.json(evaluateFallback(fallbackDataOrFn));
  }
};

const getAllWithFallback = (Model, fallbackDataOrFn) => async (req, res) => {
  try {
    await ensureConnection();
    const data = await Model.find().sort({ createdAt: 1 });
    res.json(data);
  } catch (err) {
    console.warn(`Database not available, using fallback for ${Model.modelName}:`, err.message);
    return res.json(evaluateFallback(fallbackDataOrFn));
  }
};

const upsertSingleton = (Model) => async (req, res) => {
  try {
    const body = normalizeBody(req.body, Model.modelName);
    let doc = await Model.findOne();
    if (doc) {
      Object.assign(doc, body);
      await doc.save();
      res.json(doc);
    } else {
      doc = await Model.create(body);
      res.status(201).json(doc);
    }
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
};

/** Clean about/project image paths (e.g. strip " w=800" after filename) */
function normalizeImageField(image) {
  if (!image || typeof image !== 'string') return image;
  let s = image.trim();
  const m = s.match(/^(\/?[\w./-]+\.(jpg|jpeg|png|gif|webp|avif|svg))/i);
  if (m) s = m[1];
  if (s.startsWith('http://') || s.startsWith('https://')) return s;
  if (s.startsWith('/uploads/')) return s;
  if (s.startsWith('/images/')) return s;
  if (s.startsWith('images/')) return `/uploads/images/${s.slice(7)}`;
  if (!s.startsWith('/')) return `/uploads/images/${s}`;
  return s;
}

/** Normalize legacy / admin field aliases before save */
function normalizeBody(body, modelName) {
  const data = { ...body };
  delete data.__v;

  if (modelName === 'Skill') {
    if (data.title && !data.category) data.category = data.title;
    if (data.category && !data.title) data.title = data.category;
  }

  if (modelName === 'Project') {
    if (data.description && !data.desc) data.desc = data.description;
    if (data.desc && !data.description) data.description = data.desc;
    if (data.live && !data.demo) data.demo = data.live;
    if (data.demo && !data.live) data.live = data.demo;
  }

  if (modelName === 'Experience') {
    if (data.duration && !data.year) data.year = data.duration;
    if (data.year && !data.duration) data.duration = data.year;
    if (data.color && !data.gradient) data.gradient = data.color;
    if (data.gradient && !data.color) data.color = data.gradient;
  }

  if (modelName === 'About' && data.image) {
    data.image = normalizeImageField(data.image);
  }

  if (modelName === 'Project' && data.image) {
    data.image = normalizeImageField(data.image);
  }

  if (modelName === 'Home') {
    if (data.line1 && !data.title) data.title = data.line1;
    if (data.line2 && !data.subtitle) data.subtitle = data.line2;
    if (data.btnPrimary && !data.ctaPrimary) data.ctaPrimary = data.btnPrimary;
    if (data.btnSecondary && !data.ctaSecondary) data.ctaSecondary = data.btnSecondary;
    if (data.floatingBadges && !data.techStack) {
      data.techStack = data.floatingBadges.map((b) => ({
        icon: b.icon,
        label: b.label,
        top: b.top,
        left: b.left,
        right: b.right,
        delay: b.delay ?? 0,
      }));
    }
    if (data.homeImage) {
      data.homeImage = normalizeImageField(data.homeImage);
    }
  }

  return data;
}

// --- ROUTES ---

const cvStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, CV_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '.pdf';
    cb(null, `resume${ext.toLowerCase()}`);
  },
});

const uploadCv = multer({
  storage: cvStorage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok =
      /\.(pdf|doc|docx)$/i.test(file.originalname) ||
      ['application/pdf', 'application/msword', 'application/vnd.openxmlformats-officedocument.wordprocessingml.document'].includes(file.mimetype);
    cb(ok ? null : new Error('Only PDF or Word documents allowed'), ok);
  },
});

const aboutImageStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, IMAGES_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '.jpg';
    cb(null, `about${ext.toLowerCase()}`);
  },
});

const uploadAboutImage = multer({
  storage: aboutImageStorage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok =
      /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(file.originalname) ||
      /^image\//.test(file.mimetype);
    cb(ok ? null : new Error('Only image files allowed (jpg, png, webp, gif)'), ok);
  },
});

const homeImageStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, IMAGES_DIR),
  filename: (_req, file, cb) => {
    const ext = path.extname(file.originalname) || '.jpg';
    cb(null, `home${ext.toLowerCase()}`);
  },
});

const uploadHomeImage = multer({
  storage: homeImageStorage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok =
      /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(file.originalname) ||
      /^image\//.test(file.mimetype);
    cb(ok ? null : new Error('Only image files allowed (jpg, png, webp, gif)'), ok);
  },
});

const projectImageStorage = multer.diskStorage({
  destination: (_req, _file, cb) => cb(null, IMAGES_DIR),
  filename: (_req, file, cb) => {
    const uniqueSuffix = Date.now() + '-' + Math.round(Math.random() * 1e9);
    const ext = path.extname(file.originalname) || '.jpg';
    cb(null, `project-${uniqueSuffix}${ext.toLowerCase()}`);
  },
});

const uploadProjectImage = multer({
  storage: projectImageStorage,
  limits: { fileSize: 8 * 1024 * 1024 },
  fileFilter: (_req, file, cb) => {
    const ok =
      /\.(jpg|jpeg|png|gif|webp|avif)$/i.test(file.originalname) ||
      /^image\//.test(file.mimetype);
    cb(ok ? null : new Error('Only image files allowed (jpg, png, webp, gif)'), ok);
  },
});

app.post('/api/upload/about-image', dbReady, (req, res) => {
  uploadAboutImage.single('image')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message || 'Upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    try {
      const imageUrl = `/uploads/images/${req.file.filename}`;
      let about = await About.findOne();
      if (about) {
        about.image = imageUrl;
        await about.save();
      } else {
        about = await About.create({ image: imageUrl });
      }
      res.json({ imageUrl, about });
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  });
});

app.post('/api/upload/home-image', dbReady, (req, res) => {
  uploadHomeImage.single('image')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message || 'Upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    try {
      const imageUrl = `/uploads/images/${req.file.filename}`;
      let home = await Home.findOne();
      if (home) {
        home.homeImage = imageUrl;
        await home.save();
      } else {
        home = await Home.create({ homeImage: imageUrl });
      }
      res.json({ imageUrl, home });
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  });
});

app.post('/api/upload/project-image', dbReady, (req, res) => {
  uploadProjectImage.single('image')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message || 'Upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    try {
      const imageUrl = `/uploads/images/${req.file.filename}`;
      res.json({ imageUrl });
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  });
});

app.post('/api/upload/cv', dbReady, (req, res) => {
  uploadCv.single('cv')(req, res, async (err) => {
    if (err) {
      return res.status(400).json({ message: err.message || 'Upload failed' });
    }
    if (!req.file) {
      return res.status(400).json({ message: 'No file uploaded' });
    }
    try {
      const cvUrl = `/uploads/cv/${req.file.filename}`;
      let home = await Home.findOne();
      if (home) {
        home.cvUrl = cvUrl;
        await home.save();
      } else {
        home = await Home.create({ cvUrl });
      }
      res.json({ cvUrl, home });
    } catch (e) {
      res.status(500).json({ message: e.message });
    }
  });
});

app.get('/api/health', (req, res) => {
  res.json({
    ok: true,
    database: mongoose.connection.readyState === 1 ? 'connected' : 'disconnected',
  });
});

// Debug endpoint (temporary): reports whether runtime sees MongoDB env vars (masked)
app.get('/api/_debug_env', (req, res) => {
  try {
    const uriSet = !!process.env.MONGODB_URI;
    const dbNameSet = !!process.env.MONGODB_DB_NAME;
    res.json({
      ok: true,
      mongodbUriSet: uriSet,
      mongodbDbNameSet: dbNameSet,
      nodeEnv: process.env.NODE_ENV || null,
    });
  } catch (e) {
    res.status(500).json({ ok: false, error: e.message });
  }
});

// Singleton sections
app.get('/api/home', getSingletonWithFallback(Home, () => SEED_HOME));
app.post('/api/home', dbReady, authenticateToken, upsertSingleton(Home));
app.put('/api/home', dbReady, authenticateToken, upsertSingleton(Home));
app.put('/api/home/:id', dbReady, authenticateToken, update(Home));

app.get('/api/about', getSingletonWithFallback(About, () => SEED_ABOUT));
app.post('/api/about', dbReady, authenticateToken, upsertSingleton(About));
app.put('/api/about', dbReady, authenticateToken, upsertSingleton(About));
app.put('/api/about/:id', dbReady, authenticateToken, update(About));

app.get('/api/contact', getSingletonWithFallback(ContactSettings, () => SEED_CONTACT));
app.post('/api/contact', dbReady, authenticateToken, upsertSingleton(ContactSettings));
app.put('/api/contact', dbReady, authenticateToken, upsertSingleton(ContactSettings));
app.put('/api/contact/:id', dbReady, authenticateToken, update(ContactSettings));

// Collection sections
app.get('/api/skills', getAllWithFallback(Skill, () => SEED_SKILLS));
app.post('/api/skills', dbReady, authenticateToken, create(Skill));
app.put('/api/skills/:id', dbReady, authenticateToken, update(Skill));
app.delete('/api/skills/:id', dbReady, authenticateToken, remove(Skill));

app.get('/api/projects', getAllWithFallback(Project, () => SEED_PROJECTS));
app.post('/api/projects', dbReady, authenticateToken, create(Project));
app.put('/api/projects/:id', dbReady, authenticateToken, update(Project));
app.delete('/api/projects/:id', dbReady, authenticateToken, remove(Project));

app.get('/api/experience', getAllWithFallback(Experience, () => SEED_EXPERIENCE));
app.post('/api/experience', dbReady, authenticateToken, create(Experience));
app.put('/api/experience/:id', dbReady, authenticateToken, update(Experience));
app.delete('/api/experience/:id', dbReady, authenticateToken, remove(Experience));

// Contact form messages (inbox)
app.get('/api/messages', dbReady, authenticateToken, getAll(Message));
app.post('/api/messages', dbReady, create(Message));
app.delete('/api/messages/:id', dbReady, authenticateToken, remove(Message));

// Admin authentication
app.post('/api/admin/login', dbReady, async (req, res) => {
  try {
    const { username, password } = req.body;

    if (!username || !password) {
      return res.status(400).json({ message: 'Username and password required' });
    }

    const admin = await Admin.findOne({ username });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const validPassword = await bcrypt.compare(password, admin.password);
    if (!validPassword) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign(
      { id: admin._id, username: admin.username },
      JWT_SECRET,
      { expiresIn: '24h' }
    );

    res.json({ token, username: admin.username });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// --- SEED (Rohit Chand — IT student portfolio) ---

const SEED_HOME = {
  navbarBrand: 'ROHIT CHAND',
  title: 'ROHIT',
  subtitle: 'CHAND',
  profession: 'IT Student & Software Developer',
  description:
    'Computer science student building reliable web applications with React, Node.js, and modern tooling. Focused on clean code, clear UX, and shipping projects that solve real problems.',
  ctaPrimary: 'VIEW PROJECTS',
  ctaSecondary: 'DOWNLOAD CV',
  stats: [
    { value: '15+', label: 'PROJECTS BUILT' },
    { value: '10+', label: 'TECHNOLOGIES' },
    { value: 'Open', label: 'TO OPPORTUNITIES' },
  ],
  techStack: [
    { icon: 'Code2', label: 'REACT', top: '10%', right: '5%', delay: 0 },
    { icon: 'Zap', label: 'NODE.JS', top: '45%', right: '0%', delay: 0.2 },
    { icon: 'Layers', label: 'TYPESCRIPT', top: '75%', right: '15%', delay: 0.4 },
    { icon: 'Brain', label: 'MONGODB', top: '20%', left: '0%', delay: 0.1 },
    { icon: 'Sparkles', label: 'TAILWIND', top: '60%', left: '-5%', delay: 0.3 },
  ],
};

const SEED_ABOUT = {
  badge: 'ABOUT ME',
  headline: 'IT STUDENT',
  headlineAccent: '& DEVELOPER',
  bio: 'I am Rohit Chand, an IT student passionate about full-stack development, data structures, and building products end to end. I enjoy turning ideas into polished interfaces backed by solid APIs and databases.',
  image: 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&h=800&fit=crop',
  imageCaption: 'Rohit Chand',
  imageSubcaption: 'IT Student & Software Developer',
  traits: [
    { icon: 'Brain', label: 'PROBLEM SOLVER', desc: 'Logical thinking' },
    { icon: 'Sparkles', label: 'FAST LEARNER', desc: 'New stacks quickly' },
    { icon: 'Zap', label: 'DETAIL ORIENTED', desc: 'Quality-first work' },
    { icon: 'Code2', label: 'CLEAN CODE', desc: 'Maintainable projects' },
  ],
};

const SEED_CONTACT = {
  badge: 'GET IN TOUCH',
  title: "LET'S",
  titleAccent: 'CONNECT',
  description:
    'Open to internships, freelance work, and collaboration on web projects. Send a message — I usually reply within a day.',
  email: 'hello@rohitchand.dev',
  ctaText: 'SEND EMAIL',
  socialLinks: [
    { label: 'GitHub', href: 'https://github.com', icon: 'github' },
    { label: 'LinkedIn', href: 'https://linkedin.com', icon: 'linkedin' },
    { label: 'Twitter', href: 'https://twitter.com', icon: 'twitter' },
    { label: 'Email', href: 'mailto:hello@rohitchand.dev', icon: 'email' },
  ],
  stats: [
    { label: 'RESPONSE', value: '< 24H', icon: 'Zap' },
    { label: 'LOCATION', value: 'REMOTE', icon: 'Globe' },
    { label: 'STATUS', value: 'AVAILABLE', icon: 'Sparkles' },
  ],
};

const SEED_SKILLS = [
  { category: 'FRONTEND', icon: '◈', skills: ['React', 'Next.js', 'TypeScript', 'Tailwind', 'HTML/CSS'], gradient: 'from-violet-600 to-indigo-600' },
  { category: 'BACKEND', icon: '◆', skills: ['Node.js', 'Express', 'MongoDB', 'REST APIs', 'JWT'], gradient: 'from-cyan-600 to-teal-600' },
  { category: 'TOOLS', icon: '◊', skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Figma'], gradient: 'from-amber-600 to-orange-600' },
];

const SEED_PROJECTS = [
  { title: 'Student Portal', desc: 'Full-stack academic dashboard with auth, grades, and announcements', image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=600&fit=crop', tags: ['REACT', 'NODE.JS'], size: 'lg:col-span-8', gradient: 'from-violet-600 to-indigo-600' },
  { title: 'Task Manager API', desc: 'REST API with JWT auth, MongoDB, and OpenAPI documentation', image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=600&fit=crop', tags: ['EXPRESS', 'MONGODB'], size: 'lg:col-span-4', gradient: 'from-cyan-600 to-teal-600' },
  { title: 'E-Commerce UI', desc: 'Responsive storefront with cart, filters, and checkout flow', image: 'https://images.unsplash.com/photo-1559028006-448665bd7c7f?w=800&h=600&fit=crop', tags: ['NEXT.JS', 'TAILWIND'], size: 'lg:col-span-4', gradient: 'from-pink-600 to-rose-600' },
  { title: 'Portfolio CMS', desc: 'This site — React frontend with Express admin and MongoDB content', image: 'https://images.unsplash.com/photo-1498050108023-c5249fa4b8e0?w=1200&h=800&fit=crop&q=85', tags: ['REACT', 'MONGODB'], size: 'lg:col-span-8', gradient: 'from-amber-600 to-orange-600', featured: true },
];

const SEED_EXPERIENCE = [
  { company: 'Tech Intern — Web Team', role: 'FRONTEND DEVELOPER INTERN', year: '2024 — PRESENT', duration: '2024 — PRESENT', gradient: 'from-violet-600 to-fuchsia-600', description: 'Built React dashboards, integrated REST APIs, and improved performance for internal tools.', stats: [{ label: 'FEATURES', value: '12+' }, { label: 'TEAM', value: 'AGILE' }, { label: 'STACK', value: 'REACT' }] },
  { company: 'University Coding Club', role: 'WEB DEVELOPER', year: '2023 — 2024', duration: '2023 — 2024', gradient: 'from-cyan-600 to-teal-600', description: 'Led workshops on React and delivered club website and event registration flows.', stats: [{ label: 'EVENTS', value: '8+' }, { label: 'MEMBERS', value: '40+' }, { label: 'STACK', value: 'MERN' }] },
];

function isLegacyAstroHome(doc) {
  return doc?.navbarBrand === 'COSMOS' || doc?.title === 'FUTURE' || /orbital|stellar|cosmos/i.test(doc?.description || '');
}

function isLegacyAstroAbout(doc) {
  return /MERCURY|SPACE ARCHITECT|STATION COMMANDER/i.test(`${doc?.badge} ${doc?.imageCaption} ${doc?.imageSubcaption}`);
}

function isLegacyAstroContact(doc) {
  return /NEPTUNE|celestial|interplanetary|cosmos\.dev/i.test(`${doc?.badge} ${doc?.description} ${doc?.email}`);
}

async function migrateLegacyAstroContent() {
  const home = await Home.findOne();
  if (home && isLegacyAstroHome(home)) {
    await Home.updateOne({ _id: home._id }, { $set: SEED_HOME });
    console.log('✓ Updated home → Rohit Chand portfolio');
  }

  const about = await About.findOne();
  if (about && isLegacyAstroAbout(about)) {
    await About.updateOne({ _id: about._id }, { $set: { ...SEED_ABOUT, image: about.image || SEED_ABOUT.image } });
    console.log('✓ Updated about → professional profile');
  }

  const contact = await ContactSettings.findOne();
  if (contact && isLegacyAstroContact(contact)) {
    await ContactSettings.updateOne({ _id: contact._id }, { $set: SEED_CONTACT });
    console.log('✓ Updated contact → professional copy');
  }

  const astroProjects = await Project.countDocuments({ title: /NEBULA|ORBIT|QUANTUM|EVENT.*HORIZON/i });
  if (astroProjects > 0) {
    await Project.deleteMany({ title: /NEBULA|ORBIT|QUANTUM|EVENT.*HORIZON/i });
    await Project.insertMany(SEED_PROJECTS);
    console.log('✓ Replaced legacy space-themed projects');
  }

  const astroJobs = await Experience.countDocuments({ company: /STELLAR|NEBULA|ORBITAL/i });
  if (astroJobs > 0) {
    await Experience.deleteMany({ company: /STELLAR|NEBULA|ORBITAL/i });
    await Experience.insertMany(SEED_EXPERIENCE);
    console.log('✓ Replaced legacy space-themed experience entries');
  }
}

async function seedData() {
  if (mongoose.connection.readyState !== 1) return;

  try {
    const homeCount = await Home.countDocuments();
    if (homeCount === 0) {
      await Home.create(SEED_HOME);
    }

    if ((await About.countDocuments()) === 0) {
      await About.create(SEED_ABOUT);
    }

    if ((await Skill.countDocuments()) === 0) {
      await Skill.insertMany(SEED_SKILLS);
    }

    if ((await Project.countDocuments()) === 0) {
      await Project.insertMany(SEED_PROJECTS);
    }

    if ((await Experience.countDocuments()) === 0) {
      await Experience.insertMany(SEED_EXPERIENCE);
    }

    if ((await ContactSettings.countDocuments()) === 0) {
      await ContactSettings.create(SEED_CONTACT);
    }

    if ((await Admin.countDocuments()) === 0) {
      const defaultUsername = process.env.ADMIN_EMAIL || process.env.ADMIN_USERNAME || 'admin';
      const defaultPassword = process.env.ADMIN_PASSWORD || 'Rohit@2025';
      const hashedPassword = await bcrypt.hash(defaultPassword, 10);
      await Admin.create({ username: defaultUsername, password: hashedPassword });
      console.log(`✓ Default admin created (username: ${defaultUsername})`);
    }

    await migrateLegacyAstroContent();

    const aboutDoc = await About.findOne();
    if (aboutDoc?.image === '/uploads/images/coding.jpg') {
      aboutDoc.image = 'https://images.unsplash.com/photo-1544717305-2782549b5136?w=800&h=800&fit=crop';
      await aboutDoc.save();
      console.log('✓ Updated about image to Unsplash URL for production');
    } else if (aboutDoc?.image && (/\s/.test(aboutDoc.image) || aboutDoc.image.startsWith('images/'))) {
      aboutDoc.image = normalizeImageField(aboutDoc.image);
      await aboutDoc.save();
      console.log('✓ Fixed about image path:', aboutDoc.image);
    }

    console.log('✓ Database seeded (if collections were empty)');
  } catch (err) {
    console.warn('ℹ Seeding skipped:', err.message);
  }
}

export default app;

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  app.listen(PORT, () => console.log(`✓ Server running on http://localhost:${PORT}`));
}
