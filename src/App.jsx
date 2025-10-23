import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import Formulario from "./components/Formulario";

function App() {
  const [count, setCount] = useState(0)

  return (
    <>
      <div>
        <h1>Calculadora IMC</h1>
        <Formulario />
      </div>
    </>
  )
}

export default App
