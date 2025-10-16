const mongoose = require('mongoose');
const { Schema } = mongoose;

// Sub-schema for image storage (Common field for reusability in Driver/Vehicle models)
// Hum isko alag se define kar rahe hain taaki agar koi aur model bhi attachments use kare to yahi use ho
const ImageSchema = new Schema({
    url: {
        type: String,
        required: true,
    },
    uploadDate: {
        type: Date,
        default: Date.now,
    },
}, { _id: false });


const VehicleSchema = new Schema(
    {
        // 1. Relationship
        company: {
            type: Schema.Types.ObjectId,
            ref: 'Company', // Yeh gaadi kis Company ki hai
            required: true,
            index: true, // Company-wise filtering ke liye
        },
        
        // 2. Basic Info (Screen: Add Vehicle)
        vehicleType: {
            type: String, // e.g., SUV, Sedan, Van, Limousine (Bottom Sheet: Select Vehicle Type)
            required: [true, 'Vehicle Type is required'],
        },
        vehicleMake: {
            type: String, // e.g., Toyota, BMW, Audi (Bottom Sheet: Select Vehicle Brand)
            required: [true, 'Vehicle Make is required'],
        },
        carModel: {
            type: String, // e.g., RAV4, 5 Series, A4 (Bottom Sheet: Select Vehicle Brand)
            required: [true, 'Car Model is required'],
        },
        modelYear: {
            type: Number, // e.g., 2004, 2022 (Bottom Sheet: Select Model Year)
            required: [true, 'Model Year is required'],
        },
        
        // 3. Identification & Specs
        plateNumber: {
            type: String, // e.g., LEX 1234
            required: [true, 'Plate Number is required'],
            unique: true, // Zaroori hai ki har gadi ka plate number unique ho
        },
        carColor: {
            type: String, // e.g., Black, Blue, Grey (Bottom Sheet: Select Car Color)
            required: [true, 'Car Color is required'],
        },
        seatCapacity: {
            type: Number, // e.g., 4, 6, 10 (Bottom Sheet: Vehicle Seat Capacity)
            required: [true, 'Seat Capacity is required'],
            min: 1,
        },

        // 4. Imagery
        carFrontImage: {
            type: ImageSchema, // Main image
            required: false, // Image is optional during creation but usually needed
        },
        // Agar zaroorat pade to aur images ke liye array bana sakte hain
        additionalImages: [ImageSchema],
        
        // 5. Driver Assignment (Current assignment tracking)
        currentDriver: {
            type: Schema.Types.ObjectId,
            ref: 'DriverProfile', // Current driver ka reference
            default: null, // Ya toh koi driver assign nahi hai
        },
    },
    {
        timestamps: true, // createdAt, updatedAt
    }
);

const Vehicle = mongoose.model('Vehicle', VehicleSchema);

module.exports = { Vehicle, ImageSchema };