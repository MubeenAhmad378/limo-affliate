const mongoose = require('mongoose');

const TransactionSchema = new Schema(
    {
        company: {
            type: Schema.Types.ObjectId,
            ref: 'Company',
            required: true,
        },
        job: {
            type: Schema.Types.ObjectId,
            ref: 'Job',
            default: null, // Optional: Agar yeh transaction kisi job se linked nahi hai
        },
        transactionType: {
            type: String,
            enum: ['JobPayment', 'ManualCharge', 'DriverPayout', 'Refund'],
            required: true,
        },
        passengerName: { type: String, required: true },
        passengerEmail: { type: String, trim: true },
        amount: { type: Number, required: true },
        paymentDescription: { type: String },
        cardDetails: { // Only store last 4 digits and expiry for security
            lastFour: { type: String },
            expiryDate: { type: String },
        },
        status: {
            type: String,
            enum: ['Pending', 'Successful', 'Failed', 'Refunded'],
            default: 'Pending',
        },
    },
    { timestamps: true }
);


 const Transaction = mongoose.model('Transaction', TransactionSchema);
 
module.exports = Transaction;