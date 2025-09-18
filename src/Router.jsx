import { Link } from 'react-router-dom'

export default function Tasky() {
  return (
    <>
      <h1>Rasika</h1>
      <ul>
        <li>
          <Link to="/Ftask">
            <button>Ftask Page</button>
          </Link>
        </li>
        <li>
          <Link to="/StudentForm">
            <button>Student Form</button>
          </Link>
        </li>
        <li>
          <Link to="/Form">
            <button>Crud Page</button>
          </Link>
        </li>
      </ul>
    </>
  )
}
