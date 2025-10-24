import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import { Form } from './Components/Form'
// import './App.css'
import './Styles/style.css'

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     <Form></Form>
    </>
  )
}

export default App
