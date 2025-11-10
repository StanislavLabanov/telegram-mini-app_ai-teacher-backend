import { Router } from "express";
import { createMongoTest, getMongoTests } from "../controllers/tests.controller";

const testRoutes = Router();

testRoutes.post("/mongo-tests", createMongoTest);
testRoutes.get("/mongo-tests", getMongoTests);

export default testRoutes;
