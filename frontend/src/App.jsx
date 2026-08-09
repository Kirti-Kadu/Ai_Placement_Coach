import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Header from "./componenets/Header";
import Dashboard from "./componenets/Dashboard";
import Subjects from "./componenets/Subjects";
import Profile from "./componenets/Profile";
import Logout from "./componenets/Logout";
import Home from "./componenets/Home";
import Footer from "./componenets/Footer";
import Login from "./componenets/Login";
import Register from "./componenets/Register";
import Tasks from "./componenets/Tasks";
import ProtectedRoute from "./componenets/ProtectedRoute";
import Roadmap from "./componenets/Roadmap";
import InterviewCoach from "./componenets/InterviewCoach";

function App() {
  return (
    <Router>
      <Header />

      <Routes>
        <Route path={"/"} element={<Home />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        />

        <Route
          path="/subjects"
          element={
            <ProtectedRoute>
              <Subjects />
            </ProtectedRoute>
          }
        />

        <Route 
          path="/roadmap" 
          element={
           <ProtectedRoute>
              <Roadmap />
            </ProtectedRoute>
          } 
        />

        <Route
          path="/tasks/:id"
          element={
            <ProtectedRoute>
              <Tasks />
            </ProtectedRoute>
          }
        />

        <Route
          path="/profile"
          element={
            <ProtectedRoute>
              <Profile />
            </ProtectedRoute>
          }

        />
        <Route
  path="/interview"
  element={<InterviewCoach />}
/>
        <Route path={"/register"} element={<Register />} />
        <Route path={"/login"} element={<Login />} />
        <Route path={"/logout"} element={<Logout />} />

      </Routes>

      <Footer />
    </Router>
  );
}

export default App;
