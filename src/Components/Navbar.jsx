import { Link } from "react-router";
import { NavLink } from "react-router";
import { useContext } from "react";
import {Taskscontext} from "../Contexts/Taskscontext";
import TasksPage from "../Pages/Addtaskspage";
function Navbar(){
   const { tasks, addTask, removeTask } = useContext(Taskscontext); 
    const totalTasks = tasks.length;
    const completedTasks = tasks.filter((task) => task.status === 'completed').length;
    const progressPercentage = totalTasks === 0 ? 0 : Math.round((completedTasks / totalTasks) * 100);
    return(
          <nav className="navbar navbar-expand-lg py-4 px-5 mb-4 fw-bold navbar-dark" style={{border:"1px solid rgb(231, 227, 227)",width:"100vw",position:"fixed",zIndex:"1000"}}>
                    <div className="container-fluid px-0">
                                        
                         <NavLink
                            className="navbar-brand d-flex align-items-center gap-2 m-0 p-0 text-dark fs-6 fw-bold"
                            to="/outlet"
                            >
                            <span className="fs-3 fw-bold" style={{ color:"#c5f626" }}>
                                <i className="bi bi-clipboard-check me-2 text-dark"></i>
                               Your list 
                            </span>
                        </NavLink>
                        <button className="navbar-toggler ms-auto" type="button" data-bs-toggle="collapse" data-bs-target="#navbarNav" aria-controls="navbarNav" aria-expanded="false" aria-label="Toggle navigation">
                            <span className="navbar-toggler-icon"></span>
                        </button>
                        

                        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
                            <ul className="navbar-nav gap-5" >
                              
                                <li className="nav-item" >
                                    <div className="mb-3">
                                <div className="d-flex justify-content-between mb-1">
                                    <span>Completed: {completedTasks} / {totalTasks} - {progressPercentage}% </span>
                                </div>
                                <div className="progress" style={{ height: "12px" }}>
                                    <div
                                    className="progress-bar"
                                    role="progressbar"
                                    style={{ width: `${progressPercentage}%`,backgroundColor:"#44772b" }}
                                    aria-valuenow={progressPercentage}
                                    aria-valuemin="0"
                                    aria-valuemax="100"
                                    ></div>
                                </div>
                                </div>
                                </li>
                               <li className="nav-item" >
                                    < NavLink className="nav-link"  to="/" end >Back to Home</ NavLink>
                                </li>
                                <li className="nav-item" >
                                    < NavLink className="nav-link"  to="/Taskspage" end >Add tasks</ NavLink>
                                </li>
                              
                                <li className="nav-item" >
                                    < NavLink className="nav-link"  to="/outlet" end >Display all</ NavLink>
                                </li>
                                <li className="nav-item">
                                <NavLink
                                    to="Todaypage"
                                   className="nav-link">Today tasks</NavLink>
                                </li>
                                    
                                <li className="nav-item">
                                    < NavLink      className="nav-link" to="completed" > Completed tasks  <i className="bi bi-check2-square me-2" text-info></i> </ NavLink>
                                </li>
                                 
                                        
                            </ul>
                        </div>

                    </div>
                </nav>
    );
}
export default Navbar;