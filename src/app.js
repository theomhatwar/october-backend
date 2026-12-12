import express from "express"
import cors from "cors"
import cookieParser from "cookie-parser"


const app = express()

app.use(cors({
    origin: process.env.CORS_ORIGIN,
    credentials: true
}))

app.use(express.json({limit: "16kb"}))
app.use(express.urlencoded({extended: true, limit: "16kb"}))
app.use(express.static("public"))
app.use(cookieParser())

app.get("/api/jokes", (req, res) => {
  const jokes = [
    { id: 1, joke: "Why do programmers prefer dark mode? Because light attracts bugs!" },
    { id: 2, joke: "Why did the developer go broke? Because he used up all his cache!" },
    { id: 3, joke: "Why do Java developers wear glasses? Because they can't C#." },
    { id: 4, joke: "What is a computer's favorite snack? Microchips!" },
    { id: 5, joke: "Why was the computer cold? Because it left its Windows open!" }
  ];

  res.send(jokes);
});

export { app }
