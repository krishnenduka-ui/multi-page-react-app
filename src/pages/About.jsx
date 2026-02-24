import { Link } from "react-router-dom"

const About = () => {
  return (
    <div className="text-center">
        <h1 className="text-3xl font-bold mb-4 mt-5">About this App</h1>
        <p className="mb-6 text-gray-600">
            The application demonstrates React Router functionality including navigation between pages, parameterized routes, and basic UI elements.
        </p>
        <Link to={"/"} className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
            Go to Home
        </Link>
        
    </div>
  )
}

export default About