import { mongo } from "../../infra/db/clients";
import { Request, Response } from "express";

export const createMongoTest = async (req: Request, res: Response) => {
  try {
    const { name, score } = req.body;
    const test = await mongo.test.create({ data: { name, score } as any });
    res.status(201).json(test);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};

export const getMongoTests = async (_req: Request, res: Response) => {
  try {
    const tests = await mongo.test.findMany();
    res.json(tests);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Server error" });
  }
};
