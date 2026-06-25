import React, { useState } from 'react'

function FormValidation() {
    const [email,setEmail]=useState("")
    const [password,setPassword]=useState("")
    function handleSubmit(e){
        e.preventDefault();
      if (email===""||password==="") {
        alert("Email and Password Required")
        
      }
    }
  return (
    
    <div>
        <h1>Form Vallidation</h1>
        <form>
            <input type="text" placeholder='Enter your Email' value={email}
            onChange={(e)=>setEmail(e.target.value)} />
            <input type='password' placeholder='Enter password'
            value={password}
            onChange={(e)=>setPassword(e.target.value)}/>

            <button type='submit' onClick={handleSubmit}>Submit</button>
        </form>
    </div>
  )
}

export default FormValidation