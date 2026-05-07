import { useState } from 'react'
import Card1 from './card01'

import './App.css'



function App() {
  const [count, setCount] = useState(0)

  return (
    <>
   


 <Card1 channel = 'code with me' btnText="visit me" ></Card1>

<br></br>
<br></br>-


<Card1 channel ='deepak' btnText="visit me" ></Card1>
    </>
  )
}

export default App
