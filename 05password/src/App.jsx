import { useCallback, useState, useRef } from 'react'

import './App.css'

function App() {

  const [length, setLength] = useState(8)
  const [numberAllowed, setNumberAllowed] = useState(false)
  const [charAllowed, setCharAllowed] = useState(false)
  const [Password, setPassword] = useState("")


  // ref hook to generate password
  const passwordRef = useRef(null)  




  const passwordGenrater = useCallback(() => {
    let pass=""
    let str ="abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
    if(numberAllowed) str +="0123456789"
    if(charAllowed) str +="!@#$%^&*()_+{}|:<>?-=[];',./`~"

    for (let i=0; i<length; i++){
      let char = Math.floor(Math.random() * str.length)
      pass += str.charAt(char)
    }

    setPassword(pass)
  }, [length, numberAllowed, charAllowed , setPassword])
  

  const copyToClipboard = useCallback(() => {
    passwordRef.current?.select()
    window.navigator.clipboard.writeText(Password)
  }, [Password])
  return (
    <>
      <div className='w-full  max-w-md mx-auto pb-2.5 shadow-md rounded-lg px-4 my-8 text-orange-500
      bg-gray-700'>
        <h1 className='text-2xl font-bold text-center text-white py-4'>Password Generator</h1>
        <div className='flex shadow rounded-lg  p-2 overflow-hidden mb-4 bg-white'>
          <input type="text" 
          value={Password}
          className='outline-none w-full py-1 px-3'
          placeholder='password'
          readOnly 
          ref={passwordRef}
          />
            <button onClick={copyToClipboard} className='bg-amber-600 text-white px-3 py-1 rounded-lg'>
            Copy
          </button>
          
        </div>
         <div className='flex text-sm gap-x-2'>
          <div className='flex items-center gap-x-1'>
            <input
              type="range"
              min={4}
              max={20}
              value={length}
              className='cursor-pointer'
              onChange={(e) => setLength(Number(e.target.value))}
            />
            <label className='text-white'>Length: {length}</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              id='numberInput'
              onChange={()=>
              {
                setNumberAllowed((prev) => !prev)
              }}
            />
            <label htmlFor='numberInput' className='text-white'>Numbers</label>
          </div>
          <div className='flex items-center gap-x-1'>
            <input
              type="checkbox"
              id='charInput'
              onChange={()=>
              {
                setCharAllowed((prev) => !prev)
              }}
            />
            <label htmlFor='charInput' className='text-white'>Characters</label>
          </div>
        </div>
      </div>
      <button onClick={passwordGenrater} className='outline-none 
       bg-green-600  text-white px-3 py-2 rounded-lg w-full
        mt-4'>
        Generate Password
        </button>
    </>
  )
}


export default App



// import { useCallback, useState, useEffect, useRef } from 'react'
// import './App.css'

// function App() {

//   const [length, setLength] = useState(8)
//   const [numberAllowed, setNumberAllowed] = useState(false)
//   const [charAllowed, setCharAllowed] = useState(false)
//   const [password, setPassword] = useState("")
//   const [copied, setCopied] = useState(false)
//   const [toast, setToast] = useState("")
//   const passwordRef = useRef(null)

//   // Generate Password
//   const passwordGenerator = useCallback(() => {
//     let pass = ""
//     let str = "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ"
//     if (numberAllowed) str += "0123456789"
//     if (charAllowed) str += "!@#$%^&*()_+{}|:<>?-=[];',./`~"

//     for (let i = 0; i < length; i++) {
//       const index = Math.floor(Math.random() * str.length)
//       pass += str[index]
//     }

//     setPassword(pass)
//     showToast("Password Generated!")
//   }, [length, numberAllowed, charAllowed])

//   // Auto-generate when inputs change
//   useEffect(() => {
//     passwordGenerator()
//   }, [length, numberAllowed, charAllowed])

//   // Copy Password
//   const copyToClipboard = () => {
//     passwordRef.current?.select()
//     window.navigator.clipboard.writeText(password)
//     setCopied(true)
//     showToast("Copied!")
//     setTimeout(() => setCopied(false), 2000)
//   }

//   // Toast popup
//   const showToast = (msg) => {
//     setToast(msg)
//     setTimeout(() => setToast(""), 2000)
//   }

//   // Strength Indicator
//   const getStrength = () => {
//     let score = 0
//     if (length >= 8) score++
//     if (length >= 12) score++
//     if (numberAllowed) score++
//     if (charAllowed) score++

//     switch (score) {
//       case 0: return { label: "Weak", color: "bg-red-500", width: "w-1/4" }
//       case 1: return { label: "Weak", color: "bg-red-500", width: "w-1/4" }
//       case 2: return { label: "Medium", color: "bg-yellow-500", width: "w-2/4" }
//       case 3: return { label: "Strong", color: "bg-green-500", width: "w-3/4" }
//       case 4: return { label: "Very Strong", color: "bg-blue-500", width: "w-full" }
//       default: return { label: "", color: "", width: "w-0" }
//     }
//   }

//   const strength = getStrength()

//   return (
//     <div className="p-5 max-w-md mx-auto mt-10 bg-gray-800 text-white rounded-xl shadow-lg">

//       {/* Toast */}
//       {toast && (
//         <div className="fixed top-5 right-5 bg-green-600 text-white px-4 py-2 rounded-lg shadow-lg">
//           {toast}
//         </div>
//       )}

//       <h1 className="text-3xl font-bold text-center mb-6">Password Generator</h1>

//       {/* Output Box */}
//       <div className="flex bg-white text-black rounded-lg overflow-hidden shadow mb-4">
//         <input
//           type="text"
//           value={password}
//           ref={passwordRef}
//           readOnly
//           className="w-full p-3 outline-none"
//         />
//         <button
//           onClick={copyToClipboard}
//           className="bg-blue-600 text-white px-4 hover:bg-blue-700"
//         >
//           Copy
//         </button>
//       </div>

//       {/* Strength Bar */}
//       <div className="mb-4">
//         <p className="text-sm mb-1">Strength: {strength.label}</p>
//         <div className="w-full h-2 bg-gray-600 rounded-full">
//           <div className={`h-2 rounded-full ${strength.color} ${strength.width}`}></div>
//         </div>
//       </div>

//       {/* Controls */}
//       <div className="space-y-4">

//         <div className="flex items-center justify-between">
//           <label>Length: {length}</label>
//           <input
//             type="range"
//             min={4}
//             max={20}
//             value={length}
//             className="cursor-pointer"
//             onChange={(e) => setLength(Number(e.target.value))}
//           />
//         </div>

//         <div className="flex items-center gap-2">
//           <input type="checkbox" onChange={() => setNumberAllowed(prev => !prev)} />
//           <label>Include Numbers</label>
//         </div>
        
//         <div className="flex items-center gap-2">
//           <input type="checkbox" onChange={() => setCharAllowed(prev => !prev)} />
//           <label>Include Special Characters</label>
//         </div>

//       </div>

//     </div>
//   )
// }

// export default App
