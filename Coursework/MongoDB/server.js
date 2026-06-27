const mongoose = require("mongoose");

mongoose
  .connect(
    "mongodb://pramishashrestha65_db_user:StudyFlow2026@ac-38oe0xn-shard-00-00.clzohmd.mongodb.net:27017,ac-38oe0xn-shard-00-01.clzohmd.mongodb.net:27017,ac-38oe0xn-shard-00-02.clzohmd.mongodb.net:27017/studyflow?ssl=true&replicaSet=atlas-6ao6f6-shard-0&authSource=admin"
  )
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