import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import ConverterForm from "./components/ConverterForm"
import CurrencyChart from './components/CurrencyChart';
const App = () => {
  return (
    
    <Router>
    <nav>
        <ul>
          <li><Link to="/">Convertisseur</Link></li><br />
          <li><Link to="/chart">CryptoChart</Link></li>
        </ul>
      </nav>

      <Routes>
        <Route
          path="/"
          element={
            <div className="currency-converter">
              <div className="App"></div>
              <h2 className="converter-title">Convertisseur De Devises</h2>
              <ConverterForm />
            </div>
          }
        />

        <Route path="/chart" element={<CurrencyChart />} />
      </Routes>
  </Router>
    
  )
  
}

export default App;