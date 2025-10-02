import mongoose from "mongoose";

const invoiceSchema = new mongoose.Schema(
    {
        client: {type: String, required: [true, "Client name is required"] },
        amount: {
            type: Number,
            required: [true, "Amount is required"] ,
            min: [1, "Amount must be greater than 0"]},
        status: {
            type: String,
            enum: ["unpaid", "paid", "overdue"],
            default: "unpaid",
        },
        dueDate: {type: Date },
    },
    { timestamps: true }
);

const Invoice = mongoose.model("Invoice", invoiceSchema);
export default Invoice;