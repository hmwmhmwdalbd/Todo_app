import {useContext} from "react";
import {Taskscontext} from "../Contexts/Taskscontext";
import Addcomponent from "../Components/addcomponent";
import Displaycomponent from "../Components/Displaycomponent";
import Outlet_page from "../pages/outlet_page";
import { NavLink } from "react-router";
function TasksPage() {   
    return (
        <>
        <Addcomponent />
       
        </>
    );
}

export default TasksPage;