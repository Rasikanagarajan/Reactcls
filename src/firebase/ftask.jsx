import axios from "axios";
import { useEffect, useState } from "react";
 
export default function Ftask() {
  let [name, setName] = useState("");
  let [age, setAge] = useState("");
  let [dob, setDob] = useState("");
  let [gender, setGender] = useState("");
  let [clg, setClg] = useState("");
  let [course, setCourse] = useState("");
  let [details, setDetails] = useState([]);
  let [phn,setPhone] = useState("")
  let [id, setId] = useState(null);

  useEffect(() => {
    fetchData();
  }, []);

  function submit(e) {
    e.preventDefault();
    let payload = { name, age, dob, gender, clg, course, phn };

    if (id) {
      axios
        .put(
          `https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/product/${id}.json`,
          payload
        )
        .then((res) => {
          console.log(res.data);
          alert("Data updated successfully");
          fetchData();
        })
        .catch((err) => {
          console.log(err);
        });
    } else {
      axios
        .post(
          "https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/product.json",
          payload
        )
        .then(() => {
          alert("Data posted successfully");
          fetchData();
        })
        .catch((err) => {
          console.log(err);
        });
    }

    clearForm();
  }

  function fetchData() {
    axios
      .get(
        "https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/product.json"
      )
      .then((res) => {
        if (res.data) {
          const data = Object.entries(res.data).map(([id, value]) => ({
            id,
            ...value,
          }));
          setDetails(data);
        }
      })
      .catch((err) => console.log(err));
  }

  function deleted(id) {
    axios
      .delete(
        `https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/product/${id}.json`
      )
      .then(() => {
        alert("Deleted successfully");
        fetchData();
      })
      .catch((err) => console.log(err));
  }

  function putt(user) {
    setName(user.name);
    setAge(user.age);
    setDob(user.dob);
    setGender(user.gender);
    setClg(user.clg);
    setCourse(user.course);
    setPhone(user.phn);
    setId(user.id);
  }

  function clearForm() {
    setName("");
    setAge("");
    setDob("");
    setGender("");
    setClg("");
    setCourse("");
    setPhone("");
  }

  return (
    <>
     <center>
       <form onSubmit={submit}>
        <label>Name :</label>
        <input
          type="text"
          value={name}
          onChange={(e) => setName(e.target.value)}
        />
        <br />
        <br />
        <label>Age :</label>
        <input
          type="number"
          value={age}
          onChange={(e) => setAge(e.target.value)}
        />
        <br />
        <br />
        <label>DOB :</label>
        <input
          type="date"
          value={dob}
          onChange={(e) => setDob(e.target.value)}
        />
        <br />
        <br />
        <label>College :</label>
        <input
          type="text"
          value={clg}
          onChange={(e) => setClg(e.target.value)}
        />
        <br />
        <br />
        <label>Course :</label>
        <input
          type="text"
          value={course}
          onChange={(e) => setCourse(e.target.value)}
        />
        <br />
        <br />
        <label>Phone :</label>
        <input
          type="text"
          value={phn}
          onChange={(e) => setPhone(e.target.value)}
        />
        <br />
        <br />
        <label>Gender:</label>
        <input
          type="radio"
          name="gender"
          value="Male"
          checked={gender === "Male"}
          onChange={(e) => setGender(e.target.value)}
        />{" "}
        Male
        <input
          type="radio"
          name="gender"
          value="Female"
          checked={gender === "Female"}
          onChange={(e) => setGender(e.target.value)}
        />{" "}
        Female
        <br />
        <br />
        <button type="submit">Submit</button>
      </form>

     <table border="1" cellPadding="10" style={{ marginTop: "20px" }}>
  <thead>
    <tr>
      <th>Name</th>
      <th>Age</th>
      <th>DOB</th>
      <th>Gender</th>
      <th>College</th>
      <th>Course</th>
      <th>Phone</th>
      <th>Actions</th>
    </tr>
  </thead>
  <tbody>
    {details.map((user) => (
      <tr key={user.id}>
        <td>{user.name}</td>
        <td>{user.age}</td>
        <td>{user.dob}</td>
        <td>{user.gender}</td>
        <td>{user.clg}</td>
        <td>{user.course}</td>
        <td>{user.phn}</td>
        <td>
          <button onClick={() => deleted(user.id)}>Delete</button>
          <button onClick={() => putt(user)}>Edit</button>

        </td>
      </tr>
    ))}
  </tbody>
</table>

     </center>
    </>
  );
}   