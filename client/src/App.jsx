import {BrowserRouter, Routes, Route} from "react-router-dom"
import Ports from "./ports"
import Update from "./update"
import Add from "./add"
import  "./style.css"

function App() {

  return (
    <div  className="app">
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Ports/>}/>
          <Route path="/add" element={<Add/>}/>
          <Route path="/update/:id" element={<Update/>}/>
        </Routes>
      </BrowserRouter>

    </div>
  )
}

export default App