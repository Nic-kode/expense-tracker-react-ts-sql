import { Route, Routes } from "react-router";
import Categories from "./components/Categories";
import Dashboard from "./components/Dashboard";
import Expenses from "./components/Expenses";
import Income from "./components/Income";
import Navbar from "./components/Navbar";

const App = () => {
  return (
    <div className="font-inter min-h-screen flex bg-linear-135 from-slate-950 to-slate-900 text-gray-300">
      <Navbar />
      <div className="h-full w-full p-4">
        <Routes>
          <Route path="/" element={<Dashboard />} />
          <Route path="/income" element={<Income />} />
          <Route path="/expenses" element={<Expenses />} />
          <Route path="/categories" element={<Categories />} />
        </Routes>
      </div>
    </div>
  );
};

export default App;
