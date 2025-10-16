const mongoose = require('mongoose');
const { Schema } = mongoose;

// ImageSchema jo humne Vehicle model mein banaya tha, use yahan import aur reuse karenge.
// (Assuming you defined and exported ImageSchema from Vehicle.js)
// const { ImageSchema } = require('./Vehicle'); 

const DriverProfileSchema = new Schema(
    {
        // 1. Core Relationship (1-to-1 Linkage)
        user: {
            type: Schema.Types.ObjectId,
            ref: 'User', // Driver ka main User account
            required: true,
            unique: true, // Zaroori hai ki har User ka sirf ek profile ho
        },
        
        // 2. Profile Details (Screen: Chauffeur Details, Add Chauffeur)
        profileImage: {
            // Hum ismein wohi ImageSchema use kar sakte hain
            // Ya agar simple rakhna hai to sirf URL string rakhein
            type: String, // Assuming URL string only for simplicity
            default: null,
        },
        
        // 3. Status (Screen: Active Drivers, Blocked Drivers, Delete Chauffeur)
        status: {
            type: String,
            enum: ['Active', 'Blocked', 'Pending', 'Deleted'], // 'Deleted' for soft delete
            default: 'Pending', // Jab tak Company submit na kare
        },
        
        // 4. Driver Specific Fields (Chauffeur Details Screen)
        driverRank: {
            type: String,
            default: 'Beginner', // Jaise: Beginner, Advanced, Expert (Aapki logic ke liye)
        },
        // Pay with field (Cash App, Venmo)
        paymentMethods: [
            {
                method: {
                    type: String,
                    enum: ['Cash App', 'Venmo', 'PayPal', 'Bank Transfer'],
                    required: true,
                },
                details: { // Payment ID, Handle, ya Account Number
                    type: String,
                    required: true,
                },
            }
        ],
        
        // 5. Fleet/Vehicle Linkage (Driver ki owned vehicles)
        vehicles: [
            {
                type: Schema.Types.ObjectId,
                ref: 'Vehicle', // Driver se linked vehicles ka array
            }
        ],

        // Future Fields (Documents, License, Insurance, etc. - Agar aage screens aayen)
        // documents: { type: Object, default: {} },
    },
    {
        timestamps: true,
    }
);

const DriverProfile = mongoose.model('DriverProfile', DriverProfileSchema);

module.exports = DriverProfile;