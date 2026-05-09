const express = require("express");

const {
    registerUser,
    loginUser,
    getProfile,
    updateProfile
} = require("../controllers/authController");

const authMiddleware = require("../middleware/authMiddleware");

const User = require("../models/User");

const multer = require("multer");
const { CloudinaryStorage } = require("multer-storage-cloudinary");

const cloudinary = require("../config/cloudinary");

const router = express.Router();


// Cloudinary Storage
const storage = new CloudinaryStorage({

    cloudinary: cloudinary,

    params: {
        folder: "profile_pictures",
        allowed_formats: ["jpg", "png", "jpeg"],
    },

});

const upload = multer({ storage });


// Register
router.post("/register", registerUser);


// Login
router.post("/login", loginUser);


// Profile
router.get("/profile", authMiddleware, getProfile);


// Update Profile
router.put("/update-profile", authMiddleware, updateProfile);


// Upload Profile Picture
router.post(
    "/upload-profile",
    authMiddleware,
    upload.single("profilePic"),

    async (req, res) => {

        try {

            const user = await User.findById(req.user.id);

            if (!user) {

                return res.status(404).json({
                    message: "User not found"
                });

            }

            // Save Cloudinary Image URL
            user.profilePic = req.file.path;

            await user.save();

            res.status(200).json({
                message: "Profile picture uploaded successfully",
                imageUrl: req.file.path,
            });

        } catch (error) {

            console.log(error);

            res.status(500).json({
                message: "Server Error"
            });

        }

    }
);

module.exports = router;