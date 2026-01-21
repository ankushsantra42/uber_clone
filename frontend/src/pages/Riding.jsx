import React, {useContext} from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { SocketContext } from '../context/SocketContext';
import LiveTracking from '../component/LiveTracking';


function Riding() {
    const location = useLocation();
    const ride = location.state?.ride;
    const { socket, receiveMessage } = useContext(SocketContext);
    const navigate = useNavigate();

    receiveMessage("rideEnded", (data) => {
        console.log("End Ride Data:", data);
        navigate("/home"); // Navigate to home or another page after ride ends
        // Handle the end ride data here, e.g., navigate to a different page or show a notification
    });

    return (

        <div className='h-screen overflow-hidden relative'>
            <Link to={"/Home"} className='w-10 h-10 rounded-full fixed bg-white flex items-center justify-center top-3 right-3'><i className="text-lg font-medium ri-home-5-line"></i></Link>

            <div className='h-[45%] relative'>
                <LiveTracking />
            </div>
            <div className='h-[55%] p-4 relative'>
            <div className='flex justify-between items-center p-3'>
                <img className='h-19' src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco/v1554506931/navigation/UberXL.png" alt="" />
                <div className='text-right'>
                    <h2 className='text-lg '>{ride?.userId?.fullName.firstName+" "+ride?.userId?.fullName.lastName || "Unknown"}</h2>
                    <h2 className='text-xl font-semibold -mt-1 -mb-1'>{ride?.captain?.vehicle.numberPlate}</h2>
                    <p className='text-base text-gray-600'>TATA HARRIER</p>
                </div>
            </div>

            <div className='flex flex-col justify-between item-center'>
                
                <div>
                    
                    <div className='flex items-center p-3 gap-5 border-t-2  border-gray-300 mb-4'>
                        <i className="p-3 bg-gray-100 rounded-full ri-map-pin-fill"></i>
                        <div>
                            <h4 className='text-lg font-medium'>{ride?.pickupLocation || "Unknown"}</h4>
                            <p className='text-base text-gray-600'>sealdah railway station</p>
                        </div>
                    </div>

                    <div className='flex items-center p-3 gap-5 border-t-2  border-gray-300 mb-4'>
                        <i className="p-3 bg-gray-100 rounded-full ri-map-pin-fill"></i>
                        <div>
                            <h4 className='text-lg font-medium'>{ride?.destinationLocation || "Unknown"}</h4>
                            <p className='text-base text-gray-600'>sealdah railway station</p>
                        </div>
                    </div>

                    <div className='flex items-center p-3 gap-5 border-t-2 border-gray-300 mb-4'>
                        <i className="p-3 bg-gray-100 rounded-full ri-secure-payment-line"></i>
                        <div>
                            <h4 className='text-lg font-medium'><i className="ri-money-rupee-circle-fill"></i> {ride?.fare || 0}</h4>
                            <p className='text-base text-gray-600'>cash</p>
                        </div>

                    </div>


                </div>

            </div >
                <button className='bg-green-600 w-full font-semibold text-white p-2 pb-4 text-xl rounded-lg mt-3'>Make a payment</button>
            </div>
        </div>
    )
}

export default Riding
