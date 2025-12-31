import React from 'react'
import { useState} from 'react'

function App() {

  const[title,settitle] = useState('')

  const[des,setdes] = useState('')

  const[task,settask]=useState([])

    const Sethandler = (e) =>{
      e.preventDefault()
      console.log(title);
      console.log(des);

      const copytask =[...task]

      copytask.push({title, des})
      settask(copytask)

      setdes('')
      settitle('')
    }

  function deletenote (idx){
    const copytask =[...task]

    copytask.splice(idx,1)

    settask(copytask)

  }  


  return (
    <div className='bg-gray-200 flex flex-col text-white w-full h-full'>
  
        <form 
        onSubmit={(e)=>{
          Sethandler(e)
        }} 
        className='bg-black flex flex-col gap-4 p-15'>
           <h1 className='font-bold text-5xl p-5'>Create Note</h1>


          <input 
          type="text" 
          placeholder='Title' 
          className='w-full bg-gray-700 p-4 text-2xl font-bold h-30 rounded-2xl outline-none'
          value={title}
          onChange={(e) =>{
            settitle(e.target.value)
          }}
          />

          <textarea 
          name="text" id="" 
          placeholder='Enter in Detailed' 
          className='w-full bg-gray-700 h-40 p-5 text-lg rounded-2xl outline-none'
          value={des}
          onChange={(e) =>{
            setdes(e.target.value);
            
          }}
          ></textarea>

          <button 
          className='bg-gray-500 active:scale-95 cursor-pointer rounded-2xl p-5 text-lg font-bold'>Add Note</button>

        </form>


      <div className='bg-black p-15'>
        <h1 className='font-bold text-white text-5xl p-5'>Recent Notes</h1>
        <div className='flex flex-wrap gap-5 p-5 '>
          {task.map(function(elem,idx){

            return <div key={idx} className="bg-white w-50 h-70 p-5 rounded-2xl flex flex-col justify-between">
              <div>
              <p className='text-black font-bold pb-5 text-lg leading-tight'>{elem.title}</p>
              <p className='leading-normal text-lg text-gray-500'>{elem.des}</p></div>
              <button
                onClick={()=>{
                  deletenote(idx)
                }}
               className='bg-red-300 pd-2 active:scale-95 rounded-2xl text-black cursor-pointer text-lg w-20 h-auto'>Delete</button>
              </div>
            
          })}
      </div>
      
      </div>
      
    </div>
  )
}

export default App
