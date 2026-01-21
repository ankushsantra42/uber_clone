import React, {useContext} from 'react'
import { captainDataContext } from '../context/captainContext'

function CaptainDetails() {
    const { captain } = useContext(captainDataContext);
    return (
        <div>
            <div className='flex justify-between items-center p-3 bg-gray-100 p-3 rounded-lg mb-7 mt-3'>

                <div className='flex justify-start items-center -ml-2 gap-3 '>
                    <img className='w-20 rounded-full object-cover' src="https://wallpapers.com/images/hd/random-person-headshot-photo-png-67-9jbhdcy89ounnema.png" alt="" />
                    <h2 className='text-lg font-medium capitalize'>{captain.fullName.firstName +" " + captain.fullName.lastName}</h2>
                </div>
                <div>
                    <h4 className='text-xl font-semibold'><i className="ri-money-rupee-circle-fill"></i>299</h4>
                    <h5 className='text-base text-gray-500'>Earned</h5>
                </div>
            </div>
            <div className='flex justify-between items-center p-5 bg-gray-100 rounded-lg'>
                <div className="text-center">
                    <i className="text-3xl font-thin ri-time-fill"></i>
                    <h5 className='text-xl font-medium'>10.2</h5>
                    <p className='text-base text-gray-600'>hours online</p>
                </div>
                <div className="text-center">
                    <i className="text-3xl font-thin ri-speed-up-line"></i>
                    <h5 className='text-xl font-medium'>10.2</h5>
                    <p className='text-base text-gray-600'>hours online</p>
                </div>
                <div className="text-center">
                    <i className="text-3xl font-thin ri-booklet-fill"></i>
                    <h5 className='text-xl font-medium'>10.2</h5>
                    <p className='text-base text-gray-600'>hours online</p>
                </div>
            </div>
        </div>
    )
}

export default CaptainDetails
