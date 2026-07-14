const express = require('express');
const Expense = require('../models/Expense');

const router = express.Router();

// GET /api/expenses - fetch all expenses, newest first
router.get('/', async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ date: -1, createdAt: -1 });
    res.json(expenses);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch expenses' });
  }
});

// POST /api/expenses - add a new expense
router.post('/', async (req, res) => {
  try {
    const { amount, description, category, date } = req.body;
    const expense = await Expense.create({ amount, description, category, date });
    res.status(201).json(expense);
  } catch (err) {
    if (err.name === 'ValidationError') {
      const messages = Object.values(err.errors).map((e) => e.message);
      return res.status(400).json({ error: messages.join(', ') });
    }
    res.status(500).json({ error: 'Failed to add expense' });
  }
});

// DELETE /api/expenses/:id - delete an expense by id
router.delete('/:id', async (req, res) => {
  try {
    const expense = await Expense.findByIdAndDelete(req.params.id);
    if (!expense) {
      return res.status(404).json({ error: 'Expense not found' });
    }
    res.json({ message: 'Expense deleted', id: expense._id });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid expense id' });
    }
    res.status(500).json({ error: 'Failed to delete expense' });
  }
});

module.exports = router;
