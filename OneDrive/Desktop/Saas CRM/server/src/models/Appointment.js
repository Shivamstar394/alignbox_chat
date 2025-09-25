const mongoose = require('mongoose');
const AppointmentSchema = new mongoose.Schema({
tenantId: { type: mongoose.Schema.Types.ObjectId, required: true, index: true },
clientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Client' },
assignedTo: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
title: String,
description: String,
startTime: Date,
endTime: Date,
status: { type: String, enum: ['scheduled','completed','cancelled'], default: 'scheduled' }
});
module.exports = mongoose.model('Appointment', AppointmentSchema);