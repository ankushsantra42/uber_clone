import React from 'react'

function LookingForDriver(props) {
    return (
        <div>
            <h5
                onClick={() => props.setLookingForDriver(false)}
                className='text-center absolute p-3 top-2 w-[90%]'><i className="text-xl font-semibold ri-arrow-down-wide-line"></i></h5>

            <h3 className='text-2xl font-semibold p-3'>Looking for a driver</h3>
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

            </div>

        </div>
    )
}

export default LookingForDriver
