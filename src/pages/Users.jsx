import React from 'react'
import { useNavigate } from 'react-router-dom'
const Users = () => {
  const navigate = useNavigate()
  const users = [
    { id: 1, name: "John Doe", email: "johndoe@gmail.com" },
    { id: 2, name: "Diya Mariya", email: "diyamariya@gmail.com" },
    { id: 3, name: "Dev Ram", email: "devram123@gmail.com" },
    { id: 4, name: "Jio John", email: "jio0987@gmail.com" },
    { id: 5, name: "Aleena Vincent", email: "aleenavin@gmail.com" },
  ]
  return (
    <div className="text-center">
      <h1 className="text-3xl font-bold mb-4 mt-5">Users List</h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3" >
        {
          users.map((user) => {
            return (
              <div key={user.id}
                onClick={() => {
                  navigate(`/users/${user.id}`)
                }}
                className="p-4 bg-gray-100 rounded shadow hover:bg-gray-200">
                <h2>{user.name}</h2>
                <p>{user.email}</p>
              </div>
            )
          })

        }

      </div>

    </div>
  )
}

export default Users;