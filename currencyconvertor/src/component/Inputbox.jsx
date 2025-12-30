// import React,{useId} from 'react'

// function Inputbox( {
//   lebel,
//   amount,
//   onamountchange,
//     oncurrancychange,
//     currentoptions = [],
//     selectcurrancy ='USD',
//     amountDisabled = false,
//     Currancydisable = false,


//   className = '',
// }) {
//   const amountInputId = useId();
//   return (
//     <div className={`bg-white p-3 rounded-lg text-sm flex ${className}`}>
//       <div className='w-1/2'>
//         <label htmlFor={amountInputId} className="text-black/40 mb-2 inline-block">
//         {lebel}
//         </label>
//         <input
//         id={amountInputId}
//         className="outline-none w-full 
//         bg-transparent py-1.5"
//           type="number"
//           placeholder="Amount"
//           disabled={amountDisabled}
//           value={amount}
//           onChange={(e) => onamountchange && onamountchange(Number(e.target.value))}
//         />
      
//     </div>
//     <div className="w-1/2 flex flex-wrap justify-end text-right">
//       <p className="text-black/40 mb-2 w-full">Currency Type </p>
//       <select
//         className="rounded-lg px-1 py-1 bg-gray-100 cursor-pointer outline-none"
//         value={selectcurrancy}
//         onChange={(e) => oncurrancychange && oncurrancychange(e.target.value)}
//         disabled={Currancydisable}
//       >
//         {currentoptions.map((currency) => (
//           <option key={currency} value={currency}>
//             {currency}
//           </option>
//         ))}
//       </select>
//     </div>
//     </div>
//   )
// }

// export default Inputbox
import { useState, useEffect } from 'react'

function useCurrencyInfo(currency) {
  const [data, setData] = useState({})

  useEffect(() => {
    fetch(
      `https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currency}.json`
    )
      .then((res) => res.json())
      .then((info) => setData(info[currency]))
  }, [currency])

  return data
}

export default useCurrencyInfo
