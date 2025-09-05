import Trip from "../models/Trip.js";
import mongoose from "mongoose";

// Create new trip
export const createTrip = async (req, res) => {
  try {
    // Check if request body exists
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ 
        success: false, 
        error: "Request body is required" 
      });
    }

    const { title, destination, startDate, endDate, budget } = req.body;

    // Validate required fields
    if (!title || !destination || !startDate || !endDate || !budget) {
      return res.status(400).json({
        success: false,
        error: "All fields are required: title, destination, startDate, endDate, budget"
      });
    }

    const trip = new Trip({
      title,
      destination,
      startDate,
      endDate,
      budget,
      members: [req.user.id], // logged-in user auto added as member
      createdBy: req.user.id,
    });

    await trip.save();
    res.json({ success: true, data: trip });
  } catch (err) {
    console.error(err);
    
    // Handle mongoose validation errors
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ 
        success: false, 
        error: "Validation failed",
        details: errors
      });
    }
    
    res.status(500).json({ success: false, error: "Failed to create trip" });
  }
};

// Get all trips created by logged-in user
export const getTrips = async (req, res) => {
  try {
    const trips = await Trip.find({ createdBy: req.user.id });
    res.json({ success: true, trips });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Failed to fetch trips" });
  }
};

// Get single trip
export const getTripById = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ 
        success: false, 
        error: "Invalid trip ID format" 
      });
    }

    const trip = await Trip.findOne({ _id: id, createdBy: req.user.id });
    if (!trip) return res.status(404).json({ success: false, error: "Trip not found" });
    res.json({ success: true, trip });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Failed to fetch trip" });
  }
};

// Update trip
export const updateTrip = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ 
        success: false, 
        error: "Invalid trip ID format" 
      });
    }

    // Check if request body exists
    if (!req.body || Object.keys(req.body).length === 0) {
      return res.status(400).json({ 
        success: false, 
        error: "Request body is required for update" 
      });
    }

    const trip = await Trip.findOneAndUpdate(
      { _id: id, createdBy: req.user.id },
      req.body,
      { new: true, runValidators: true }
    );
    if (!trip) return res.status(404).json({ success: false, error: "Trip not found or not authorized" });
    res.json({ success: true, data: trip });
  } catch (err) {
    console.error(err);
    
    // Handle mongoose validation errors
    if (err.name === 'ValidationError') {
      const errors = Object.values(err.errors).map(e => e.message);
      return res.status(400).json({ 
        success: false, 
        error: "Validation failed",
        details: errors
      });
    }
    
    res.status(500).json({ success: false, error: "Failed to update trip" });
  }
};

// Delete trip
export const deleteTrip = async (req, res) => {
  try {
    const { id } = req.params;
    
    // Validate ObjectId format
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return res.status(400).json({ 
        success: false, 
        error: "Invalid trip ID format" 
      });
    }

    const trip = await Trip.findOneAndDelete({ _id: id, createdBy: req.user.id });
    if (!trip) return res.status(404).json({ success: false, error: "Trip not found or not authorized" });
    res.json({ success: true, message: "Trip deleted successfully" });
  } catch (err) {
    console.error(err);
    res.status(500).json({ success: false, error: "Failed to delete trip" });
  }
};
