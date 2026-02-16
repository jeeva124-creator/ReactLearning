import { useState, createContext } from "react";
import "./App.css";
import Content from "./component/Content";
import Header from "./component/Header";
import Footer from "./component/Footer";

export const UserContext = createContext();

function App() {
  let [user, setUser] = useState({
    uName: "Jeeva",
    age: 35,
    email: "Jeevanantham20@gmail.com",
  });

  return (
    <UserContext.Provider value={user}>
      <div className="app">
        <Header />
        <Content />
        <Footer />
      </div>
    </UserContext.Provider>
  );
}

export default App;
