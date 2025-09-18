import axios from "axios"
import { useEffect, useState } from "react"

export default function Form(){

    let [name,setName] = useState("")
    let [age,setAge] = useState("")
    let [location,setLocation] = useState("")
    let [phone,setPhone] = useState("")
    let [details,setdetails] = useState([])
    let [id,setId]=useState(null)

    function submit(e){
        e.preventDefault()
        let payload = {name, age, location, phone};
        if(id){
        axios.put(`https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/product/${id}.json`,payload).then((res)=>{
            console.log(res.data)
            alert("data put")
            fetchdetails()
        }).catch((err)=>{
            console.log(err)
        })
        }
        else{
       axios.post("https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/product.json",
        payload).then(()=>{
        alert("post successfully")
        console.log(submit)
        clearform()
        fetchdetails()
       })
        }

    }
       function clearform(){
        setName("")
        setAge("") 
        setLocation("")
        setPhone("")
        
       }

       function fetchdetails(){
            axios.get("https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/product.json")
            .then((task) => {
                if(task.data){
                    const data = Object.entries(task.data).map(([id, value]) =>({
                        id,...value
                    }))
                    setdetails(data)
                }
            }        
        )
       }
       function deleted(id){
        axios.delete(`https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/product/${id}.json`)
        .then(()=>{
            alert("deleted successfully")
            fetchdetails()
        })

       }

       useEffect(()=> {
        fetchdetails()   
       },[])


       function putted(person){
        setAge(person.age)
        setName(person.name)
        setLocation(person.location)
        setPhone(person.phone)
        setId(person.id)
       }
    
    
    return(
        <>
        <form action="">
            <label>Name:</label>
            <input type="text" value={name} onChange={(e) => setName(e.target.value)} /><br/><br/>
            <label>Age:</label>
            <input type="number" value={age} onChange={(e) => setAge(e.target.value)} /><br/><br/>
            <label>Location:</label>
            <input type="text" value={location} onChange={(e) => setLocation(e.target.value)} /><br/><br/>
            <label>Phone:</label>
            <input type="text" value={phone} onChange={(e) => setPhone(e.target.value)} /><br/><br/>

            <button onClick={submit}>submit</button>
        </form>
          <h1>data</h1>

          {details.map((person)=>(

            <li key={person.id}>
                <p>{person.name}</p>
                <p>{person.age}</p>
                <p>{person.location}</p>
                <p>{person.phone}</p>
                <button onClick={() => deleted(person.id)}>Delete</button>
                <button onClick={()=> putted(person)}>Edit</button>

            </li>
            
          ))}
          
        </>
    )
}