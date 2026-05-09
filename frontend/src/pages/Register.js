import React, { useState } from "react";
import axios from "axios";
import { useNavigate, Link } from "react-router-dom";

const Register = () => {

    const navigate = useNavigate();

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        mobile: "",
        gender: "",
        password: "",
        confirmPassword: ""
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });

    };

    const handleSubmit = async (e) => {

        e.preventDefault();

        try {

            const res = await axios.post(
                "http://localhost:8000/api/auth/register",
                formData
            );

            alert(res.data.message);

            navigate("/login");

        } catch (error) {

            alert(error.response.data.message);

        }

    };

    return (

        <div className="min-h-screen flex items-center justify-center bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 p-5">

            <div className="bg-white w-full max-w-md rounded-3xl shadow-2xl p-8">

                <div className="text-center mb-8">

                    <h1 className="text-4xl font-bold text-gray-800">
                        Create Account
                    </h1>

                    <p className="text-gray-500 mt-2">
                        Register to continue
                    </p>

                </div>

                <form onSubmit={handleSubmit} className="space-y-5">

                    <div>
                        <input
                            type="text"
                            name="name"
                            placeholder="Full Name"
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-300 transition"
                        />
                    </div>

                    <div>
                        <input
                            type="email"
                            name="email"
                            placeholder="Email Address"
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-300 transition"
                        />
                    </div>

                    <div>
                        <input
                            type="text"
                            name="mobile"
                            placeholder="Mobile Number"
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-300 transition"
                        />
                    </div>

                    <div>
                        <select
                            name="gender"
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-300 transition"
                        >
                            <option value="">Select Gender</option>
                            <option value="Male">Male</option>
                            <option value="Female">Female</option>
                            <option value="Other">Other</option>
                        </select>
                    </div>

                    <div>
                        <input
                            type="password"
                            name="password"
                            placeholder="Password"
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-300 transition"
                        />
                    </div>

                    <div>
                        <input
                            type="password"
                            name="confirmPassword"
                            placeholder="Confirm Password"
                            onChange={handleChange}
                            className="w-full border border-gray-300 p-3 rounded-xl outline-none focus:border-purple-500 focus:ring-2 focus:ring-purple-300 transition"
                        />
                    </div>

                    <button
                        type="submit"
                        className="w-full bg-gradient-to-r from-purple-500 to-pink-500 text-white py-3 rounded-xl text-lg font-semibold hover:scale-105 transition duration-300 shadow-lg"
                    >
                        Register
                    </button>

                </form>

                <p className="text-center text-gray-600 mt-6">

                    Already have an account?

                    <Link
                        to="/login"
                        className="text-purple-600 font-semibold ml-2 hover:underline"
                    >
                        Login
                    </Link>

                </p>

            </div>

        </div>

    );

};

export default Register;