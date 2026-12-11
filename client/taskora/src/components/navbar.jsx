import { Link } from "react-router-dom";
function NavBar(){
    return (
        
        <nav className="mx-auto flex flex-row justify-between px-40 py-3 my-3  w-[95%] border rounded-4xl ">
            <div className="logo "> TaskAora</div>
            <div className="routes flex flex-row gap-10">
                <Link to="/" className="Button " >Home</Link>
                <Link to="/Jobs" className="" >Jobs</Link>
                <Link to="/Profiles" className="" >Profile</Link>
                <Link to="/CreateJob" className="" >Create Jobs</Link>
            </div>
        </nav>

    )
}
export default NavBar;