const express = require("express");
const cors = require("cors");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(express.json());

// بيانات تجريبية (ممكن تغيريها حسب فكرة مشروعك)
let items = [
  { id: 1, title: "مهمة 1", status: "Done" },
  { id: 2, title: "مهمة 2", status: "In Progress" }
];

// فحص إن السيرفر شغال
app.get("/api/health", (req, res) => {
  res.json({ status: "OK", message: "Backend is running!" });
});

// جلب كل العناصر
app.get("/api/items", (req, res) => {
  res.json(items);
});

// إضافة عنصر جديد
app.post("/api/items", (req, res) => {
  const { title, status } = req.body;
  if (!title) {
    return res.status(400).json({ error: "Title is required" });
  }
  const newItem = {
    id: items.length ? items[items.length - 1].id + 1 : 1,
    title,
    status: status || "Pending"
  };
  items.push(newItem);
  res.status(201).json(newItem);
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});