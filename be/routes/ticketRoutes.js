const express = require("express");
const router = express.Router();
const {
  getTickets,
  getTicketById,
  createTicket,
  deleteTicket
} = require("../controllers/ticketController");

router.route("/")
  .get(getTickets)
  .post(createTicket);

router.route("/:id")
  .get(getTicketById)
  .delete(deleteTicket);

module.exports = router;
