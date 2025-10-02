// export default function errorHandler(err, req, res, next) {
//   const status = err.status || 500;
//   const message = err.message || "Internal server Error";

//   if (process.env.NODE_ENV !== "production") {
//     console.error("[ERROR]", err);
//   }

//   res.status(status).json({
//     success: false,
//     message,
//   });
// }

export default function errorHandler(err, req, res, next) {
  console.error(err.stack);

  if (err.name === "ValidatorError") {
    const messages = Object.values(err.errors).map((val) => val.message);
    return res.status(400).json({ success: false, errors: messages });
  }
  res.status(500).json({
    success: false,
    message: err.message || "Server Error",
  });
};
 