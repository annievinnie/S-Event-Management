const Ticket = require("../models/Ticket");

// GET all tickets (optionally filter by user or event)
const getTickets = async (req, res) => {
  try {
    const filter = {};
    if (req.query.userId) filter.user = req.query.userId;
    if (req.query.eventId) filter.event = req.query.eventId;

    const tickets = await Ticket.find(filter).populate("user").populate("event");
    res.json(tickets);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// GET single ticket
const getTicketById = async (req, res) => {
  try {
    const ticket = await Ticket.findById(req.params.id).populate("user").populate("event");
    if (!ticket) return res.status(404).json({ message: "Ticket not found" });
    res.json(ticket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// CREATE a ticket
const createTicket = async (req, res) => {
  try {
    const { user, event, quantity } = req.body;
    const ticket = new Ticket({ user, event, quantity });
    const savedTicket = await ticket.save();
    res.status(201).json(savedTicket);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// DELETE a ticket
const deleteTicket = async (req, res) => {
  try {
    const deletedTicket = await Ticket.findByIdAndDelete(req.params.id);
    if (!deletedTicket) return res.status(404).json({ message: "Ticket not found" });
    res.json({ message: "Ticket deleted" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { getTickets, getTicketById, createTicket, deleteTicket };
