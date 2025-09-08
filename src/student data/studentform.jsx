import axios from "axios";
import { useEffect, useState } from "react";

export default function StudentForm() {
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [address, setAddress] = useState("");
  const [number, setNumber] = useState("");
  const [email, setEmail] = useState("");
  const [gender, setGender] = useState("");
  const [course, setCourse] = useState("");
  const [dob, setDob] = useState("");
  const [loading, setLoading] = useState(false);
  const [users, setUsers] = useState([]);

  useEffect(() => {
    fetchData();
  }, []);

  async function fetchData() {
    try {
      const res = await axios.get(
        "https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/users.json"
      );
      const data = res.data;
      if (data) {
        const formattedUsers = Object.entries(data).map(([key, user]) => ({
          key,
          ...user,
        }));
        setUsers(formattedUsers);
      }
    } catch (error) {
      console.error("Fetch error:", error);
    }
  }

  async function handleUpload() {
    if (!name || !age || !address || !number || !email || !gender || !course || !dob) {
      alert("⚠️ Please fill in all fields.");
      return;
    }

    setLoading(true);

    const payload = {
      name,
      age,
      address,
      number,
      email,
      gender,
      course,
      dob,
    };

    try {
      const res = await axios.post(
        "https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/users.json",
        payload
      );

      const newUser = { key: res.data.name, ...payload };
      setUsers((prev) => [...prev, newUser]);

      alert("✅ Data uploaded successfully!");

      // Clear form
      setName("");
      setAge("");
      setAddress("");
      setNumber("");
      setEmail("");
      setGender("");
      setCourse("");
      setDob("");
    } catch (error) {
      console.error("Upload error:", error);
      alert("❌ Upload failed.");
    } finally {
      setLoading(false);
    }
  }

  async function handleDelete(key) {
    try {
      await axios.delete(
        `https://myfirstproject-3b1d3-default-rtdb.firebaseio.com/users/${key}.json`
      );

      setUsers((prev) => prev.filter((user) => user.key !== key));

      alert("✅ Deleted successfully!");
    } catch (err) {
      console.error("Delete error:", err);
      alert("❌ Delete failed.");
    }
  }

  return (
    <div style={{ padding: "20px", fontFamily: "Arial" }}>
      <h2>Student Details</h2>

      <label>Name:</label><br />
      <input type="text" value={name} onChange={(e) => setName(e.target.value)} /><br /><br />

      <label>Age:</label><br />
      <input type="number" value={age} onChange={(e) => setAge(e.target.value)} /><br /><br />

      <label>Address:</label><br />
      <input type="text" value={address} onChange={(e) => setAddress(e.target.value)} /><br /><br />

      <label>Phone Number:</label><br />
      <input type="tel" value={number} onChange={(e) => setNumber(e.target.value)} /><br /><br />

      <label>Email:</label><br />
      <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} /><br /><br />

      <label>Gender:</label><br />
      <input type="radio" name="gender" value="Male" onChange={(e) => setGender(e.target.value)} /> Male
      <input type="radio" name="gender" value="Female" onChange={(e) => setGender(e.target.value)} /> Female<br /><br />

      <label>Course:</label><br />
      <select value={course} onChange={(e) => setCourse(e.target.value)}>
        <option value="">--Select Course--</option>
        <option value="B.Sc">B.Sc</option>
        <option value="B.Com">B.Com</option>
        <option value="B.A">B.A</option>
        <option value="B.Tech">B.Tech</option>
      </select><br /><br />

      <label>Date of Birth:</label><br />
      <input type="date" value={dob} onChange={(e) => setDob(e.target.value)} /><br /><br />

      <button onClick={handleUpload} disabled={loading}>
        {loading ? "Submitting..." : "Submit"}
      </button>

      {users.length > 0 && (
        <div style={{ marginTop: "30px" }}>
          <h3>All Submitted Users</h3>
          <center>
            <table border="1" cellPadding="10" style={{ borderCollapse: "collapse" }}>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Age</th>
                  <th>Address</th>
                  <th>Phone</th>
                  <th>Email</th>
                  <th>Gender</th>
                  <th>Course</th>
                  <th>DOB</th>
                  <th>Actions</th>
                </tr>
              </thead>
              <tbody>
                {users.map((user) => (
                  <tr key={user.key}>
                    <td>{user.name}</td>
                    <td>{user.age}</td>
                    <td>{user.address}</td>
                    <td>{user.number}</td>
                    <td>{user.email}</td>
                    <td>{user.gender}</td>
                    <td>{user.course}</td>
                    <td>{user.dob}</td>
                    <td>
                      <button onClick={() => handleDelete(user.key)}>Delete</button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </center>
        </div>
      )}
    </div>
  );
}
