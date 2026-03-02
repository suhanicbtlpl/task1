import { Sidebar } from './components/Sidebar'
import {BrowserRouter} from "react-router-dom"
import { SidebarRoute } from './route/SidebarRoute'
function App() {
  return (
    <>
    <BrowserRouter>
    <div style={{display:"flex"}}>
      <Sidebar/>
      <SidebarRoute/> 
    </div>
    </BrowserRouter>
    </>
  )
}

export default App
