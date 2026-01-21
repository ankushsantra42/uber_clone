import React from 'react'
import { Link } from 'react-router-dom'
import axios from 'axios'
import { useNavigate } from 'react-router-dom'

function FinishRide(props) {
    const navigate = useNavigate();

    async function endRide() {
        console.log("Ending ride with ID:", props.ride._id);
        if (!props.ride || !props.ride._id) {
            console.error("Invalid ride data:", props.ride);
            return;
        }
        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/ride/end-ride`, {
                rideId: props.ride._id
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token")}`
                }
            });
            if (response.status === 200) {
                console.log("Ride ended successfully:", response.data);
                props.setFinishRidePanel(false);
                navigate("/captain-home"); // Navigate to home or another page after ride ends
            } else {
                console.error("Failed to end ride:", error);
            }
        } catch (error) {
            console.error("Error ending ride:", error);
        }
    }

    return (
         <div>
            <h5
                onClick={() => props.setFinishRidePanel(false)}
                className='text-center absolute p-3 mb-5 top-0 w-[90%]'><i className="text-xl mb-5 font-semibold ri-arrow-down-wide-line"></i></h5>
             <h3 className='text-2xl font-semibold p-3 pt-8'>Finish the Ride</h3>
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
                   
                        <button
                            
                            onClick={() => endRide()}
                            className='flex justify-center bg-green-600 font-semibold text-white p-2 py-2 text-xl rounded-lg mt-7'>Complete Ride</button>

                         <p className='text-center'>click on complete ride if you got the payment</p>

                </div>
            </div>
        </div>
    )
}

export default FinishRide
