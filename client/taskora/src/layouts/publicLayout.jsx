import { Outlet } from "react-router-dom"
import NavBar from "../components/navbar"
import Footer from "../components/footer"

function Public_layout(){
    
    return (
        <div>
            <NavBar/>
                <Outlet/>
            <Footer/>
        </div>
        
    )

}

export default Public_layout