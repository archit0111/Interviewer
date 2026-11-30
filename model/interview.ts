import mongoose from "mongoose";

const skillScoresSchema = new mongoose.Schema({
    skill:{
        type:String,
        required:true,
        trim:true
    },
    score:{
        type:Number,
        required:true
    }
})

const InterviewSchema = new mongoose.Schema({
    userId:{
        type:mongoose.Schema.Types.ObjectId,
        ref:"user",
        required:[true,"User Id is required to store the Interview"],
        index:true
    },
    skillScores:{
        type: [skillScoresSchema],
        default:[]
    },
    englishScore:{
        type:Number,
        required:true
    },
    englishLevel:{
        type:String,
        required:true,
        trim:true
    },
    confidencePercentage:{
        type:Number,
        required:true
    },
    tone:{
        type:String,
        required:true,
        trim:true
    },
    overallScore:{
        type:Number,
        required:true
    },
    performanceLevel:{
        type:String,
        required:true,
        trim:true
    },
    strengths:{
        type:[String],
        default:[]
    },
    improvements:{
        type:[String],
        default:[]
    },
    feedback:{
        type:String,
        required:true,
        trim:true
    },
    nextStep:{
        type:String,
        required:true,
        trim:true
    }
},{timestamps:true});

const Interview = mongoose.models.interview || mongoose.model("interview", InterviewSchema);

export default Interview;