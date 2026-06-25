import { useEffect, useState } from 'react'

const UseEffectExample = () => {
const [count,setCount]=useState(0);
useEffect(()=>{
  fetch("https://jsonplaceholder.typicode.com/users")
  .then((response) => response.json())
  .then((data) => {
        console.log(data);
      })
  .catch((err)=>{
    console.log(err);
    
  })
},[])
  return (
    <>

    <div>
        
        <h1>Count {count}</h1>
        <button onClick={()=>{setCount(count+1)}}>Increase </button>
        <button onClick={()=>{setCount(count-1)}}>Decrease</button>

    </div>
    </>
  )
}
export default UseEffectExample

