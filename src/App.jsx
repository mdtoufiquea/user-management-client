
import { Suspense } from 'react'
import './App.css'
import Users from './Components/Users'

const usersPromise = fetch('http://localhost:3000/users').then(res => res.json())



function App() {
  

  return (
    <>
      
      <h1>user management application</h1>
      <Suspense fallback = {<p>loading...</p>}>
        <Users  usersPromise={usersPromise}></Users>
      </Suspense>
    </>
  )
}

export default App
