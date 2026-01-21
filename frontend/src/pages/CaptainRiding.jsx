import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import React from 'react'
import { Link, useLocation } from 'react-router-dom'
import FinishRide from '../component/FinishRide';
import LiveTracking from '../component/LiveTracking';

function CaptainRiding() {
    const [finishRidePannel, setFinishRidePanel] = React.useState(false);
    const finishRidePannelRef = React.useRef(null);
    const location = useLocation();
    const ride = location.state?.ride;

    useGSAP(function() {
        if (finishRidePannel) {
            gsap.to(finishRidePannelRef.current,
                {transform: 'translateY(0)', duration: 0.5, ease: 'power2.out'});

        } else {
            gsap.to(finishRidePannelRef.current, {
                transform: 'translateY(100%)', duration: 0.5, ease: 'power2.out'
            });
        }
    }, [finishRidePannel])

    return (
        <div className='h-screen'>
            
            <div className='fixed p-6 top-0 flex items-center justify-between w-screen'>
                <img className='w-16' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />
                <Link to='/captain-home' className=' h-10 w-10 bg-white flex items-center justify-center rounded-full'>
                    <i className="text-lg font-medium ri-logout-box-r-line"></i>
                </Link>
            </div>
            <div className='h-4/5'>
                <LiveTracking />
            </div>
            <div 
            onClick={() => setFinishRidePanel(true)}
            className='h-1/5 p-4 bg-yellow-200 flex justify-between relative items-center'>
                <div 
                
                className='absolute top-4 text-center w-[90%]'>
                    <i className="text-xl ri-arrow-up-wide-line"></i>
                </div>
                <h4 className='text-lg font-medium p-5'>4 km away</h4>
                <button className='bg-green-600 font-semibold text-white p-4 mx-4 text-xl rounded-lg mt-3'>Complete Ride</button>
            </div>
            <div ref={finishRidePannelRef} className='fixed z-10 h-screen w-full translate-y-full bottom-0 bg-white p-5 '>
                <FinishRide ride={ride} setFinishRidePanel={setFinishRidePanel} />
            </div>

        </div>
    )
}

export default CaptainRiding
