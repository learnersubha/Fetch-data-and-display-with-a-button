import React, { useState } from 'react'

const App = () => {

  const [user, setUser] = useState([])
  const [count, setCount] = useState(1)

const getData = async()=>{
  const newData = await fetch(`https://jsonplaceholder.typicode.com/users/${count}`)
  const data = await newData.json()
  setUser(data)
}

const increment = ()=>{
  setCount(count+1)
}
 

  return (
    <div>
      <button onClick={()=>{
        getData();
        increment();
      }}>Get User</button>

      <h1>{user.name}</h1>
    </div>

  )
}

export default App
