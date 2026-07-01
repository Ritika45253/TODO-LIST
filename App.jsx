import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

function App() {
  let [todolist,settodolist]=useState([])

  let saveToDoList=(event)=>{


    let toname=event.target.toname.value;
    //alert(toname)

    if(!todolist.includes(toname)){
      let finaltodolist=[...todolist,toname]
      settodolist(finaltodolist)

    }
    else{
      alert("todo already exist...")
    }
    event.preventDefault();
  }
  let list= todolist.map((value,index)=>{
    return(
              <TODOlistItems value={value}
                              key={index} indexNumber={index}
                               todolist={todolist} settodolist={settodolist}/>

    )
  })

  return (
    <>
        <div className="TODO">
           <h1>Todo list</h1>
           <form onSubmit={saveToDoList}>
            <input type="text" name="toname" /> <button>save</button>
           </form>

           <div className='outerdiv'>
            <ul>
               {list}
            </ul>
           </div>
        </div>
          
      
    </>
  )
}

export default App

function TODOlistItems({value,indexNumber,todolist,settodolist}){

  let[status , setStatus]=useState(false)
  let deleteRow=()=>{
    // alert(indexNumber)
    let finalData=todolist.filter((v,i)=>i!=indexNumber)
    // console.log(finalData)
    settodolist(finalData)
  }

  let checkStatus=()=>{
     setStatus(!status)
  }
  return(

        <li className={(status)? 'completeTodo':''} onClick={checkStatus}> {indexNumber + 1} {value} <span onClick={deleteRow}>&times;</span></li>
  )
}
