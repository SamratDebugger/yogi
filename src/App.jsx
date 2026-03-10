import { Route, Routes } from "react-router";
import Home from "./pages/Home";
import Course from "./pages/Course";
import Instructors from "./pages/Instructors";
import Event from "./pages/Event";
import AboutUs from "./pages/AboutUs";
import Layout from "./components/Layout";

function App() {
  return (
    <>
      <Routes>
        <Route element={<Layout />}>
          <Route path="/" element={<Home />} />
          <Route path="/course" element={<Course />} />
          <Route path="/instructors" element={<Instructors />} />
          <Route path="/event" element={<Event />} />

          <Route path="/about-us" element={<AboutUs />} />
        </Route>
      </Routes>
    </>
  );
}

export default App;
