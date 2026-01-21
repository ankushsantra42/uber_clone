import React from 'react'

function VeichlePannel(props) {
    return (
        <div className=''>
             <h5 
                onClick={() => props.setVeichelPannel(false)}
                className='text-center absolute p-3 top-0 w-[90%]'><i className="text-xl font-semibold ri-arrow-down-wide-line"></i></h5>
                <h3 className='text-2xl font-semibold p-3'>Choose vehicle</h3>
                <div 
                onClick={() => {props.setConfirmRide(true); 
                    props.setVehicleType('car')}}
                className='flex w-full justify-between p-3 gap-2 border-2 active:border-black rounded-lg mb-4 cursor-pointer transition-all hover:shadow-md active:scale-95'>
                    <img className='h-18 ' src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco/v1554506931/navigation/UberXL.png" alt="" />

                    <div className='flex  flex-col'>
                        <h2 className='text-semibold font-medium text-xl'>UberGo <span><i className="ri-user-3-fill"></i>4</span></h2>
                        <h4 className='text-bold font-normal'>{props.distanceTime.time} mins away</h4>
                        <p className='font-normal text-gray-600 text-sm'> Affordable, compact ride</p>
                    </div>

                    <h2 className='text-semibold font-medium text-xl'><span><i className="ri-money-rupee-circle-fill ml-2"></i></span> {props.fare.car}</h2>
                </div>

                <div 
                onClick={() => {props.setConfirmRide(true); 
                    props.setVehicleType('motorcycle')}}
                className='flex w-full justify-between p-3 gap-1.5 border-2 active:border-black rounded-lg mb-4 cursor-pointer transition-all hover:shadow-md active:scale-95'>
                    <img className='h-18 ' src="https://www.uber-assets.com/image/upload/f_auto,q_auto:eco,c_fill,w_956,h_637/v1649231091/assets/2c/7fa194-c954-49b2-9c6d-a3b8601370f5/original/Uber_Moto_Orange_312x208_pixels_Mobile.png" alt="" />

                    <div className='flex  flex-col'>
                        <h2 className='text-semibold font-medium text-xl'>Moto <span><i className="ri-user-3-fill"></i>1</span></h2>
                        <h4 className='text-bold font-normal'>{props.distanceTime.time} mins away</h4>
                        <p className='font-normal text-gray-600 text-sm'> Affordable motorcycle ride</p>
                    </div>

                    <h2 className='text-semibold -pl-1 font-medium text-xl'><span><i className="ri-money-rupee-circle-fill ml-2"></i></span> {props.fare.motorcycle}</h2>
                </div>

                <div 
                onClick={() => {props.setConfirmRide(true); 
                    props.setVehicleType('auto')}}
                className='flex w-full justify-between p-3 gap-2 border-2 active:border-black rounded-lg cursor-pointer transition-all hover:shadow-md active:scale-95'>
                    <img className='h-18 ' src="https://clipart-library.com/2023/Uber_Auto_312x208_pixels_Mobile.png" alt="" />

                    <div className='flex  flex-col'>
                        <h2 className='text-semibold font-medium text-xl'>Auto <span><i className="ri-user-3-fill"></i>3</span></h2>
                        <h4 className='text-bold font-normal'>{props.distanceTime.time} mins away</h4>
                        <p className='font-normal text-gray-600 text-sm'> Affordable auto ride</p>
                    </div>

                    <h2 className='text-semibold font-medium text-xl'><span><i className="ri-money-rupee-circle-fill ml-2"></i></span> {props.fare.auto}</h2>
                </div>
        </div>
    )
}

export default VeichlePannel
