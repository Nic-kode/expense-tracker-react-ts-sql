import { Router, Request, Response } from "express";
import db from "../database/database.js";
import type { Transaction, CreateTransaction } from "../types/transactions.ts";

const router = Router();

//GET transactions
router.get("/", (_req: Request, res: Response) => {
  const transactions = db
    .prepare(
      `
    SELECT *
    FROM transactions
    ORDER BY date DESC
  `
    )
    .all() as Transaction[];

  res.json(transactions);
});

// POST transaction
// POST transaction
router.post("/", (req: Request<{}, {}, CreateTransaction>, res: Response) => {
  try {
    const {
      name,
      description,
      amount,
      type,
      categoryId,
      transactionDate,
      isRecurring,
      recurrenceType,
      nextPaymentDate,
    } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Transaction name is required" });
      return;
    }

    if (!["income", "expense"].includes(type)) {
      res.status(400).json({ message: "Invalid transaction type" });
      return;
    }

    if (!Number.isInteger(amount) || amount <= 0) {
      res.status(400).json({ message: "Invalid transaction amount" });
      return;
    }

    const result = db
      .prepare(
        `
          INSERT INTO transactions
          (
            name,
            description,
            amount,
            type,
            category_id,
            date,
            is_recurring,
            recurrence_type,
            next_payment_date
          )
          VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
        `
      )
      .run(
        name.trim(),
        description ?? null,
        amount,
        type,
        categoryId,
        transactionDate,
        isRecurring ? 1 : 0,
        isRecurring ? recurrenceType : null,
        isRecurring ? nextPaymentDate : null
      );

    res.status(201).json({
      id: Number(result.lastInsertRowid),
      message: "Transaction created successfully",
    });
  } catch (error) {
    console.error("Error creating transaction:", error);
    res.status(500).json({
      message: "Failed to create transaction",
      error: error instanceof Error ? error.message : String(error),
    });
  }
});

// PUT
router.put(
  "/:id",
  (req: Request<{ id: string }, {}, CreateTransaction>, res: Response) => {
    try {
      const id = Number(req.params.id);

      const {
        name,
        description,
        amount,
        type,
        categoryId,
        transactionDate,
        isRecurring,
        recurrenceType,
        nextPaymentDate,
      } = req.body;

      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ message: "Invalid transaction ID" });
        return;
      }

      if (typeof name !== "string" || !name.trim()) {
        res.status(400).json({ message: "Transaction name is required" });
        return;
      }

      if (!["income", "expense"].includes(type)) {
        res.status(400).json({ message: "Invalid transaction type" });
        return;
      }

      if (!Number.isInteger(amount) || amount <= 0) {
        res.status(400).json({ message: "Invalid transaction amount" });
        return;
      }

      const result = db
        .prepare(
          `
          UPDATE transactions
          SET
            name = ?,
            description = ?,
            amount = ?,
            type = ?,
            category_id = ?,
            date = ?,
            is_recurring = ?,
            recurrence_type = ?,
            next_payment_date = ?
          WHERE id = ?
        `
        )
        .run(
          name.trim(),
          description ?? null,
          amount,
          type,
          categoryId,
          transactionDate,
          isRecurring ? 1 : 0,
          isRecurring ? recurrenceType : null,
          isRecurring ? nextPaymentDate : null,
          id
        );

      if (result.changes === 0) {
        res.status(404).json({ message: "Transaction not found" });
        return;
      }

      res.json({ message: "Transaction updated successfully" });
    } catch (error) {
      console.error("Error updating transaction:", error);
      res.status(500).json({ message: "Failed to update transaction" });
    }
  }
);

// DELETE
router.delete("/:id", (req: Request<{ id: string }>, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ message: "Invalid transaction ID" });
      return;
    }

    const result = db
      .prepare(
        `
          DELETE FROM transactions
          WHERE id = ?
        `
      )
      .run(id);

    if (result.changes === 0) {
      res.status(404).json({ message: "Transaction not found" });
      return;
    }

    res.json({
      message: "Transaction deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting transaction:", error);
    res.status(500).json({ message: "Failed to delete transaction" });
  }
});

export default router;
