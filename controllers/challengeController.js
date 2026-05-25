const Challenge = require("../models/Challenge");

const createChallenge = async (req, res) => {

	try {

		const challenge = await Challenge.create({
			...req.body,
			createdBy: req.user.id
		});

		res.status(201).json(challenge);

	} catch (error) {

		res.status(500).json({
			message: error.message
		});

	}
};

const getChallenges = async (req, res) => {

	try {

		const { activityType, status } = req.query;

		let filter = {};

		if (activityType) {
			filter.activityType = activityType;
		}

		if (status) {
			filter.status = status;
		}

		const challenges = await Challenge.find(filter);

		res.status(200).json(challenges);

	} catch (error) {

		res.status(500).json({
			message: error.message
		});

	}
};

const getSingleChallenge = async (req, res) => {

	try {

		const challenge = await Challenge.findById(req.params.id);

		if (!challenge) {
			return res.status(404).json({
				message: "Challenge not found"
			});
		}

		res.status(200).json(challenge);

	} catch (error) {

		res.status(500).json({
			message: error.message
		});

	}
};

const updateChallenge = async (req, res) => {

	try {

		const challenge = await Challenge.findByIdAndUpdate(
			req.params.id,
			req.body,
			{ new: true }
		);

		// Auto-complete check
		if (challenge && challenge.progress >= challenge.goal) {
			challenge.status = "Completed";
			await challenge.save();
		}

		res.status(200).json(challenge);

	} catch (error) {

		res.status(500).json({
			message: error.message
		});

	}
};

const deleteChallenge = async (req, res) => {

	try {

		await Challenge.findByIdAndDelete(req.params.id);

		res.status(200).json({
			message: "Challenge deleted"
		});

	} catch (error) {

		res.status(500).json({
			message: error.message
		});

	}
};

module.exports = {
	createChallenge,
	getChallenges,
	getSingleChallenge,
	updateChallenge,
	deleteChallenge
};
