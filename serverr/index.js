const express = require("express");
const cors = require("cors");
const path = require("path");
const bodyparser = require("body-parser");
const multer = require("multer");
const fs = require('fs')

const app = express();
const port = 5000;

app.use(cors());
app.use(express.json())
app.use(bodyparser.urlencoded({ extended: true }));

// Use express.static to make images accessible via URL
const uploadDir = path.join(__dirname, "images");
app.use("/images", express.static(uploadDir));


// Configure Multer Storage
const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        // Create folder if it doesn't exist
        if (!fs.existsSync(uploadDir)) {
            fs.mkdirSync(uploadDir, { recursive: true });
        }
        cb(null, "images");
    },
    filename: (req, file, cb) => {
        // Create a unique filename
        cb(null, Date.now() + path.extname(file.originalname));
    }
});

const upload = multer({ storage });

// Route 1: Upload a single image
app.post("/upload", upload.single("image"), (req, res) => {
    if (!req.file) return res.status(400).send("No file uploaded.");
    res.send({ message: "File uploaded successfully", file: req.file.filename });
});

// Route 2: Get list of all image URLs
app.get("/get-pics", (req, res) => {
    fs.readdir(uploadDir, (err, files) => {
        if (err) return res.status(500).send("Unable to scan directory");

        // Return full URLs for React to use in <img> tags
        const fileUrls = files.map(file => `http://localhost:5000/images/${file}`);
        res.json(fileUrls);
    });
});


const users = [
    {
        userName: "Govind",
        passward: "IlovemyWIFE",
    },
];


app.get("/gotoGet", (req, res) => {
    res.send(`I am from Back end`);
})


app.post("/register", (req, res) => {
    const { userName, passward } = req.body;
    const fileredUsers = users.filter(u => u.userName === userName);
    if (fileredUsers.length > 0) {
        res.send(`you are alredy registered`)
    } else {
        users.push({ userName, passward });
        res.send(`register sucessfully! hello ${userName}`);
    }
})

app.post("/userlist", (req, res) => {
    res.json(users);
})

app.listen(port, (req, res) => {
    console.log(`running on port ${port}`);
})