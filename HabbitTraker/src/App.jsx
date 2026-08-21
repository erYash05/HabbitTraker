import { useState } from "react";
import Header from "./component/Header";
import "./App.css";

function App() {
  const [habits, sethabits] = useState([]);

  const today = new Date().toISOString().split("T")[0];

  const completedtoday = habits.filter(
    (habit) => habit.completions[today]
  ).length;

 return(
  <div className="app">

   < Header
       totalhabits={habits.length}
       completedtoday={completedtoday}
   />

   <main className="main-container">
    <p className="palceholder">
    🌱 Your habits will appear here. (Step 2 coming next!)
    </p>
   </main>
  </div>
 )
}

export default App;
