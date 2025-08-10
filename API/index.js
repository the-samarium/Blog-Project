import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import mongoose from 'mongoose';
import jwt from 'jsonwebtoken';
import User from './Models/User.js';
import bcrypt from 'bcryptjs';
import cookieParser from 'cookie-parser';


dotenv.config();

mongoose.connect('mongodb://127.0.0.1:27017/Blog2?directConnection=true&serverSelectionTimeoutMS=2000&appName=mongosh+2.5.5')
.then(()=>console.log("Connected to MongoDB"))
.catch((error)=>console.log("MongoDB connection error:", error))
const app = express();

// Middleware
app.use(cors({
  origin: 'http://localhost:5173', // Your React app URL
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
            process.env.JWT_SECRET || 'your-secret-key',
            { expiresIn: '1h' }
        );

        // Send cookie
        res.cookie('token', token, {
            httpOnly: true,     // Prevents JS access
            secure: false,      // Allow HTTP for localhost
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

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
