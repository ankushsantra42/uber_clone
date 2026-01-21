import React from 'react'

function RidePopup(props) {
    return (
        <div>
            <h5
                onClick={() => props.setRidePopupPanel(false)}
                className='text-center absolute p-3 mb-5 top-0 w-[90%]'><i className="text-xl mb-5 font-semibold ri-arrow-down-wide-line"></i></h5>
             <h3 className='text-2xl font-semibold p-3 pt-8'>New ride available</h3>
             <div className='flex justify-between items-center p-3'>
                <div className='flex justify-between items-center gap-3'>
                    <img className='w-18 -ml-2 rounded-full' src="https://th.bing.com/th/id/OIP.BWfvtZ91HgsxN7EPQEoa0gHaHa?rs=1&pid=ImgDetMain" alt="" />
                    <h5 className='text-xl font-medium'>{props.ride?.userId.fullName.firstName + " " + props.ride?.userId.fullName.lastName}</h5>
                </div>
                <h5 className='text-lg font-medium'>{props.ride?.distance} km</h5>
             </div>
            <div className='flex flex-col justify-between item-center'>
                
                <div>
                    <div className='flex items-center p-3 gap-5 border-t-2 border-gray-300  mb-4'>
                        <i className="p-3 bg-gray-100 rounded-full ri-map-pin-fill"></i>
                        <div>
                            <h4 className='text-lg font-medium'>45/455A</h4>
                            <p className='text-base text-gray-600'>{props.ride?.pickupLocation}</p>
                        </div>
                    </div>

                    <div className='flex items-center p-3 gap-5 border-t-2  border-gray-300 mb-4'>
                        <i className="p-3 bg-gray-100 rounded-full ri-map-pin-fill"></i>
                        <div>
                            <h4 className='text-lg font-medium'>45/455A</h4>
                            <p className='text-base text-gray-600'>{props.ride?.destinationLocation}</p>
                        </div>
                    </div>

                    <div className='flex items-center p-3 gap-5 border-t-2 border-gray-300 mb-4'>
                    <i className="p-3 bg-gray-100 rounded-full ri-secure-payment-line"></i>
                        <div>
                            <h4 className='text-lg font-medium'><i className="ri-money-rupee-circle-fill"></i> 1{props.ride?.fare}</h4>
                            <p className='text-base text-gray-600'>cash</p>
                        </div>
                        
                    </div>


                </div>
                <button
                onClick={() => { props.setConfirmRidePopupPannel(true); 
                    props.setRidePopupPanel(false);
                    props.confirmRide();
                 }} 
                className='bg-green-600 font-semibold text-white p-2 text-xl rounded-lg mt-3'>Accept</button>
                <button 
                onClick={() => props.setRidePopupPanel(false)}
                className='bg-gray-300 font-semibold text-gray-700 p-2 text-xl rounded-lg mt-6'>Ignore</button>
            </div>
        </div>
    )
}

export default RidePopup
