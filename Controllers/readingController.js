import Reading from "../models/Reading.js";

// ✅ Add reading (only logged-in user)
export const addReading = async (req, res) => {
  try {
    const reading = await Reading.create({
      value: req.body.value,
      userId: req.user.id
    });
    res.json({ message: "Reading added", reading });
  } catch (error) {
    res.status(500).json({ message: "Error adding reading" });
  }
};

// // ✅ Get my readings
// export const getMyReadings = async (req, res) => {
//   try {
//     const readings = await Reading.find({ userId: req.user.id });
//     res.json(readings);
//   } catch (error) {
//     res.status(500).json({ message: "Error fetching readings" });
//   }
// };


 export const getMyReadings = async (req, res) => {
  const userId = req.user.id;  // from token

  const readings = await Reading.find({ userId });

  if (!readings || readings.length === 0) {
    return res.status(404).json({ message: "No readings found for this user" });
  }

  res.status(200).json(readings);
};


// ✅ Admin - get all readings
export const getAllReadings = async (req, res) => {
  try {
    const readings = await Reading.find().populate("userId", "name email");
    res.json(readings);
  } catch (error) {
    res.status(500).json({ message: "Error fetching all readings" });
  }
};
