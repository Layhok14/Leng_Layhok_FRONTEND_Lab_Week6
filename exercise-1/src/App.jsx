import Header from "./components/Header.jsx"
import Main_Content from "./components/Scores.jsx"
import { HTML_RESULTS } from "./data.js";

function App() {
  return (
    <div>
      <Header />
      
      <Main_Content courseName="HTML" HTML_RESULTS={HTML_RESULTS} />
    </div>
  );
}

export default App;
