import React, { useState, useEffect } from 'react'
import { useParams, useNavigate } from 'react-router-dom'

const UserDetails = () => {
    const { id } = useParams()
    const navigate = useNavigate()
    const [user, setUser] = useState(null)

    useEffect(() => {
        const users = [
            { id: 1, name: "John Doe", email: "johndoe@gmail.com", phone: "9847252852", place: "Thrissur" },
            { id: 2, name: "Diya Mariya", email: "diyamariya@gmail.com", phone: "9975123845", place: "Kollam" },
            { id: 3, name: "Dev Ram", email: "devram123@gmail.com", phone: "7825493618", place: "Palakkad" },
            { id: 4, name: "Jio John", email: "jio0987@gmail.com", phone: "8549736102", place: "Ernakulam" },
            { id: 5, name: "Aleena Vincent", email: "aleenavin@gmail.com", phone: "7218090077", place: "Kozhikode" },
        ]
        const foundUser = users.find(u => u.id == id)
        setUser(foundUser)
    }, [id])

    if (!user) {
        return (
            <div className="text-center mt-20">
                <h2 className="text-red-500 text-xl mb-4">User Not Found</h2>
                <button onClick={() => navigate('/users')} className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600">
                    Go Back
                </button>
            </div>
        )
    }

    return (
        <div className="max-w-md mx-auto bg-gray-100 p-8 rounded shadow mt-20 text-center">
            <h1 className="text-2xl font-bold mb-4">{user.name}</h1>
            <p className="mb-2"><strong>Email:</strong> {user.email}</p>
            <p className="mb-2"><strong>Phone:</strong> {user.phone}</p>
            <p className="mb-4"><strong>Place:</strong> {user.place}</p>
            <button onClick={() => navigate('/users')} className="bg-blue-500 text-white px-6 py-3 rounded hover:bg-blue-600">
                Go Back
            </button>
        </div>
    )
}

export default UserDetails