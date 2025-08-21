import React from "react";
import Navbar from "./components/Navbar";
import Todolist from "./components/Todolist";
import Footer from "./components/footer";

const App = () => {
  return (
    <div>
      <Navbar />
      <Todolist />
      <Footer />
    </div>
  );
};

export default App;
