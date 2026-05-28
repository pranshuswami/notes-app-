import { useState } from "react";


const App = () => {

  const [title, setTitle] = useState("")
  const [details, setDetails] = useState("")
  const [task, setTask] = useState([])


  const submitHandler = (e) => {
    e.preventDefault()

    const copyTask = [...task]
    copyTask.push({
      title,
      details
    })
    setTask(copyTask)
    setTitle("")
    setDetails("")
  }
  const deleteNote=(idx)=>{
    const dltTask=[...task]
    dltTask.splice(idx,1)
    setTask(dltTask)
  }
  
  return (
    <div className="h-screen lg:flex bg-black text-white ">
     <form onSubmit={(e)=>{
        submitHandler(e)
      }} className=" flex p-10 lg:w-1/2 items-start gap-4 flex-col  ">
        <h1 className="text-3xl font-bold">ADD NOTES:-</h1>
         <input type="text" placeholder="Enter notes heading" className="px-5 font-medium outline-none py-2 w-full border-2 rounded"
         value={title}
         onChange={(e) => setTitle(e.target.value)}
         />
        
         <textarea type="text" className="px-5 font-medium h-32 py-2 border-2  outline-none w-full rounded" placeholder="Enter notes content" 
         value={details}
         onChange={(e) => setDetails(e.target.value)}
         />
        
         <button className="bg-white font-medium outline-none w-full text-black px-5 py-2 rounded active:bg-gray-500 active:scale-95">Add notes</button>
            
      </form>
    <div className="   lg:w-1/2 lg:border-l-2 bg-gray-900 p-10">
    <h1 className="text-3xl font-bold">RECENT NOTES:-</h1>
     <div className="flex flex-wrap gap-5 mt-5  overflow-auto items-start justify-start h-[90%]">
      {task.map(function(elem,idx){
          return  <div key={idx} className="  flex justify-between flex-col relative h-64 w-64 rounded-2xl items-start text-black p-6   bg-cover bg-[url('https://static.vecteezy.com/system/resources/thumbnails/010/793/873/small/a-lined-note-paper-covered-with-transparent-tape-on-a-yellow-background-with-a-white-checkered-pattern-free-png.png')]">
          
             
            <h3 className="leading-tight  font-bold text-xl">{elem.title}</h3>
            <p className=" mt-2 leading-tight font-medium text-gray-500">{elem.details}</p>
            <button onClick={()=>{
              deleteNote(idx)
            }} className="cursor-pointer active:scale-95 w-full  rounded-full text-black right-5 h-2 items-center text-xs p-2 ">
            DELETE NOTE </button>
            
          </div>
      })}
      
       
     </div>
    </div>
    </div>
  )
}

export default App
