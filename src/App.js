import { createContext, useState } from "react";
import "./App.css";
import Cards from "./components/cards/cards.component";
import Controllers from "./controllers/controllers.component";
import CssContent from "./content/CSScontent.component";

export const transitionContext = createContext();
function App() {
  const [duration, setDuration] = useState(2);
  const [timing, setTiming] = useState("ease");
  return (
    <transitionContext.Provider
      value={{ duration, setDuration, timing, setTiming }}
    >
      <div className="App">
        <Cards />
        <Controllers/>
        <CssContent/>

      </div>
    </transitionContext.Provider>
  );
}

export default App;
