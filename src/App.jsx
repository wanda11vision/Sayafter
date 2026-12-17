import { BrowserRouter } from "react-router-dom"
import AppRoutes from "./Routes/AppRoutes"

function App() {
  return (
    <BrowserRouter basename="/SayAfter">
      <AppRoutes />
    </BrowserRouter>
  )
}

export default App