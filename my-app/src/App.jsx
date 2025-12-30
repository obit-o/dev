import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
 
function App() {
  const [color, setColor] = useState("orange")

  return (
    <div className="w-full h-screen duration-200"
      style={{backgroundColor: color}}>

      <div className="fixed flex justify-center bottom-12 inset-x-0 px-2">
        <div className="fixed flex flex-wrap justify-center gap-3 shadow-lg 
          px-3 bg-white py-2 rounded-full ">
          <button onClick={() => setColor("red")}
           className="outline-none py-1 px-4  rounded-full animate-bounce text-white shadow-lg"
          style={{
           backgroundColor:"red"
          }}>red</button>
           <button
            onClick={() => setColor("green")}
           className="outline-none py-1 px-4  rounded-full animate-spin text-white shadow-lg"
          style={{
           backgroundColor:"green"
          }}>green</button>
           <button
           onClick={() => setColor("blue")}
           
           className="outline-none py-1 px-4  rounded-full animate-ping text-white shadow-lg"
          style={{
           backgroundColor:"blue"
          }}>blue</button>
           <button 
            onClick={() => setColor("black")}
           className="outline-none py-1 px-4  rounded-full animate-pulse text-white shadow-lg"
          style={{
           backgroundColor:"black"
          }}>black</button>

        </div>
      </div>

    </div>
  )
}

export default App