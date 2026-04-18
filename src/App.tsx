import {BrowserRouter , Routes , Route} from "react-router-dom"
import Login from "./pages/Login"
import Layout from "./pages/layout"
import Feed from "./pages/feed"
import Exploredata from "./pages/Exploredata"
import Messages from "./pages/Messages"
export default function App () {


  return(

  
  <BrowserRouter>
  <Routes>

    <Route path="/login" element={<Login/>}/>
     <Route path="/" element={<Layout/>}>
     <Route path="/feed" element={<Feed/>}/>
     <Route path="/explore"element={<Exploredata/>}/>
          <Route path="/messages"element={<Messages/>}/>

    </Route>


  </Routes>
  </BrowserRouter>
  )
}