import Invoice from "../models/invoice.model.js";
  
  // Get all invoices
  export const getInvoices = async (req, res, next) => {
    try {
      const invoices = await Invoice.find();
      res.json(invoices);
    } catch (err) {
      next(err);
    }
  };
  
  // Get invoice by ID
  export const getInvoiceById = async (req, res, next) => {
    try {
      const invoice = await Invoice.findById(req.params.id);
      if (!invoice) return res.status(404).json({error: "Invoice not found" });
      res.json(invoice);
    } catch (err) {
      next(err);
    }
  };
  
  // Create new invoice
  export const createInvoice = async (req, res, next) => {
    try {
      const { client, amount, status, dueDate } = req.body;
      const newInvoice = new Invoice({ client, amount, status });
      const savedInvoice = await newInvoice.save();
      res.status(201).json(savedInvoice);
    } catch (err) {
      next(err);
    }
  };
  
  // Update invoice
  export const updateInvoice = async (req, res) => {
    try {
      const invoice = await Invoice.findByIdAndUpdate(
        req.params.id,
        req.body,
        { new: true, runValidators: true }
      );
      if (!invoice) return res.status(404).json({error: "Invoice not found"});
      res.json(invoice);
    } catch (err) {
      next(err);
    }
  };
  
  // Delete invoice
  export const deleteInvoice = async (req, res, next) => {
    try {
      const invoice = await Invoice.findByIdAndDelete(req.params.id);
      if (!invoice) {
        return res.status(404).json({ error: "Invoice not found "});
      }
      res.json({ message: "Invoice deleted" }); 
    } catch (err) {
      next (err);
    }
  };
  