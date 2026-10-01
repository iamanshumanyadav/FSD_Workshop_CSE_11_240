import express from "express";
const port = 3000;
const app = express();
const userData = [
    {
        id: 101,
        name: "AK",
        email: "ak@gmail.com"
    },
    {
        id: 102,
        name: "AY",
        email: "ay@gmail.com"
    }
];
app.get("/", (req, res) => {
    res.status(200).json({
        message: "Welcom User"
    });
});
app.get("/user", (req, res) => {
    try {
        res.status(200).json({
            message: "Data Received",
            userData
        });
    } catch (err) {
        console.error(err);
    }
});
app.listen(port, () => {
    console.log("server is running on http://localhost:3000");
});