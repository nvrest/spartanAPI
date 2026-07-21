import express from "express";
import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const getAllNews = (req, res) => {
    const newsPath = path.join(__dirname, "..", "news.json");
    const news = fs.readFileSync(newsPath, "utf-8");
    const parsedNews = JSON.parse(news);
    return res.status(200).json({ Success: true, data: parsedNews });
};

export default {
    getAllNews,
};