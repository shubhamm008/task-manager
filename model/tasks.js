const mongoose = require("mongoose");
let TaskSchema = new mongoose.Schema({
    id: {
        type: Number,
        required: true,
        unique: true
    },
    Name: {
        type: String,
        required: true,
    },
    Description: {
        type: String,
        required: true
    },
    Deadline: {
        type: String,
        default: null
    }
});
module.exports = mongoose.model("Task", TaskSchema);
