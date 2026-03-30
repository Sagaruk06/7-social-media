import { Outlet } from "react-router-dom";
import Header from "./components/Header";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";
import PostListProvider from "./store/post-list-store";
import "./App.css";

function App() {
  return (
    <PostListProvider>
      <Header />

      <div className="app-container">
        <Sidebar />
        <div className="content">
          <Outlet />
        </div>
      </div>

      <Footer />
    </PostListProvider>
  );
}

export default App;
