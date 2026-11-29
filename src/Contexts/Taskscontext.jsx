import {createContext,useContext,useEffect,useState} from "react";

export const Taskscontext = createContext();
const StorageKey = 'tasks';



function gettasksfromlocalstorage() {
    try{
        const tasks = localStorage.getItem(StorageKey);
        return tasks ? JSON.parse(tasks) : [];
    }
    catch(error) {
        console.error("Error reading tasks from local storage:", error);
        return [];
    }
}

function TasksProvider({children}) {
    const [tasks, setTasks] = useState(gettasksfromlocalstorage());

    const updateStatus=(taskid,newstatus)=>{
        setTasks((prevtasks)=>{
            const updated=prevtasks.map((task)=>
            task.id===taskid?{...task,status:newstatus}:task);
            return updated;
        });
    }

    useEffect(() => {
        try {
            localStorage.setItem(StorageKey, JSON.stringify(tasks));
        }
        catch(error) {
            console.error("Error saving tasks to local storage:", error);
        }
    }, [tasks]);

    function addTask(title, description,enddate) {
        const newTask = { id: Date.now(), title, description, enddate,status:'pending' };
        const updatedTasks = [...tasks, newTask];
        setTasks(updatedTasks);
      
    }

    function removeTask(id) {
        const updatedTasks = tasks.filter(task => task.id !== id);
        setTasks(updatedTasks);
    }

    return (
        <Taskscontext.Provider value={{ tasks, addTask,removeTask,gettasksfromlocalstorage ,updateStatus}}>
            {children}
        </Taskscontext.Provider>
    );
}

export default TasksProvider;