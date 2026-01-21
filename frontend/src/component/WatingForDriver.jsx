import React from 'react'

function WatingForDriver(props) {
    return (
        <div>
            <h5
                onClick={() => props.setWatingForDriver(false)}
                className='text-center absolute p-3 top-0 w-[90%]'><i className="text-xl font-semibold ri-arrow-down-wide-line"></i></h5>

            <h3 className='text-2xl font-semibold p-3'>Waiting for driver</h3>
            <div className='flex justify-between items-center p-3'>
                <img className='h-19' src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco/v1554506931/navigation/UberXL.png" alt="" />
                <div className='text-right'>
                    <h2 className='text-lg '>{props.ride?.captain?.fullName.firstName+" "+props.ride?.captain?.fullName.lastName || "Unknown"}</h2>
                    <h2 className='text-xl font-semibold -mt-1 -mb-1'>{props.ride?.captain?.vehicle.numberPlate}</h2>
                    <p className='text-base text-gray-600'>TATA HARRIER</p>
                    <p className='text-xl font-semibold -mt-1 -mb-1'>your OTP :<h1 className='text-xl font-semibold -mt-1 -mb-1'>{props.ride?.otp}</h1></p>
                </div>
            </div>

            <div className='flex flex-col justify-between item-center'>
                
                <div>
                    <div className='flex items-center p-3 gap-5 border-t-2 border-gray-300  mb-4'>
                        <i className="p-3 bg-gray-100 rounded-full ri-map-pin-fill"></i>
                        <div>
                            <h4 className='text-lg font-medium'>45/455A</h4>
                            <p className='text-base text-gray-600'>{props.ride?.pickupLocation || "Unknown"}</p>
                        </div>
                    </div>

                    <div className='flex items-center p-3 gap-5 border-t-2  border-gray-300 mb-4'>
                        <i className="p-3 bg-gray-100 rounded-full ri-map-pin-fill"></i>
                        <div>
                            <h4 className='text-lg font-medium'>45/455A</h4>
                            <p className='text-base text-gray-600'>{props.ride?.destinationLocation || "Unknown"}</p>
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

            </div>

        </div>
    )
}

export default WatingForDriver
