import { Router, Request, Response } from "express";
import db from "../database/database.js";
import { Category, CreateCategory } from "../types/categories.js";

const router = Router();

//GET
router.get("/", (_req: Request, res: Response) => {
  const categories = db
    .prepare(
      `
    SELECT *
    FROM categories
    ORDER BY created_at DESC
  `
    )
    .all() as Category[];

  res.json(categories);
});

// POST
router.post("/", (req: Request<{}, {}, CreateCategory>, res: Response) => {
  try {
    const { name, type, icon, color } = req.body;

    if (typeof name !== "string" || !name.trim()) {
      res.status(400).json({ message: "Category name is required" });
      return;
    }

    if (!["income", "expense"].includes(type)) {
      res.status(400).json({ message: "Invalid category type" });
      return;
    }

    const result = db
      .prepare(
        `
          INSERT INTO categories
          (name, type, icon, color, created_at)
          VALUES (?, ?, ?, ?, CURRENT_TIMESTAMP)
        `
      )
      .run(name.trim(), type, icon ?? null, color ?? null);

    res.status(201).json({
      id: Number(result.lastInsertRowid),
      message: "Category created successfully",
    });
  } catch (error) {
    console.error("Error creating category:", error);
    res.status(500).json({ message: "Failed to create category" });
  }
});

// PUT
router.put(
  "/:id",
  (req: Request<{ id: string }, {}, CreateCategory>, res: Response) => {
    try {
      const id = Number(req.params.id);
      const { name, type, icon, color } = req.body;

      if (!Number.isInteger(id) || id <= 0) {
        res.status(400).json({ message: "Invalid category ID" });
        return;
      }

      if (typeof name !== "string" || !name.trim()) {
        res.status(400).json({ message: "Category name is required" });
        return;
      }

      if (!["income", "expense"].includes(type)) {
        res.status(400).json({ message: "Invalid category type" });
        return;
      }

      const result = db
        .prepare(
          `
          UPDATE categories
          SET name = ?, type = ?, icon = ?, color = ?
          WHERE id = ?
        `
        )
        .run(name.trim(), type, icon ?? null, color ?? null, id);

      if (result.changes === 0) {
        res.status(404).json({ message: "Category not found" });
        return;
      }

      res.json({
        message: "Category updated successfully",
      });
    } catch (error) {
      console.error("Error updating category:", error);
      res.status(500).json({ message: "Failed to update category" });
    }
  }
);

// DELETE
router.delete("/:id", (req: Request<{ id: string }>, res: Response) => {
  try {
    const id = Number(req.params.id);

    if (!Number.isInteger(id) || id <= 0) {
      res.status(400).json({ message: "Invalid category ID" });
      return;
    }

    const result = db
      .prepare(
        `
          DELETE FROM categories
          WHERE id = ?
        `
      )
      .run(id);

    if (result.changes === 0) {
      res.status(404).json({ message: "Category not found" });
      return;
    }

    res.json({
      message: "Category deleted successfully",
    });
  } catch (error) {
    console.error("Error deleting category:", error);
    res.status(500).json({ message: "Failed to delete category" });
  }
});

export default router;
