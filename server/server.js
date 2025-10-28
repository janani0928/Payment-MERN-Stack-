require('dotenv').config();
const express = require('express');
const cors = require('cors');
const RunServer = require('srver/database/connection');
const productRoutes = require("./routes/productRoutes");
const paymentRoutes = require("./routes/paymentroutes");


const app = express();
const PORT = process.env.PORT

app.use(cors());
app.use(express.json());

// Static folder for image access
app.use("/uploads", express.static("uploads"));

// Routes
app.use("/api/products", productRoutes);
app.use("/api/payment", paymentRoutes);

RunServer()

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
