import { Link } from "react-router-dom";

const Home = () => {
    return (
        <div className="text-center">
            <h1 className="text-3xl font-bold mb-4 mt-5">
                Welcome to Multi-Page React Application
            </h1>
            <p className="mb-6 text-gray-600">
                This is a React application with multiple pages.
            </p>

            <div className="flex justify-center gap-4">
                <Link to="/about" className="bg-blue-500 text-white px-4 py-2 rounded hover:bg-blue-600">
                    Go to About
                </Link>
                <Link to="/users" className="bg-green-500 text-white px-4 py-2 rounded hover:bg-green-600">
                    View Users
                </Link>
            </div>
        </div>
    );
};

export default Home;