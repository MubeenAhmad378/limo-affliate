const mongoose = require('mongoose');
const { Schema } = mongoose;


// Sub-Schema for Driver's Finalization Details (New for tracking screen)
const TrackingSchema = new Schema(
    {
        garOutTime: { type: Date, default: null }, // Gar-Out
        etaTime: { type: Date, default: null },   // ETA
        inCarTime: { type: Date, default: null }, // In-Car (Boarded)
        dropOffTime: { type: Date, default: null },// Drop-Off
        garInTime: { type: Date, default: null },  // Gar-In
        
        // Attachments
        attachments: [
            {
                fileName: String,
                fileUrl: String, 
            }
        ],
        // Additional Notes from the Driver
        driverNotes: { 
            type: String, 
            default: '' 
        },
    },
    { _id: false }
);


// Helper Schema for Location details (reusability ke liye)
const LocationSchema = new Schema(
    {
        address: { 
            type: String, 
            required: true 
        },
        coordinates: {
            // MongoDB Geospatial indexing ke liye
            type: {
                type: String, 
                enum: ['Point'], 
                default: 'Point'
            },
            coordinates: { 
                type: [Number], // [longitude, latitude]
                required: true 
            }
        },
    }, 
    { _id: false } // Ismein separate _id ki zaroorat nahi
);

const JobSchema = new Schema(
    {
        // 1. Relationship & Job Type
        company: {
            type: Schema.Types.ObjectId,
            ref: 'Company', // Yeh job kis Company ne post ki
            required: true,
        },
        jobType: {
            type: String,
            enum: ['Market', 'My Company'], 
            default: 'Market', 
            required: true,
        },
        

        // 2. Basic Job Details 
        isHourly: {
            type: Boolean,
            required: true, // Hourly Job toggle
            default: false,
        },
        isAirportTransport: {
            type: Boolean,
            required: true, // Airport Transport toggle
            default: false,
        },
          noOfHours: {
            type: Number, 
            default: null, // Fixed job ke liye null rahega
        },

        // Location Details
        pickupLocation: {
            type: LocationSchema,
            required: true,
        },
        dropoffLocation: {
            type: LocationSchema,
            required: false,
            // REQUIRED: FALSE (Removed 'required: true' to allow Hourly Jobs without a final drop-off)
             default:null,
        },
        additionalStops: [
            {
                type: LocationSchema, // Array of additional stops
            }
        ],

        // Airport Specific Fields (Conditional)
        airline: {
            type: String,
            default: null,
        },
        flightNumber: {
            type: String,
            default: null,
        },

        // 3. Vehicle and Passenger Info 
         assignedVehicle: {
         type: Schema.Types.ObjectId,
         ref: 'Vehicle', // Job ke liye assign ki gai specific gadi ka reference
         default: null, 
         }, 
        passengers: {
            type: Number,
            required: [true, 'Number of passengers is required'],
        },
        luggage: {
            type: Number,
            required: [true, 'Number of luggage items is required'],
        },
        passengerName: {
            type: String,
            required: [true, 'Passenger Name is required'],
        },
        passengerPhoneNumber: {
            type: String,
            required: [true, 'Passenger Phone Number is required'],
        },

        // 4. Price & Schedule 
        tripPrice: {
            type: Number,
            required: [true, 'Trip Price is required'],
        },
      
        pickupDateTime: {
         type: Date,
         required: [true, 'Pickup Date and Time is required'],
         },

        // 5. Additional Notes & Confirmation 
        additionalMessage: {
            type: String,
            default: '',
        },

        // Job Status & Payment Tracking
         jobStatus: {
            type: String,
            // Reflects the tabs on 'Posted Jobs' screen
            enum: ['Pending', 'In Progress', 'Upcoming', 'Completed', 'Canceled'], 
            default: 'Pending', 
        },
        paymentStatus: {
            type: String,
            enum: ['Pending', 'Processing', 'Successful', 'Failed'],
            default: 'Pending',
        },
        
        // Driver Assignment (Jab assign hoga)
        assignedDriver: {
            type: Schema.Types.ObjectId,
            ref: 'User', // Ya phir ek 'Driver' model se reference
            default: null,
        },
        // NEW FIELD: Driver's real-time job progress (for Live Tracking screen)
        driverStatus: {
            type: String,
            // Reflects the steps on 'Live Tracking' screen
            enum: ['Towards Pickup', 'Arrived', 'Drop-Off', 'Completed'],
            default: 'Towards Pickup',
        },

        // Recommended:
           trackingDetails: {
           type: TrackingSchema,
           default: {}, // Mongoose khud isko naye object mein convert kar dega
           }, 
    },
    {
        timestamps: true,
    }
);

// Optional: Geospatial index for faster location-based queries
JobSchema.index({ 'pickupLocation.coordinates': '2dsphere' });

const Job = mongoose.model('Job', JobSchema);

module.exports = Job;