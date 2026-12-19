const mongoose = require('mongoose');
const { Schema } = mongoose;

const userSchema = new Schema({
    firstName: {
        type: String,
        required: true,
        trim: true
    },
    lastName: {
        type: String,
        required: true,
        trim: true
    },
    email: {
        type: String,
        required: true,
        trim: true
    },
    password: {
        type: String,
        required: true
    },
    // confirmPassword: {
    //     type: String,
    //     required: true,
    // },
    // billingAddress: {
    //     firstName: {
    //         type: String,
    //         required: true,
    //         trim: true
    //     },
    //     lastName: {
    //         type: String,
    //         required: true,
    //         trim: true
    //     },
    //     email: {
    //         type: String,
    //         required: true,
    //         trim: true
    //     },
    //     phone: {
    //         type: String,
    //         required: true,
    //         trim: true
    //     },
    //     company: {
    //         type: String,
    //         required: true,
    //         trim: true
    //     },
    //     country: {
    //         type: String,
    //         required: true,
    //         trim: true
    //     },
    //     state: {
    //         type: String,
    //         required: true,
    //         trim: true
    //     },
    //     zipCode: {
    //         type: String,
    //         required: true,
    //         trim: true
    //     }
    // },
    role: {
        type: String,
        enum: ['user', 'admin','editor'],
        default: 'user'
    },
    isVerified: {
        type: Boolean,
        default: false
},
status: {
    type: String,
    enum: ['approved', 'restricted', 'blocked'],
    default: 'approved'
}
});


module.exports = mongoose.model('User', userSchema);