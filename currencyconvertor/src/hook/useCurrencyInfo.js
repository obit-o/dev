// import{
//     useState,
//     useEffect
// }from 'react'

// function useCurrancyinfo(currancy){
//     const [data,setData] = useState({})
//     useEffect(()=>{
//         fetch(`https://cdn.jsdelivr.net/gh/fawazahmed0/currency-api@1/latest/currencies/${currancy} .json`)
//         .then((res)=>res.json())
//         .then((info)=>setData(res[currancy]))
//         console.log(data);
//         },[currancy])
   
//     console.log(data);
//     return data
//      }

// export default useCurrancyinfo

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
