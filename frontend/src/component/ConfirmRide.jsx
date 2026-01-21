import React from 'react'

function ConfirmRide(props) {
    return (
        
        <div>
            <h5
                onClick={() => props.setConfirmRide(false)}
                className='text-center absolute p-3 pb-3 top-2 w-[90%]'><i className="text-xl font-semibold ri-arrow-down-wide-line"></i></h5>
            <h3 className='text-2xl font-semibold pt-3 mt-3 p-3'>Confirm your ride</h3>
            <div className='flex flex-col justify-between item-center'>
                <img src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco/v1554506931/navigation/UberXL.png" alt="" />
                <div>
                    <div className='flex items-center p-3 gap-5 border-t-2 border-gray-300  mb-4'>
                        <i className="p-3 bg-gray-100 rounded-full ri-map-pin-fill"></i>
                        <div>
                            <h4 className='text-lg font-medium'>45/455A</h4>
                            <p className='text-base text-gray-600'>{props.pickup}</p>
                        </div>
                    </div>

                    <div className='flex items-center p-3 gap-5 border-t-2  border-gray-300 mb-4'>
                        <i className="p-3 bg-gray-100 rounded-full ri-map-pin-fill"></i>
                        <div>
                            <h4 className='text-lg font-medium'>45/455A</h4>
                            <p className='text-base text-gray-600'>{props.dropoff}</p>
                        </div>
                    </div>

                    <div className='flex items-center p-3 gap-5 border-t-2 border-gray-300 mb-4'>
                    <i className="p-3 bg-gray-100 rounded-full ri-secure-payment-line"></i>
                        <div>
                            <h4 className='text-lg font-medium'><i className="ri-money-rupee-circle-fill"></i> {props.fare[props.vehicleType]}</h4>
                            <p className='text-base text-gray-600'>cash</p>
                        </div>
                        
                    </div>


                </div>
                <button 
                onClick={() => { props.setLookingForDriver(true); 
                    props.setConfirmRide(false); 
                    props.createRide();
                }}
                
                className='bg-green-600 font-semibold text-white p-2 text-xl rounded-lg mt-3'>Confirm</button>
            </div>
            
        </div>
    )
}

export default ConfirmRide
