const { Schema, model } = require("mongoose");

const contactSchema = new Schema({
  type:      { type: String, enum: ["contact", "quote"], default: "contact" },
  source:    { type: String, default: "" },
  name:      { type: String, required: true, trim: true },
  email:     { type: String, required: true, lowercase: true, trim: true },
  phone:     { type: String, default: "" },
  interest:  { type: String, default: "" },
  message:   { type: String, default: "" },
  requestId: { type: String, default: undefined },
  consent:   { type: Boolean, default: false },
  details: {
    currentLocation:     { type: String, default: "" },
    preferredTechnology: { type: String, default: "" },
    candidateType:       { type: String, default: "" },
    experience:          { type: String, default: "" },
    learningMode:        { type: String, default: "" },
    preferredBatch:      { type: String, default: "" },
    targetRole:          { type: String, default: "" },
    careerService:       { type: String, default: "" },
    preferredContact:    { type: String, default: "" },
  },
  status: { type: String, enum: ["new", "contacted", "counseling-scheduled", "follow-up", "converted", "closed"], default: "new" },
  assignedCounselor: { type: String, default: "" },
  followUpDate: { type: Date, default: null },
  internalNotes: { type: String, default: "" },
  followUps: [{
    note: { type: String, required: true, trim: true },
    createdAt: { type: Date, default: Date.now },
  }],
  // quote-specific
  service:   { type: String, default: "" },
  budget:    { type: String, default: "" },
  timeline:  { type: String, default: "" },
  read:      { type: Boolean, default: false },
  readAt:    { type: Date, default: null },
}, { timestamps: true });

// Auto-delete after 30 days
contactSchema.index({ createdAt: 1 }, { expireAfterSeconds: 30 * 24 * 60 * 60 });
contactSchema.index({ requestId: 1 }, { unique: true, sparse: true });

module.exports = model("ContactSubmission", contactSchema);
