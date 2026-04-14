import { errorMiddleware } from './middleware/error';
import express from "express";
import cors from "cors";
import cookieParser from "cookie_parser";
import dotenv from "dotenv";
import {errorMiddleware} from "./middleware/error"

dotenv.config();

export const  app = express();


app.use(express.json({limit: "50mb"}));

app.use(cookieParser());

