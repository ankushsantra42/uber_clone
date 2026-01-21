import React, {useState, useContext} from 'react'
import { Link, useNavigate } from 'react-router-dom'
import {captainDataContext} from "../context/captainContext";
import axios from 'axios'


function CaptainSignup() {
    const navigate = useNavigate()
    const [email, setEmail] = useState('')
    const [password, setPassword] = useState('')
    const [firstName, setFirstName] = useState('')
    const [lastName, setLastName] = useState('')
    const [vehicleColor, setVehicleColor] = useState('')
    const [vehiclePlate, setVehiclePlate] = useState('')
    const [vehicleCapacity, setVehicleCapacity] = useState('')
    const [vehicleType, setVehicleType] = useState('')


    
    
    // const BASE_URL = import.meta.env.VITE_BASE_URL
    const {captain, setCaptain} = useContext(captainDataContext)

    const submitHandler = async (e) => {
        e.preventDefault()  
        if (!email || !password || !firstName || !lastName) {
            alert('Please fill in all fields')
            return
        }

        const  captainData = {
            fullName:{
                firstName:firstName,
                lastName:lastName
            },
            email: email,
            password: password,
            vehicle:{
                color: vehicleColor,
                numberPlate: vehiclePlate,
                capacity: vehicleCapacity,
                vehicleType: vehicleType
            }
        }

        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/captain/register`, captainData)
        if (response.status === 201) {
            setCaptain(response.data.captain)
            localStorage.setItem('token', response.data.token)
            navigate("/captain-home")
        }
        //console.log('User Data:', captainData)
        setEmail('')
        setPassword('')
        setFirstName('')
        setLastName('')
        setVehicleColor('')
        setVehiclePlate('')
        setVehicleCapacity('')
        setVehicleType('')
    }


    return (
        
        <div className='p-8'>
            <div>
                <img className='w-20 ml-1 mb-5' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />

                <form className='flex flex-col' onSubmit={(e) => { submitHandler(e) }}>
                    <h3 className='text-base mb-2 font-medium'>Enter your Name</h3>
                        <div className='flex gap-2'>
                            <input 
                            value={firstName} 
                            onChange={(e) => setFirstName(e.target.value)}
                            className='bg-gray-200 border w-1/2 p-1.5 rounded  mb-3 placeholder: text-sm' required type="text" placeholder="First Name" />

                            <input
                            value={lastName} 
                            onChange={(e) => setLastName(e.target.value)}
                            className='bg-gray-200 border w-1/2 p-1.5 rounded  mb-3 placeholder: text-sm' required type="text" placeholder="Last Name" />
                        </div>

                    <h3 className='text-base mb-2 font-medium'>Enter your Email</h3>
                    <input
                        value={email} 
                        onChange={(e) => setEmail(e.target.value)}
                        className='bg-gray-200 border p-1.5 rounded w-full mb-3 placeholder: text-sm' required type="email" placeholder="email@gmail.com" />

                    <h3 className='text-base mb-2 font-medium'>Enter your Password</h3>
                    <input
                        value={password} onChange={(e) => setPassword(e.target.value)}
                        className='bg-gray-200 border p-1.5 rounded w-full mb-3 placeholder: text-sm' required type="password" placeholder="Password" />
                    <h3 className='text-base mb-2 font-medium'>Enter Vehicle Details</h3>
                    <div>
                        <div className='flex gap-2'>
                            <input type="text" placeholder="Vehicle Color" 
                            value={vehicleColor} 
                            onChange={(e) => setVehicleColor(e.target.value)} 
                            className='bg-gray-200 border p-1.5 rounded w-1/2 mt-3 placeholder: text-sm' required />

                            <input type="text" placeholder="Vehicle Plate"
                            value={vehiclePlate}
                            onChange={(e) => setVehiclePlate(e.target.value)} 
                            className='bg-gray-200 border p-1.5 rounded w-1/2 mt-3 placeholder: text-sm' required />
                        </div>

                        <div className='flex gap-2'>

                            <input type="text" placeholder="Vehicle Capacity" 
                            value={vehicleCapacity} 
                            onChange={(e) => setVehicleCapacity(e.target.value)} 
                            className='bg-gray-200 border p-1.5 w-1/2 rounded mt-3 placeholder: text-sm' required />

                            <select required
                            value={vehicleType}
                            onChange={(e) => setVehicleType(e.target.value)}
                            className='bg-gray-200 border p-1.5 w-1/2 rounded mt-3 placeholder: text-sm'>
                                
                                <option value="" disabled >Select Vehicle Type</option>
                                <option value="car">Car</option>
                                <option value="bike">Bike</option>
                                <option value="auto">Auto</option>

                            </select>
                                                    
                        </div>
                    </div>

                    <button className='text-base mt-5 border p-1.5 rounded bg-black text-white font-medium' type="submit">Create Captain Account</button>

                    <p
                        className='text-sm mt-3'>already have an account? <Link to={"/captain-login"} className='text-blue-500 cursor-pointer'>login here</Link></p>
                </form>
            </div>
            <div className='flex flex-col'>
                <Link to={"/login"}
                    className='text-base flex item-center justify-center mt-5  border p-1.5 rounded bg-black text-white font-medium'>sign in as user</Link>
            </div>
        </div>
        
    )    
}

export default CaptainSignup
