import {useContext} from "react";
import {Taskscontext} from "../Contexts/Taskscontext";
import Displaycomponent from "../Components/Displaycomponent";
export default function Today_page(){
      const { tasks} = useContext(Taskscontext);
      const today = new Date().toISOString().split('T')[0];
      const todaytasks=(tasks||[]).filter((task)=>task.enddate===today);
    return(
      <div className='container-fluid py-4 px-5  rounded-4' style={{marginTop:"100px"}}>
        <div className="row g-3 p-3">

            {
            todaytasks&&todaytasks.length>0?(
                todaytasks.map((task,index)=>(

                    <div key={task.id ?? index} className='col-lg-4 col-md-6 col-sm-12'>
                        <Displaycomponent   taskitem={task}/>
                    </div>
                    
                )
            )):(<p className="text-muted bg-white py-4 text-center">No tasks yet</p>)
            }
        </div>
       
      </div>
    )
}