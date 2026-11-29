import TODO from '../assets/todo.png'
import {useNavigate} from 'react-router'
export default function Welcome() {
    const navigate = useNavigate();
    return(
      <div className='text-center mx-auto col-9 py-3' style={{color:"#e2fe84",fontFamily:"fangsong",fontStyle:"italic",marginTop:"10px"}}>
        <h2>
          Hello to your To Do app 
        </h2>
        <p className='fs-5 fw-bold mt-5 text-white '>
        Record and organize your tasks and stay productive with ease.
        </p>
        <button onClick={() => navigate('/outlet')} className='btn col-lg-3 col-md-7 col-sm-9 mt-5 rounded-4' style={{backgroundColor:"#6e8b2a", color:"rgb(247, 243, 243)"}}>Get Started</button>
      </div>  
    )
}

