const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema(
    {
        
        fullName: { // Add Full Name for Company/Driver Profile
            type: String,
            required: [true, 'Full name is required'],
            trim: true,
        },
         company: { // Link the Driver/User to the Company that created them
            type: Schema.Types.ObjectId,
            ref: 'Company', 
            default: null, // Har driver kisi na kisi company se link hoga
        },
        // Sign Up Fields
        email: {
            type: String,
            required: [true, 'Email is required'],
            unique: true,
            trim: true,
            lowercase: true,
        },
        phoneNumber: {
            type: String,
            required: [true, 'Phone number is required'],
            unique: true,
            trim: true,
        },
        password: {
            type: String,
            required: [true, 'Password is required'],
            select: false, // Security: Password ko query results mein by default hide karein
        },
        isTermsAgreed: {
            type: Boolean,
            required: true,
            default: false,
        },
        
        // OTP Verification Fields
        isVerified: {
            type: Boolean,
            default: false, // Jab tak OTP verify na ho, yeh 'false' rahega
        },
        otp: {
            type: String,
            default: null, // Temporary store for the verification code
        },
        otpExpiry: {
            type: Date,
            default: null, // Time limit for the OTP
        },

        // Application Specific - Assuming a 'Company' type account
        role: {
            type: String,
            enum: ['company', 'driver', 'admin'], // Example roles
            default: 'company', // Based on "Create your LAW Company Account"
        },
    },
    {
        timestamps: true, // Automatically adds createdAt and updatedAt fields
    }
);

// // Optional: Indexing for faster lookups
// UserSchema.index({ email: 1 });
// UserSchema.index({ phoneNumber: 1 });

const User = mongoose.model('User', UserSchema);

module.exports = User;