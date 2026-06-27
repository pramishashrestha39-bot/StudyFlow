import { useState, useEffect } from "react";
import "./App.css";

function App() {
  const [page, setPage] = useState("welcome");
  const [tasks, setTasks] = useState([]);
const [newTask, setNewTask] = useState("");
const [weather, setWeather] = useState(null);
const [quote, setQuote] = useState("");

const completedCount = tasks.filter(
  (task) => task.completed
).length;

const progress =
  tasks.length === 0
    ? 0
    : Math.round(
        (completedCount / tasks.length) * 100
      );

useEffect(() => {
  fetch("http://localhost:5000/tasks")
    .then((res) => res.json())
    .then((data) => setTasks(data))
    .catch((err) => console.log(err));
}, []);
useEffect(() => {
  fetch(
    "https://api.open-meteo.com/v1/forecast?latitude=61.05&longitude=28.19&current_weather=true"
  )
    .then((res) => res.json())
    .then((data) => setWeather(data.current_weather))
    .catch((err) => console.log(err));
}, []);
useEffect(() => {
  fetch("https://dummyjson.com/quotes/random")
    .then((res) => res.json())
    .then((data) => setQuote(data.quote))
    .catch((err) => console.log(err));
}, []);
const addTask = async () => {
  if (!newTask) return;

  const response = await fetch(
    "http://localhost:5000/tasks",
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        task: newTask,
      }),
    }
  );

  const data = await response.json();

  setTasks([...tasks, data]);
setNewTask("");
};

const toggleTask = async (id, completed) => {
  const response = await fetch(
    `http://localhost:5000/tasks/${id}`,
    {
      method: "PUT",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        completed: !completed,
      }),
    }
  );

  const updatedTask = await response.json();

  setTasks(
    tasks.map((task) =>
      task._id === id ? updatedTask : task
    )
  );
};

const deleteTask = async (id) => {
  await fetch(`http://localhost:5000/tasks/${id}`, {
    method: "DELETE",
  });

  setTasks(tasks.filter((task) => task._id !== id));
};

  // WELCOME PAGE
  if (page === "welcome") {
  return (
    <div
      className="container"
      style={{
        minHeight: "90vh",
        display: "flex",
        alignItems: "center"
      }}
    >
      <div
        className="header"
        style={{
          width: "95%",
          maxWidth: "900px",
          margin: "0 auto",
          padding: "50px"
        }}
      >
        <h1>🌿 StudyFlow</h1>

        <p>LUT Student Study Planner</p>

        <p>
          Sunshine, sustainability and successful studies ✨
        </p>

        <br />

        <p>
          Organize your studies, track progress and stay
          motivated every day.
        </p>

        <br />

        <button
          className="enter-button"
          onClick={() => setPage("dashboard")}
        >
          Enter StudyFlow →
        </button>

       <p
  style={{
    position: "absolute",
    bottom: "25px",
    left: "35px",
    fontSize: "11px",
    color: "white",
    opacity: "0.35",
    fontFamily: "'Brush Script MT', cursive",
    fontStyle: "italic"
  }}
>
  Álvaro López
</p>
      </div>
    </div>
  );
}

  // COURSES PAGE
  if (page === "courses") {
    return (
      <div
  className="container"
  style={{
    maxWidth: "1200px"
  }}
>

        <button
          className="back-button"
          onClick={() => setPage("dashboard")}
        >
          ← Back to Dashboard
        </button>

        <div className="header">
          <h1>📚 Current Courses</h1>
          <p>Your active LUT studies</p>
        </div>

        <div className="card">
          <h2>Software Development Skills</h2>

          <ul>
            <li>React Fundamentals</li>
            <li>JavaScript Programming</li>
            <li>Mobile Development Project</li>
          </ul>
        </div>

        <div className="card">
          <h2>Environmental and Sustainability Technology</h2>

          <ul>
            <li>Las Palmas Research</li>
            <li>Sustainable Tourism</li>
            <li>Environmental Solutions</li>
          </ul>
        </div>

        <div className="card">
  <h2>Finnish Language</h2>

  <ul>
    <li>Vocabulary Practice</li>
    <li>Grammar Exercises</li>
    <li>Speaking Skills</li>
  </ul>
</div>

<div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px"
  }}
>
  <button
    className="back-button"
    onClick={() => setPage("dashboard")}
  >
    ← Dashboard
  </button>

  <button
    className="back-button"
    onClick={() => setPage("research")}
  >
    Next → Research Topic
  </button>
</div>

</div>
);
}

  // RESEARCH PAGE
  if (page === "research") {
    return (
      <div className="container">

        <button
          className="back-button"
          onClick={() => setPage("dashboard")}
        >
          ← Back to Dashboard
        </button>

        <div className="header">
          <h1>🌍 Current Research Topic</h1>
          <p>Environmental and Sustainability Technology</p>
        </div>

        <div className="card">
          <h2>📍 Las Palmas de Gran Canaria</h2>

          <p>
            Study of environmental and sustainability technologies used in
            Las Palmas de Gran Canaria, Canary Islands, Spain.
          </p>
        </div>

        <div className="card">
          <h2>⚙️ Engineering Solutions</h2>

          <ul>
            <li>Renewable energy systems</li>
            <li>Smart city technologies</li>
            <li>Water conservation projects</li>
            <li>Sustainable transportation</li>
          </ul>
        </div>

        <div className="card">
  <h2>🏢 Sustainable Companies</h2>

  <h3>Endesa</h3>

  <p>
    Endesa is one of Spain's largest energy companies and a subsidiary
    of the Enel Group. The company focuses on renewable energy,
    sustainability, and smart energy technologies.
  </p>

  <ul>
    <li>Solar energy projects</li>
    <li>Wind energy development</li>
    <li>Hydroelectric power generation</li>
    <li>Carbon emission reduction initiatives</li>
    <li>Smart energy innovation</li>
    <li>Sustainable electricity production</li>
  </ul>
</div>

        <div className="card">
          <h2>⚠️ Environmental Challenges</h2>

          <ul>
            <li>Tourism pressure</li>
            <li>Water scarcity</li>
            <li>Coastal erosion</li>
            <li>Urban development impacts</li>
          </ul>
        </div>

        <div className="card">
          <h2>💡 Proposed Solutions</h2>

          <ul>
            <li>Expand renewable energy usage</li>
            <li>Improve recycling programs</li>
            <li>Promote sustainable tourism</li>
            <li>Increase green urban spaces</li>
          </ul>
        </div>

        <div className="card">
          <h2>🌴 Tourism & Sustainability</h2>

          <p>
            Balance economic benefits from tourism while protecting natural
            resources and local communities.
          </p>
        </div>
        <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px"
  }}
>
  <button
    className="back-button"
    onClick={() => setPage("dashboard")}
  >
    ← Dashboard
  </button>

  <button
    className="back-button"
    onClick={() => setPage("assignments")}
  >
    Next → Assignments
  </button>
</div>

      </div>
    );
  }
  if (page === "assignments") {
  return (
    <div className="container">

      <button
        className="back-button"
        onClick={() => setPage("dashboard")}
      >
        ← Back to Dashboard
      </button>

      <div className="header">
        <h1>📝 Upcoming Assignments</h1>
        <p>Current coursework and deadlines</p>
      </div>

      <div className="card">
        <h2>📱 Mobile App Project</h2>

        <p>
          Develop the StudyFlow application using React.
        </p>

        <p><strong>Status:</strong> In Progress</p>
      </div>

      <div className="card">
        <h2>📖 Learning Diary</h2>

        <p>
          Reflect on course activities and learning outcomes.
        </p>

        <p><strong>Status:</strong> In Progress</p>
      </div>

      <div className="card">
        <h2>🌍 Las Palmas Research Report</h2>

        <p>
          Research sustainability technologies, companies,
          environmental challenges and solutions.
        </p>

        <p><strong>Status:</strong> 70% Complete</p>
      </div>
      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px"
  }}
>
  <button
    className="back-button"
    onClick={() => setPage("dashboard")}
  >
    ← Dashboard
  </button>

  <button
    className="back-button"
    onClick={() => setPage("tasks")}
  >
    Next → Tasks
  </button>
</div>

    </div>
  );
}
if (page === "tasks") {
  return (
    <div className="container">

      <button
        className="back-button"
        onClick={() => setPage("dashboard")}
      >
        ← Back to Dashboard
      </button>

      <div className="header">
        <h1>✅ Tasks</h1>
        <p>Stay organized and productive</p>
      </div>

      <div
  className="card"
  style={{
    minHeight: "500px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  }}
>

        <input
  type="text"
  placeholder="Add a task..."
  value={newTask}
  onChange={(e) => setNewTask(e.target.value)}
  style={{
    padding: "15px",
    fontSize: "18px",
    marginBottom: "20px",
    borderRadius: "10px",
    border: "1px solid #ddd"
  }}
/>

<button
  className="enter-button"
  onClick={addTask}
>
  Add Task
</button>

<br />
<br />

<p>Completed Tasks: {completedCount}</p>

{tasks.map((task) => (
  <div key={task._id} className="task-item">
   <input
  type="checkbox"
  checked={task.completed}
  onChange={() =>
    toggleTask(task._id, task.completed)
  }
/>
 
    <span>{task.task}</span>

    <button
      className="delete-btn"
      onClick={() => deleteTask(task._id)}
    >
      🗑
    </button>
  </div>
))}

        <br />


      </div>
      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px"
  }}
>
  <button
    className="back-button"
    onClick={() => setPage("dashboard")}
  >
    ← Dashboard
  </button>

  <button
    className="back-button"
    onClick={() => setPage("progress")}
  >
    Next → Study Progress
  </button>
</div>

    </div>
  );
}
if (page === "progress") {
  return (
    <div className="container">

      <button
        className="back-button"
        onClick={() => setPage("dashboard")}
      >
        ← Back to Dashboard
      </button>

      <div className="header">
        <h1>📈 Study Progress</h1>
        <p>Track your learning journey</p>
      </div>

      <div className="card">
        <h2>Software Development Skills - 80%</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "80%" }}
          ></div>
        </div>
      </div>
      <div className="card">
  <h2>Task Completion</h2>

  <p>
  {completedCount} / {tasks.length} Tasks Completed
</p>

  <div className="progress-bar">
    <div
      className="progress-fill"
      style={{ width: `${progress}%` }}
    ></div>
  </div>

  <p>{progress}% Complete</p>
</div>

      <div className="card">
        <h2>Environmental and Sustainability Technology - 60%</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "60%" }}
          ></div>
        </div>
      </div>

      <div className="card">
        <h2>Finnish Language - 40%</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "40%" }}
          ></div>
        </div>
      </div>

      <div className="card">
        <h2>Las Palmas Research - 70%</h2>

        <div className="progress-bar">
          <div
            className="progress-fill"
            style={{ width: "70%" }}
          ></div>
        </div>
      </div>
      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px"
  }}
>
  <button
    className="back-button"
    onClick={() => setPage("dashboard")}
  >
    ← Dashboard
  </button>

  <button
    className="back-button"
    onClick={() => setPage("calendar")}
  >
    Next → Calendar
  </button>
</div>

    </div>
  );
}
if (page === "streak") {
  return (
    <div className="container">

      <button
        className="back-button"
        onClick={() => setPage("dashboard")}
      >
        ← Back to Dashboard
      </button>

      <div className="header">
        <h1>☕ Study Streak</h1>
        <p>Keep your momentum going</p>
      </div>

      <div className="card">
        <h2>🔥 Current Streak</h2>

        <h1
          style={{
            fontSize: "80px",
            textAlign: "center"
          }}
        >
          9
        </h1>

        <p
          style={{
            textAlign: "center",
            fontSize: "24px"
          }}
        >
          Days
        </p>
      </div>

      <div className="card">
        <h2>🌸 Motivation</h2>

        <p>
          Every study session counts. Keep showing up,
          even on difficult days.
        </p>
      </div>
      <div
  style={{
    display: "flex",
    justifyContent: "space-between",
    marginTop: "30px"
  }}
>
  <button
    className="back-button"
    onClick={() => setPage("dashboard")}
  >
    ← Dashboard
  </button>

  <button
  className="back-button"
  onClick={() => setPage("weather")}
>
  Next → Weather
</button>
</div>

    </div>
  );
}
if (page === "weather") {
  return (
    <div className="container">

      <button
        className="back-button"
        onClick={() => setPage("dashboard")}
      >
        ← Back to Dashboard
      </button>

      <div className="header">
        <h1>🌤 Weather</h1>
        <p>Lappeenranta, Finland</p>
      </div>

      <div className="card">
        <h2>☀️ Current Weather</h2>

        <h1
  style={{
    textAlign: "center",
    fontSize: "60px"
  }}
>
  {weather ? `${weather.temperature}°C` : "..."}
</h1>

<p
  style={{
    textAlign: "center"
  }}
>
  Live Weather
</p>
      </div>

  

    </div>
  );
}
if (page === "studyplan") {
  return (
    <div
      className="container"
      style={{
        maxWidth: "1200px"
      }}
    >

      <button
        className="back-button"
        onClick={() => setPage("dashboard")}
      >
        ← Back to Dashboard
      </button>

      <div className="header">
        <h1>📅 Today's Study Plan</h1>
        <p>Daily schedule for productive studying</p>
      </div>

      <div className="card">
        <h2>🌅 Morning</h2>

        <ul>
          <li>09:00 - Finnish Language</li>
          <li>10:00 - Vocabulary Practice</li>
        </ul>
      </div>

      <div className="card">
        <h2>💻 Midday</h2>

        <ul>
          <li>11:00 - Software Development Skills</li>
          <li>12:00 - React Practice</li>
        </ul>
      </div>

      <div className="card">
        <h2>🌍 Afternoon</h2>

        <ul>
          <li>14:00 - Las Palmas Research</li>
          <li>15:00 - Sustainable Tourism Study</li>
        </ul>
      </div>

      <div className="card">
        <h2>🎯 Evening Goal</h2>

        <p>
          Complete at least one important task and review
          today's learning.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "30px"
        }}
      >
        <button
          className="back-button"
          onClick={() => setPage("dashboard")}
        >
          ← Dashboard
        </button>

        <button
          className="back-button"
          onClick={() => setPage("courses")}
        >
          Next → Current Courses
        </button>
      </div>

    </div>
  );
}

if (page === "calendar") {
  return (
    <div className="container">

      <button
        className="back-button"
        onClick={() => setPage("dashboard")}
      >
        ← Back to Dashboard
      </button>

      <div className="header">
        <h1>🗓 Calendar</h1>
        <p>June 2026 Study Schedule</p>
      </div>

      <div className="card">
        <h2>📅 Important Dates</h2>

        <ul>
          <li>25 June — Mobile App Project Due</li>
          <li>30 June — Learning Diary Due</li>
          <li>5 July — Course Report Due</li>
        </ul>
      </div>

      <div className="card">
        <h2>🎯 Weekly Goals</h2>

        <ul>
          <li>Finish React Dashboard</li>
          <li>Complete Las Palmas Research</li>
          <li>Practice Finnish Daily</li>
        </ul>
      </div>

      <div className="card">
        <h2>🌸 Monthly Focus</h2>

        <p>
          Maintain consistency, finish assignments on time,
          and improve software development skills.
        </p>
      </div>

      <div
        style={{
          display: "flex",
          justifyContent: "space-between",
          marginTop: "30px"
        }}
      >
        <button
          className="back-button"
          onClick={() => setPage("dashboard")}
        >
          ← Dashboard
        </button>

        <button
  className="back-button"
  onClick={() => setPage("streak")}
>
  Next → Study Streak
</button>
      </div>

    </div>
  );
}
  // DASHBOARD PAGE
  return (
    <div className="container">

      <button
        className="back-button"
        onClick={() => setPage("welcome")}
      >
        ← Back Home
      </button>

      <div className="header">
        <h1>🌿 StudyFlow</h1>
        <p>LUT Student Study Planner</p>
      </div>

      <div className="card">
        <h2>🌱 Daily Inspiration</h2>
        <p>
          Small progress and discipline every day creates big results.
        </p>
      </div>

      <div
  className="card"
  onClick={() => setPage("studyplan")}
  style={{ cursor: "pointer" }}
>
  <h2>📅 Today's Study Plan</h2>
</div>

      <div
        className="card"
        onClick={() => setPage("courses")}
        style={{ cursor: "pointer" }}
      >
        <h2>📚 Current Courses</h2>
      </div>

      <div
        className="card"
        onClick={() => setPage("research")}
        style={{ cursor: "pointer" }}
      >
        <h2>🌍 Current Research Topic</h2>
      </div>

      <div
  className="card"
  onClick={() => setPage("assignments")}
  style={{ cursor: "pointer" }}
>
  <h2>📝 Upcoming Assignments</h2>
</div>
      <div
  className="card"
  onClick={() => setPage("tasks")}
  style={{ cursor: "pointer" }}
>
  <h2>✅ Tasks</h2>
</div>

    <div
  className="card"
  onClick={() => setPage("progress")}
  style={{ cursor: "pointer" }}
>
  <h2>📈 Study Progress</h2>
</div>
<div
  className="card"
  onClick={() => setPage("calendar")}
  style={{ cursor: "pointer" }}
>
  <h2>🗓 Calendar</h2>
</div>

<div
  className="card"
  onClick={() => setPage("streak")}
  style={{ cursor: "pointer" }}
>
  <h2>☕ Study Streak</h2>
</div>

<div
  className="card"
  onClick={() => setPage("weather")}
  style={{ cursor: "pointer" }}
>
  <h2>🌤 Weather</h2>
</div>
<footer
  style={{
    textAlign: "center",
    marginTop: "40px",
    marginBottom: "20px",
    color: "white",
    fontWeight: "bold"
  }}
>
  © 2026 StudyFlow | LUT Student Study Planner 🌿
</footer>
    </div>
  );
}

export default App;