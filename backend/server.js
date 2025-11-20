const express=require("express");
const cors=require("cors");

const app=express();
app.use(cors());

let sentToday=false;
function isNineAM() {
    const now = new Date();
    return now.getHours() === 9 &&
           now.getMinutes() === 0 &&
           now.getSeconds() === 0;
}

setInterval(() => {
    if (isNineAM()) {
        sentToday = true;
    }

    // Reset after midnight
    const now = new Date();
    if (now.getHours() === 0 && now.getMinutes() === 0 && now.getSeconds() === 0) {
        sentToday = false;
    }
}, 1000);

app.get("/notify", (req, res) => {
    if (sentToday) {
        sentToday = false;
        return res.json({ trigger: true });
    }
    res.json({ trigger: false });
});

app.listen(5000, () => {
    console.log("Backend running at http://localhost:5000");
});