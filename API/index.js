import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import User from './Models/User.js';
import Blog from './Models/Blog.js';
import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';

const jwtSecret = 'your-super-secret-key-that-is-long-and-random';

mongoose.connect('mongodb://127.0.0.1:27017/Blog2?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.5.5')
.then(()=>console.log("Connected to MongoDB"))
.catch((error)=>console.log("MongoDB connection error:", error))
const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', //  React app URL
  credentials: true // Allow cookies
}));
app.use(express.json());
app.use(morgan('dev'));
app.use(cookieParser());

// Routes
app.get('/', (req, res) => {
  res.send('API is running...');
});

app.get('/test-db', async (req, res) => {
  try {
    const users = await User.find({});
    res.json({ message: 'Database working', userCount: users.length });
  } catch (error) {
    res.status(500).json({ error: 'Database error', details: error.message });
  }
});

app.get('/check-cookie', (req, res) => {
  const token = req.cookies.token;
  if (token) {
    res.json({ message: 'Cookie found', hasToken: true });
  } else {
    res.json({ message: 'No cookie found', hasToken: false });
  }
});
app.post('/signup',async (req,res)=>{
    try {
        console.log('Signup request received:', req.body);
        const { name, email, password } = req.body;
        
        // Hash password
        const hashedPassword = await bcrypt.hash(password, 10);
        
        // Create new user
        const newUser = await User.create({
            name, email, password: hashedPassword
        });
        
        console.log('User created successfully:', newUser);
        res.json("Ok");
        
    } catch (error) {
        console.error('Error creating user:', error);
        res.status(500).json({ error: 'Failed to create user' });
    }
})

app.post('/login', async (req, res) => {
    try {
        const { email, password } = req.body;

        // Find user
        const user = await User.findOne({ email });
        if (!user) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Check password
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            return res.status(401).json({ error: 'Invalid email or password' });
        }

        // Generate JWT
        const token = jwt.sign(
            { name: user.name, id: user._id },
            jwtSecret,
            { expiresIn: '1h' }
        );

        // Send cookie
        res.cookie('token', token, {
            httpOnly: true,
            secure: false,      
            sameSite: 'lax',    // Allow cross-site for development
            maxAge: 60 * 60 * 1000, // 1 hour
            path: '/'           // Available on all paths
        });
        
        console.log('JWT Token generated:', token);
        console.log('Cookie set successfully');

        // Send success response
        res.json({
            message: 'Login successful',
            userId: user._id,
            name: user.name,
            email: user.email
        });

    } catch (error) {
        console.error('Login error:', error);
        res.status(500).json({ error: 'Login failed' });
    }
});

app.get('/profile', (req, res) => {
    const { token } = req.cookies;
    if (token) {
        jwt.verify(token, jwtSecret, {}, (err, userData) => {
            if (err) {
                // Token is invalid or expired
                return res.status(401).json({ error: 'Invalid token' });
            }
            // Token is valid, send back user data from the token
            res.json(userData);
        });
    } else {
        // No token, user is not logged in
        res.status(401).json({ error: 'Not authenticated' });
    }
});

app.post('/logout', (req, res) => {
    res.cookie('token', '', {
        httpOnly: true,
        expires: new Date(0), // Set expiry to a past date to effectively delete it
        path: '/'
    }).json('ok');
});

// Blog endpoints
app.post('/blogs', async (req, res) => {
    try {
        const { token } = req.cookies;
        if (!token) {
            return res.status(401).json({ error: 'Not authenticated' });
        }

        // Verify token and get user data
        const userData = jwt.verify(token, jwtSecret);
        
        const { title, content, category, status = 'published' } = req.body;

        // Validate required fields
        if (!title || !content || !category) {
            return res.status(400).json({ error: 'Title, content, and category are required' });
        }

        // Create new blog post
        const newBlog = await Blog.create({
            title,
            content,
            category,
            author: userData.id,
            authorName: userData.name,
            status,
            // For now, we'll use a random image from the existing ones
            image: `/Image${Math.floor(Math.random() * 5) + 1}.jpg`
        });

        console.log('Blog post created successfully:', newBlog);
        res.status(201).json({
            message: 'Blog post created successfully',
            blog: newBlog
        });

    } catch (error) {
        console.error('Error creating blog post:', error);
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ error: 'Invalid token' });
        }
        res.status(500).json({ error: 'Failed to create blog post' });
    }
});

app.get('/blogs', async (req, res) => {
    try {
        const { status } = req.query;
        let query = {};
        
        // If status is specified, filter by it, otherwise show only published posts
        if (status) {
            query.status = status;
        } else {
            query.status = 'published';
        }

        const blogs = await Blog.find(query)
            .populate('author', 'name email')
            .sort({ createdAt: -1 }); // Sort by newest first

        res.json(blogs);

    } catch (error) {
        console.error('Error fetching blogs:', error);
        res.status(500).json({ error: 'Failed to fetch blogs' });
    }
});

app.get('/blogs/:id', async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id)
            .populate('author', 'name email');
        
        if (!blog) {
            return res.status(404).json({ error: 'Blog post not found' });
        }

        res.json(blog);

    } catch (error) {
        console.error('Error fetching blog:', error);
        res.status(500).json({ error: 'Failed to fetch blog post' });
    }
});

// Get user's own blogs (requires authentication)
app.get('/my-blogs', async (req, res) => {
    try {
        const { token } = req.cookies;
        if (!token) {
            return res.status(401).json({ error: 'Not authenticated' });
        }

        const userData = jwt.verify(token, jwtSecret);
        
        const blogs = await Blog.find({ author: userData.id })
            .sort({ createdAt: -1 });

        res.json(blogs);

    } catch (error) {
        console.error('Error fetching user blogs:', error);
        if (error.name === 'JsonWebTokenError') {
            return res.status(401).json({ error: 'Invalid token' });
        }
        res.status(500).json({ error: 'Failed to fetch your blogs' });
    }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
