const jwt = require('jsonwebtoken');
const User = require('../models/user.model');

// Protect Routes Middleware
exports.protect = async (req, res, next) => {
    try {
        // 1. Get token from header
        let token;
        if (req.headers.authorization && req.headers.authorization.startsWith('Bearer')) {
            token = req.headers.authorization.split(' ')[1];
        }

        if (!token) {
            return res.status(401).json({ status: 'unauthorized', message: 'You are not logged in! Please log in to get access.' });
        }

        // 2. Verification of token
        const decoded = jwt.verify(token, process.env.JWT_SECRET);

        // 3. Check if user still exists
        const currentUser = await User.findById(decoded.id);
        if (!currentUser) {
            return res.status(401).json({ status: 'unauthorized', message: 'The user belonging to this token no longer exists.' });
        }

        // 4. Grant Access to protected route
        req.user = currentUser;
        next();
    } catch (error) {
        res.status(401).json({ status: 'unauthorized', message: 'Invalid token. Please log in again.' });
    }
};
