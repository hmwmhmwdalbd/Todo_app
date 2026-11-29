import {Outlet} from 'react-router'
import Navbar from '../Components/Navbar'
export default function Outlet_page(){
    return(
        <div style={{width:"100%",overflowX:"hidden"}}>
            <Navbar />
            <Outlet />
        </div>
    )
}