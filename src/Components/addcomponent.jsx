 import {useContext,useState} from "react";
 import {Taskscontext} from "../Contexts/Taskscontext";
 import { NavLink } from "react-router";
export default function Addcomponent() {
 
    
     const today = new Date().toISOString().split('T')[0];

    const { tasks, addTask, removeTask } = useContext(Taskscontext); 
    const [title, setTitle] = useState('');
    const [description, setDescription] = useState('');
    const [enddate, setEnddate] = useState(today);
console.log(tasks.enddate);
    function handleSubmit(event) {
        event.preventDefault();
        if (title.trim() === '' || description.trim() === '' || enddate.trim() === '') {
            alert('Please fill in all fields.');
            return;
        }
        if(enddate<today){
            setEnddate(today);
            addTask(title,description,today);
            console.log("less");
        }
        else{
            addTask(title, description, enddate );
        }
        setTitle('');
        setDescription('');
        setEnddate(today);
    }

    return (
        <div className='text-center pt-4 px-4' style={{fontFamily:"fangsong",fontStyle:"italic",color:"#e2fe84"}}>
            <h2>
                ADD Your Tasks
            </h2>
        <div className='addcomp pt-4 pb-4 mt-5 px-5 col-lg-4 col-md-7 col-sm-10' style={{margin:"auto",textAlign:"center"}}>
        <form className='row g-5' onSubmit={handleSubmit}>
            <input
                className='col-12'
                type="text"
                placeholder="Title" 
                value={title}
                onChange={(e) => setTitle(e.target.value)}
            />
            <textarea
                className='col-12'
                placeholder="Description"
                value={description}
                onChange={(e) => setDescription(e.target.value)}
            />
            <input
                className='col-12'
                type="date"
                min={today}
                value={enddate}
                onChange={(e) => {
                     setEnddate(e.target.value)}}
                 onBlur={(e) => {
                    const selecteddate=e.target.value;
                    if(!selecteddate){
                        setEnddate("");
                        return;
                    }
                    if(selecteddate<today){
                        setEnddate(today);
                        return;
                    }}}
                     />
                     <div className="d-flex flex-row justify-content-between align-items-end ">
                          <button type="submit" className=' col-lg-3 col-md-7 col-sm-9 rounded-circle d-flex align-items-center justify-content-center fs-3 ' style={{position:"relative",left:"50%",transform:"translateX(-50%)",width:"45px",height:"45px",backgroundColor:"#b4eb2a"}}>+</button>
                        <NavLink to='/outlet'>
                        <button className="Display_button rounded-pill w-auto px-2 py-1" style={{position:"relative",left:"40%",backgroundColor:"#b8e36f"}}>See tasks</button>
                        </NavLink>
                     </div>
          
            
        </form>
        </div>
        </div>
      );
  }
  

