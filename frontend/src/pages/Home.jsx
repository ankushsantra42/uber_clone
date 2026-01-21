import React, { useState, useRef, useContext } from 'react';
import axios from 'axios';
import { useGSAP } from '@gsap/react';
import gsap from 'gsap';
import 'remixicon/fonts/remixicon.css';
import LocationSearchPannel from '../component/LocationSearchPannel';
import VeichlePannel from '../component/VeichlePannel';
import ConfirmRide from '../component/ConfirmRide';
import LookingForDriver from '../component/LookingForDriver';
import WatingForDriver from '../component/WatingForDriver';
import { SocketContext } from '../context/SocketContext';
import {userDataContext} from '../context/UserContext';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import LiveTracking from "../component/LiveTracking";


function Home() {
    const { sendMessage, receiveMessage } = useContext(SocketContext);
    const { user } = useContext(userDataContext);
    const [pickup, setPickup] = useState('');
    const [dropoff, setDropoff] = useState('');
    const [pannelOpen, setPannelOpen] = useState(false);
    const [activeInput, setActiveInput] = useState(null); // 'pickup' or 'dropoff'
    const [suggestions, setSuggestions] = useState([]);
    const [veichelPannel, setVeichelPannel] = useState(false);
    const [confirmRide, setConfirmRide] = useState(false);
    const [lookingForDriver, setLookingForDriver] = useState(false);
    const [watingForDriver, setWatingForDriver] = useState(false);
    const [fare, setFare] = useState({});
    const [vehicleType, setVehicleType] = useState(''); // 'auto', 'car', or 'motorcycle'
    const [ride, setRide] = useState(null);
    const [distanceTime, setDistanceTime] = useState({});

    const pannelRef = useRef(null);
    const pannelCloseRef = useRef(null);
    const veichelPannelRef = useRef(null);
    const confirmRideRef = useRef(null);
    const lookingForDriverRef = useRef(null);
    const watingForDriverRef = useRef(null);
    const mapCloseRef = useRef(null);

    const navigate = useNavigate();


    useEffect(() => {
        sendMessage('join', {
            userId: user._id,
            userType: 'user'
        });
    }, [user]);

    receiveMessage("rideConfirmed", (data) => {
        console.log("Ride confirmed:", data);
        setLookingForDriver(false);
        setWatingForDriver(true);
        setRide(data.ride);
        setConfirmRide(false);
    });

    receiveMessage("rideStarted", (data) => {
        console.log("Ride started:", data);
        setWatingForDriver(false);
        navigate("/riding", { state: { ride: data.ride } });
    });

    // Fetch suggestions from backend
    const fetchSuggestions = async (input) => {
        if (!input || input.length < 3) {
        setSuggestions([]);
        return;
    }
        try {
        const res = await axios.get(`${import.meta.env.VITE_BASE_URL}/map/get-suggestion`,
            {
                params: { input },
                headers: {
                    Authorization: `Bearer ${localStorage.getItem('token')}`
                }
            });
            setSuggestions(res.data || []);
        } catch (err) {
            setSuggestions([]);
        }
    };

    // Handle input change for pickup and dropoff
    const handleInputChange = (e, type) => {
        const value = e.target.value;
        if (type === 'pickup') setPickup(value);
        else setDropoff(value);
        setActiveInput(type);
        setPannelOpen(true);
        fetchSuggestions(value);
    };

     // When user clicks a suggestion
    const handleSuggestionClick = (suggestion) => {
        if (activeInput === 'pickup') setPickup(suggestion);
        else setDropoff(suggestion);
        // setPannelOpen(false);
        // setPannelOpen(false);
        setSuggestions([]);
    };

    // Handle form submission
    const submitHandler = (e) => {
        e.preventDefault();

    }

    useGSAP(function() {
        if (pannelOpen) {
            gsap.to(pannelRef.current, {
                height: '70%',
                padding: 20,
                duration: 0.5,
                ease: 'power2.out',
            });
            gsap.to(pannelCloseRef.current, {
                opacity: 1,
                duration: 0.5,
                ease: 'power2.out',
            });
            
            gsap.to(mapCloseRef.current, {
                    height: '0',
                    duration: 0.5,
                });
            
        } else {
            gsap.to(pannelRef.current, {
                height: '0',
                
                // duration: 0.5,
                // ease: 'power2.out',
            });
            gsap.to(pannelCloseRef.current, {
                opacity: 0,
                duration: 0.5,
                ease: 'power2.out',
            });
            gsap.to(mapCloseRef.current, {
                height: '65%',
                duration: 0.5,
            });
        }
    }, [pannelOpen])

    useGSAP(function() {
        if (veichelPannel) {
            gsap.to(veichelPannelRef.current,
                {transform: 'translateY(0)', duration: 0.5, ease: 'power2.out'});
                gsap.to(mapCloseRef.current, {
                    height: '50%',
                    duration: 0.5,
                });

        } else {
            gsap.to(veichelPannelRef.current, {
                transform: 'translateY(100%)', duration: 0.5, ease: 'power2.out'
            });
        }
    }, [veichelPannel])

    useGSAP(function() {
        if (confirmRide) {
            gsap.to(confirmRideRef.current,
                {transform: 'translateY(0)', duration: 0.5, ease: 'power2.out'});
             gsap.to(mapCloseRef.current, {
                    height: '30%',
                    duration: 0.5,
                });

        } else {
            gsap.to(confirmRideRef.current, {
                transform: 'translateY(100%)', duration: 0.5, ease: 'power2.out'
            });
        }
    }, [confirmRide])

    useGSAP(function() {
        if (lookingForDriver) {
            gsap.to(lookingForDriverRef.current,
                {transform: 'translateY(0)', duration: 0.5, ease: 'power2.out'});
             gsap.to(mapCloseRef.current, {
                    height: '30%',
                    duration: 0.5,
                });    

        } else {
            gsap.to(lookingForDriverRef.current, {
                transform: 'translateY(100%)', duration: 0.5, ease: 'power2.out'
            });
        }
    }, [lookingForDriver])

    useGSAP(function() {
        if (watingForDriver) {
            gsap.to(watingForDriverRef.current,
                {transform: 'translateY(0)', duration: 0.5, ease: 'power2.out'});
                 gsap.to(mapCloseRef.current, {
                    height: '30%',
                    duration: 0.5,
                });

        } else {
            gsap.to(watingForDriverRef.current, {
                transform: 'translateY(100%)', duration: 0.5, ease: 'power2.out'
            });
        }
    }, [watingForDriver])

    async function findTrip() {
        setVeichelPannel(true);
        setPannelOpen(false);
        const response = await axios.get(`${import.meta.env.VITE_BASE_URL}/ride/get-fare`, {
            params: {
                pickupLocation: pickup,
                destinationLocation: dropoff
            },
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
        console.log(response.data.fareDetails);
        setFare(response.data.fareDetails.fares);
        setDistanceTime({
            distance: response.data.fareDetails.distance,
            time: response.data.fareDetails.time
        });
    }

    async function createRide() {
        const response = await axios.post(`${import.meta.env.VITE_BASE_URL}/ride/create`, {
            pickupLocation: pickup,
            destinationLocation: dropoff,
            vehicleType
        }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem('token')}`
            }
        });
        console.log(response.data);
        // return response.data;
    }

    return (
        <div className='h-screen relative overflow-hidden'>
            <img
                className='w-20 absolute top-5 left-5'
                src="https://upload.wikimedia.org/wikipedia/commons/c/cc/Uber_logo_2018.png"
                alt=""
            />
            <div 
            ref={mapCloseRef}
            className='w-screen h-[70%] relative'>
                <LiveTracking />
            </div>

            {/* Use flexbox to manage layout */}
            <div className='w-full h-screen absolute top-0 flex flex-col justify-end'>
                <div className='h-[30%] bg-white w-full p-3 pb-9 relative'>
                    <h5
                        ref={pannelCloseRef}
                        onClick={() => setPannelOpen(false)}
                        className='absolute top-2 right-8 font-bold text-xl'>
                        <i className="ri-arrow-down-wide-line"></i>
                    </h5>
                    <h4 className='text-4xl font-semibold mb-4 w-full'>Find a trip</h4>
                    <form onSubmit={e => e.preventDefault()}>
                        <div className="line w-1 h-16 absolute left-10 top-[43%] rounded-full bg-black"></div>
                        <input
                            value={pickup}
                            onChange={e => handleInputChange(e, 'pickup')}
                            onFocus={() => { setActiveInput('pickup'); setPannelOpen(true); fetchSuggestions(pickup); }}
                            className='border p-3 pl-14 mt-4 w-full rounded-lg placeholder:text-xl'
                            type="text"
                            placeholder='Enter your pick-up location'
                            autoComplete="off"
                        />
                        <input
                            value={dropoff}
                            onChange={e => handleInputChange(e, 'dropoff')}
                            onFocus={() => { setActiveInput('dropoff'); setPannelOpen(true); fetchSuggestions(dropoff); }}
                            className='border p-3 pl-14 mt-4 w-full rounded-lg placeholder:text-xl'
                            type="text"
                            placeholder='Enter your drop-off location'
                            autoComplete="off"
                        />
                    </form>
                    <button 
                    onClick={findTrip}
                    className='bg-black text-white p-3 rounded-lg mt-4 w-full'>Find trip</button>
                </div>
                <div ref={pannelRef} className='h-0 bg-white'>
                    <LocationSearchPannel
                        suggestions={suggestions}
                        onSuggestionClick={handleSuggestionClick}
                        setPannelOpen={setPannelOpen}
                        veichelPannel={veichelPannel}
                        setVeichelPannel={setVeichelPannel}
                    />
                </div>
            </div>

            <div ref={veichelPannelRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-10 pt-12'>
               <VeichlePannel setVehicleType={setVehicleType} fare={fare} distanceTime={distanceTime} setVeichelPannel={setVeichelPannel} setConfirmRide={setConfirmRide}/>
            </div>

            <div ref={confirmRideRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 py-6 pt-12'>
               <ConfirmRide createRide={createRide} pickup={pickup} dropoff={dropoff} vehicleType={vehicleType} fare={fare} setConfirmRide={setConfirmRide} setLookingForDriver={setLookingForDriver} />
            </div>

            <div ref={lookingForDriverRef} className='fixed w-full z-10 bottom-0 translate-y-full bg-white px-3 mt-3 py-6 pt-12'>
               <LookingForDriver createRide={createRide} pickup={pickup} dropoff={dropoff} vehicleType={vehicleType} fare={fare} setConfirmRide={setConfirmRide} setLookingForDriver={setLookingForDriver} />
            </div>

            <div ref={watingForDriverRef} className='fixed z-10 w-full bottom-0 bg-white p-5 translate-y-full'>
               <WatingForDriver ride={ride} setWatingForDriver={setWatingForDriver} />
            </div>

        </div>
    );
}

export default Home;
