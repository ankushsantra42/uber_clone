import React from 'react'
import { Link } from 'react-router-dom';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function ConfirmRidePopup(props) {
    const [otp, setOtp] = React.useState('');
    const navigate = useNavigate();

    const submitHandler = async (e) => {
        e.preventDefault();
        if (!otp) {
        alert("Please enter the OTP.");
        return;
    }
        const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/ride/start-ride`, {
            params: {
                rideId: props.ride._id,
                otp: otp
            },
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
        if (response.status === 200) {
            props.setConfirmRidePopupPannel(false);
            props.setRidePopupPanel(false);
            navigate("/captain-riding", { state: { ride: response.data.ride } });
            
        } else {
            console.error("Failed to confirm ride:", error);
        }
    }

    return (
         <div>
            <h5
                onClick={() => props.setConfirmRidePopupPannel(false)}
                className='text-center absolute p-3 mb-5 top-0 w-[90%]'><i className="text-xl mb-5 font-semibold ri-arrow-down-wide-line"></i></h5>
             <h3 className='text-2xl font-semibold p-3 pt-8'>Confirm available Ride</h3>
             <div className='flex justify-between items-center p-3'>
                <div className='flex justify-between items-center gap-3'>
                    <img className='w-18 -ml-2 rounded-full' src="https://th.bing.com/th/id/OIP.BWfvtZ91HgsxN7EPQEoa0gHaHa?rs=1&pid=ImgDetMain" alt="" />
                    <h5 className='text-xl font-medium'>{props.ride?.userId?.fullName.firstName+" "+props.ride?.userId?.fullName.lastName || "Unknown"}</h5>
                </div>
                <h5 className='text-lg font-medium'>{props.ride?.distance || 0} km</h5>
             </div>
            <div className='flex flex-col justify-between item-center'>
                
                <div>
                    <div className='flex items-center p-3 gap-5 border-t-2 border-gray-300  mb-4'>
                        <i className="p-3 bg-gray-100 rounded-full ri-map-pin-fill"></i>
                        <div>
                            <h4 className='text-lg font-medium'>{props.ride?.pickupLocation || "Unknown"}</h4>
                            <p className='text-base text-gray-600'>sealdah railway station</p>
                        </div>
                    </div>

                    <div className='flex items-center p-3 gap-5 border-t-2  border-gray-300 mb-4'>
                        <i className="p-3 bg-gray-100 rounded-full ri-map-pin-fill"></i>
                        <div>
                            <h4 className='text-lg font-medium'>{props.ride?.destinationLocation || "Unknown"}</h4>
                            <p className='text-base text-gray-600'>sealdah railway station</p>
                        </div>
                    </div>

                    <div className='flex items-center p-3 gap-5 border-t-2 border-gray-300 mb-4'>
                    <i className="p-3 bg-gray-100 rounded-full ri-secure-payment-line"></i>
                        <div>
                            <h4 className='text-lg font-medium'><i className="ri-money-rupee-circle-fill"></i> {props.ride?.fare || 0}</h4>
                            <p className='text-base text-gray-600'>cash</p>
                        </div>
                        
                    </div>


                </div>
                <div className='mt-5'>
                   <form onSubmit={(e) => submitHandler(e)} >
                    <input 
                    value={otp}
                    onChange={(e) => setOtp(e.target.value)}
                    className='border p-3 pl-5 mt-4 w-full font-mono rounded-lg placeholder:text-xl'
                    type="text" placeholder='Enter the otp' />
                        <button type='submit'
                            className='flex justify-center bg-green-600 font-semibold text-white p-2 py-2 text-xl rounded-lg mt-7'>Confirm</button>
                        <button
                            onClick={() => props.setConfirmRidePopupPannel(false)} type='submit'
                            className='bg-gray-300 font-semibold text-gray-700 p-2 text-xl rounded-lg mt-6'>Cancel</button>
                   </form>
                </div>
            </div>
        </div>
    )
}

export default ConfirmRidePopup;
