const mongoose = require("mongoose");

mongoose
  .connect("mongodb://127.0.0.1:27017/mongodb_practice")
  .then(() => console.log("Connected to MongoDB"))
  .catch((err) => console.log(err));

const studentSchema = new mongoose.Schema({
  name: String,
  course: String,
});

const Student = mongoose.model("Student", studentSchema);

async function createStudent() {
  const student = new Student({
    name: "Pramisha Shrestha",
    course: "Software Development Skills",
  });

  await student.save();

  console.log("Student saved!");
}

createStudent();