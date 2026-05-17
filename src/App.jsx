import { useState } from "react";
import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import DashboardScreen from "./components/DashboardScreen";
import ProjectsScreen from "./components/ProjectsScreen";
import ResourcesScreen from "./components/ResourcesScreen";
import AnalyticsScreen from "./components/AnalyticsScreen";
import "./App.css";

function App() {
  const [activeScreen, setActiveScreen] = useState("dashboard");

  const renderScreen = () => {
    if (activeScreen === "dashboard") return <DashboardScreen />;
    if (activeScreen === "projects") return <ProjectsScreen />;
    if (activeScreen === "resources") return <ResourcesScreen />;
    if (activeScreen === "analytics") return <AnalyticsScreen />;

    return <DashboardScreen />;
  };

  return (
    <div className="app">
      <Navbar />

      <div className="main-layout">
        <Sidebar activeScreen={activeScreen} setActiveScreen={setActiveScreen} />

        <main className="dashboard">
          {renderScreen()}
        </main>
      </div>
    </div>
  );
}

export default App;