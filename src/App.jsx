import { useState } from 'react'
  import './App.css'
import Simpleform from './student data/studentform'
import StudentForm from './student data/studentform'
import Crud from './firebase/firebase'
import Ftask from './firebase/ftask'
import Tasky from './Router'
import { Route, Routes } from 'react-router-dom'




function App() {
  const [count, setCount] = useState(0)

  return (
    <>
     {/* <StudentForm/> */}
     {/* <Crud/> */}
     {/* <Toastify/> */}
     {/* <Ftask/> */}
  <Routes index element={<Tasky/>}>
        <Route path="/Ftask" element={<Ftask/>} />
        <Route path="/StudentForm" element={<StudentForm/>} />
        <Route path="/Form" element={<Form/>} />
      </Routes>
    </>
  )
}

export default App
