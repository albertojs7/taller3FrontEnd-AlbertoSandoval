import { Routes, Route } from "react-router-dom";
import Navbar from "./sections/Navbar/Navbar";
import Hero from "./sections/Hero/Hero";
import Courses from "./sections/Courses/Courses";
import CursosView from "./sections/CursosView/CursosView";
import StudentsCounter from "./sections/StudentsCounter/StudentsCounter";
import Footer from "./sections/Footer/Footer";
import Nosotros from "./sections/Nosotros/Nosotros";
import Login from "./sections/Login/Login";
import NotFound from "./sections/NotFound/NotFound";

function Home() {
  return (
    <>
      <Hero />
      <Courses />
      <StudentsCounter />
    </>
  );
}

function App() {
  return (
    <>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/cursos" element={<CursosView />} />
        <Route path="/nosotros" element={<Nosotros />} />
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
      <Footer />
    </>
  );
}

export default App
