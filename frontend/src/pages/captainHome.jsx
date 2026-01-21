import React, {use, useContext, useEffect} from 'react'
import {useGSAP} from '@gsap/react';
import gsap from 'gsap';
import { Link } from 'react-router-dom'
import CaptainDetails from '../component/CaptainDetails'
import RidePopup from '../component/RidePopup'
import ConfirmRidePopup from '../component/ConfirmRidePopup'
import {captainDataContext} from '../context/captainContext'
import {SocketContext} from '../context/SocketContext'
import axios from 'axios';
import LiveTracking from '../component/LiveTracking';

function CaptainHome() {
    const [ridePopupPanel, setRidePopupPanel] = React.useState(false);
    const ridePopupPanelRef = React.useRef(null);
    const [ConfirmRidePopupPannel, setConfirmRidePopupPannel] = React.useState(false);
    const ConfirmRidePopupPannelRef = React.useRef(null);
    const {captain} = useContext(captainDataContext);
    const {socket, sendMessage, receiveMessage} = useContext(SocketContext);
    const [ride, setRide] = React.useState(null);

    useEffect(() => {
   
    sendMessage("join", { userId: captain._id, userType:"captain" });

   const updateLocation = () => {
    if (navigator.geolocation) {
        navigator.geolocation.getCurrentPosition(
            (position) => {
                const { latitude, longitude } = position.coords;
                console.log("Current location of user:", captain._id, latitude, longitude);
                sendMessage("updateLocationCaptain", { userId: captain._id, location: { latitude, longitude } });
            },
            (error) => {
                console.error("Geolocation error:", error);
            }
        );
    } else {
        console.error("Geolocation not supported");
    }
    };

    const intervalId = setInterval(updateLocation, 70000);
    updateLocation(); // Call it immediately to get the initial location

    // return () => clearInterval(intervalId);


    receiveMessage("rideRequest", (data) => {
        console.log("Ride request received:", data);
        setRide(data);
        setRidePopupPanel(true);
        // setConfirmRidePopupPannel(true);
    });

    }, [socket, captain]);

   
    async function confirmRide() {
        if (!ride) {
            console.error("No ride information available");
            return;
        }

        try {
            const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/ride/confirm-ride`, {
                rideId: ride._id,
                captainId: captain._id
            }, {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });

            setRidePopupPanel(false);
            setConfirmRidePopupPannel(true);

            // if (!response.ok) {
            //     throw new Error("Failed to confirm ride");
            // }

            // const data = await response.json();
            // console.log("Ride confirmed:", data);
        } catch (error) {
            console.error("Error confirming ride:", error);
        }
    }


    useGSAP(function() {
        if (ridePopupPanel) {
            gsap.to(ridePopupPanelRef.current,
                {transform: 'translateY(0)', duration: 0.5, ease: 'power2.out'});

        } else {
            gsap.to(ridePopupPanelRef.current, {
                transform: 'translateY(100%)', duration: 0.5, ease: 'power2.out'
            });
        }
    }, [ridePopupPanel])
    
    useGSAP(function() {
        if (ConfirmRidePopupPannel) {
            gsap.to(ConfirmRidePopupPannelRef.current,
                {transform: 'translateY(0)', duration: 0.5, ease: 'power2.out'});

        } else {
            gsap.to(ConfirmRidePopupPannelRef.current, {
                transform: 'translateY(100%)', duration: 0.5, ease: 'power2.out'
            });
        }
    }, [ConfirmRidePopupPannel])

    return (
        
        <div className='h-screen'>
            <div className='fixed p-6 top-0 flex items-center justify-between w-screen'>
                <img className='w-16' src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png" alt="" />
                <Link to='/captain-home' className=' h-10 w-10 bg-white flex items-center justify-center rounded-full'>
                    <i className="text-lg font-medium ri-logout-box-r-line"></i>
                </Link>
            </div>
            <div className='h-3/5'>
                <LiveTracking />
            </div>
            <div className='h-2/5 p-4'>
                <CaptainDetails />
            </div>
            <div ref={ridePopupPanelRef} className='fixed z-10 w-full translate-y-full bottom-0 bg-white p-5 '>
               <RidePopup ride={ride} confirmRide={confirmRide} setRidePopupPanel={setRidePopupPanel} setConfirmRidePopupPannel={setConfirmRidePopupPannel} />
            </div>
            <div ref={ConfirmRidePopupPannelRef} className='fixed z-10 h-screen w-full translate-y-full bottom-0 bg-white p-5 '>
               <ConfirmRidePopup ride={ride} setConfirmRidePopupPannel={setConfirmRidePopupPannel} setRidePopupPanel={setRidePopupPanel} />
            </div>
        </div>
    )
}

export default CaptainHome
