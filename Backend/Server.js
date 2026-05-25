const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// MongoDB Connect
mongoose.connect(process.env.MONGO_URL)
.then(() => console.log("MongoDB Connected"))
.catch((err) => console.log("MongoDB Error:", err));

// Schema
const ContactSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },

  email: {
    type: String,
    required: true,
  },

  message: {
    type: String,
    required: true,
  },
});

const Contact = mongoose.model("Contact", ContactSchema);

// API
app.post("/contact", async (req, res) => {

  try {

    console.log("BODY:", req.body);

    const { name, email, message } = req.body;

    const newContact = new Contact({
      name,
      email,
      message,
    });

    await newContact.save();

    console.log("DATA SAVED");

    res.json({
      success: true,
      message: "Message Sent Successfully"
    });

  } catch (error) {

    console.log("ERROR:", error);

    res.status(500).json({
      success: false,
      message: "Server Error"
    });

  }
const express = require("express");
const cors = require("cors");
const multer = require("multer");
const mongoose = require("mongoose");
const path = require("path");
const fs = require("fs");

const app = express();

app.use(cors());
app.use(express.json());


// ===== Create Upload Folder =====

const uploadPath = path.join(__dirname, "uploads");

if (!fs.existsSync(uploadPath)) {
    fs.mkdirSync(uploadPath);
}


// ===== MongoDB Connection =====

mongoose.connect("mongodb://127.0.0.1:27017/uploadDB")
.then(() => {
    console.log("MongoDB Connected");
})
.catch((err) => {
    console.log("Mongo Error:", err);
});


// ===== Schema =====

const appSchema = new mongoose.Schema({
    name: String,
    email: String,
    image: String
});

const collection = mongoose.model("user", appSchema);


// ===== Multer Storage =====

const storage = multer.diskStorage({

    destination: function (req, file, cb) {
        cb(null, uploadPath);
    },

    filename: function (req, file, cb) {
        cb(null, Date.now() + "-" + file.originalname);
    }
});

const upload = multer({ storage });


// ===== Static Folder =====

app.use("/uploads", express.static(uploadPath));


// ===== Route =====

app.post("/upload", upload.single("image"), async (req, res) => {

    try {

        console.log("BODY:", req.body);
        console.log("FILE:", req.file);

        if (!req.file) {
            return res.status(400).json({
                message: "No file uploaded"
            });
        }

        const newData = new collection({
            name: req.body.name,
            email: req.body.email,
            image: req.file.filename
        });

        await newData.save();

        res.status(200).json({
            message: "File Uploaded Successfully",
            image: req.file.filename
        });

    } catch (err) {

        console.log("SERVER ERROR:", err);

        res.status(500).json({
            message: "Server Error",
            error: err.message
        });
    }
});


// ===== Server =====

app.listen(5000, () => {
    console.log("Server Running on Port 5000");
});
});

// Server
app.listen(5000, () => {
  console.log("Server Running On Port 5000");
});