import Income from "../models/Income.js";

// =============================
// Add Income
// =============================
export const addIncome = async (req, res) => {
  try {
    const { amount, category, description, date } = req.body;

    const income = await Income.create({
      user: req.user.id,
      amount,
      category,
      description,
      date,
    });

    res.status(201).json({
      message: "Income Added Successfully",
      income,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =============================
// Get All Income
// =============================
export const getIncome = async (req, res) => {
  try {
    const income = await Income.find({
      user: req.user.id,
    }).sort({ date: -1 });

    res.status(200).json(income);
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =============================
// Update Income
// =============================
export const updateIncome = async (req, res) => {
  try {
    const income = await Income.findOneAndUpdate(
      {
        _id: req.params.id,
        user: req.user.id,
      },
      req.body,
      {
        new: true,
      }
    );

    if (!income) {
      return res.status(404).json({
        message: "Income Not Found",
      });
    }

    res.status(200).json({
      message: "Income Updated Successfully",
      income,
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};

// =============================
// Delete Income
// =============================
export const deleteIncome = async (req, res) => {
  try {
    const income = await Income.findOneAndDelete({
      _id: req.params.id,
      user: req.user.id,
    });

    if (!income) {
      return res.status(404).json({
        message: "Income Not Found",
      });
    }

    res.status(200).json({
      message: "Income Deleted Successfully",
    });
  } catch (error) {
    res.status(500).json({
      message: error.message,
    });
  }
};