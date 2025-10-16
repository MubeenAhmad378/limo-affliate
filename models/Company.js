const mongoose = require('mongoose');
const { Schema } = mongoose;

const CompanySchema = new Schema(
  {
    // Relationship to the User who created this company account
    user: {
      type: Schema.Types.ObjectId,
      ref: 'User', // Refers to the User model we created earlier
      required: true,
      unique: true, // Har User ka sirf ek Company profile ho sakta hai
    },

    // Company Details Fields
    companyName: {
      type: String,
      required: [true, 'Company Name is required'],
      trim: true,
    },
    companyEmail: {
      type: String,
      required: [true, 'Company Email is required'],
      trim: true,
      lowercase: true,
    },
    companyNumber: {
      type: String,
      required: [true, 'Company Number is required'],
      trim: true,
    },
    companyID: {
      type: String,
      required: [true, 'Company ID is required'],
      unique: true, // Assuming Company ID is unique
      trim: true,
    },
    state: {
      type: String,
      required: [true, 'State is required'],
      trim: true,
    },
    companyLogo: {
      type: String, // Store URL or Cloud storage path (e.g., S3 URL)
      default: null,
    },

    // Profile Status
    isProfileComplete: {
      type: Boolean,
      default: false,
    },

    // NEW FIELD: Tracking essential Permission Status (Location)
    isLocationPermissionGranted: {
      type: Boolean,
      default: false, // Tracking agar company ne location ki ijaazat di hai
    },
    companyEmail: {
      type: String,
      trim: true,
      // Company ka Official Email (Admin ke personal email se alag ho sakta hai)
    },
    companyNumber: {
      type: String,
      trim: true,
      // Company ka Official Phone/Landline Number
    },
    address: {
      type: String,
      required: true,
      // Company ka pura physical address (jo settings mein dikh raha hai)
    },
    websiteURL: {
      type: String,
      default: null,
    },
    companyLogoImage: {
      type: String,
      default: null,
      // Logo image ka URL
    },

    // --- NEW FIELDS FOR PAYMENT/BANK VERIFICATION ---
    stripeAccountId: {
      type: String,
      default: null,
      // Payment Gateway (e.g., Stripe) se mila hua Account ID
    },
    bankVerificationStatus: {
      type: String,
      enum: ['Pending', 'Verified', 'Failed'],
      default: 'Pending',
      // Bank verify link par click karne ke baad ki status
    },
  },
  {
    timestamps: true, // Adds createdAt and updatedAt
  }
);

// // Optional: Indexing for faster lookups
// CompanySchema.index({ companyID: 1 });
// CompanySchema.index({ companyEmail: 1 });

const Company = mongoose.model('Company', CompanySchema);

module.exports = Company;