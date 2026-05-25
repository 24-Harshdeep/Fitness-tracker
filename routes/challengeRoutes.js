const express = require("express");

const router = express.Router();

const authMiddleware = require("../middleware/authMiddleware");

const {
    createChallenge,
    getChallenges,
    getSingleChallenge,
    updateChallenge,
    deleteChallenge
} = require("../controllers/challengeController");

router.post("/", authMiddleware, createChallenge);

router.get("/", authMiddleware, getChallenges);

router.get("/:id", authMiddleware, getSingleChallenge);

router.put("/:id", authMiddleware, updateChallenge);

router.delete("/:id", authMiddleware, deleteChallenge);

module.exports = router;
