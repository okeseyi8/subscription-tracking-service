import mongoose from mongoose;

const subsscriptionSchema = new mongoose.Schema({
    name: {
        type:String,
        required: true,
        trim: true,
        minlength: 2, 
        maxlength: 50,
    },
    description: {
        type:String,
        required: true,
        trim: true,
        minlength: 10,
        maxlength: 200,
    },
    price: {
        type: Number, 
        required: true,
        min: [0, "Price must be greater than 0"],
    },
    currency:{
        type: String,
        required: true,
        enum: ["USD", "EUR", "GBP", "INR"],
        default: "USD",
    },
    paymentMethod: {
        type: String,
        required: true,
        trim: true,
    },
    status: {
        type: String,
        enum: ["active", "inactive", "pending"],
        default: "active",
    },
    startDate: {
        type: Date,
        required: true,
        validate: {
            validator: (value) => value <= new Date(),
            message: "Start date must be in the past",
        }
    },
    renewalDate: {
        type: Date,
        required: true,
        validate: {
            validator: function (val){
                return val > this.startDate;
            },
            message: "Renewal date must be after start date",
        }
    },
    user: {
        type: mongoose.Schema.Types.ObjectId,
        ref: "User",
        required: true,
        index: true,
    },
    frequency: {
        type:String,
        enum: ["daily", "weekly", "monthly", "yearly"],
        default: "monthly",
    }


})
subsscriptionSchema.pre("save", function(){
    if(!this.renewalDate){
    const renewalPeriods = {
        daily: 1, 
        weekly: 7,
        monthly: 30, 
        yearly: 365,
    }
    this.renewalDate = new Date(this.startDate);
    this.renewalDate.setDate(this.renewalDate.getDate() + renewalPeriods[this.frequency])
    }
    if (this.renewalDate < new Date()){
        this.status = "expired"
    }
    next()
})

const Subscription = mongoose.model("Subscription", subsscriptionSchema);

export default Subscription;