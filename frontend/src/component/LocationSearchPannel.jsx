// import React from 'react'

// function LocationSearchPannel(props) {
//     const location = [
//         "technology campus gate no-4",
//         "technology campus gate no-3",
//         "technology campus gate no-2",
//         "technology campus gate no-1",
//     ]
//     return (
//         <>
//             {/* sample data */}
//             {
//                 location.map((location,  index) =>{
//                     return (
//                         <div
//                         key={index}
//                         onClick={() => {
//                             props.setVeichelPannel(true);
//                             props.setPannelOpen(false);
//                         }}
//                          className='flex justify-start items-center gap-3 mt-5 cursor-pointer transition-all hover:shadow-md active:scale-95'>
//                             <h5><i className="ri-map-pin-fill"></i></h5>
//                             <h3 className='text-xl'>{location}</h3>
//                         </div>
//                     )
//                 })
//             }
            
//         </>
//     )
// }

// export default LocationSearchPannel


import React from 'react';

function LocationSearchPannel(props) {
    return (
        <>
            {props.suggestions && props.suggestions.length > 0 ? (
                props.suggestions.map((suggestion, index) => (
                    <div
                        key={index}
                        onClick={() => props.onSuggestionClick(suggestion.label)}
                        className='flex justify-start items-center gap-3 mt-5 cursor-pointer transition-all hover:shadow-md active:scale-95'>
                        <h5><i className="ri-map-pin-fill"></i></h5>
                        <h3 className='text-xl'>{suggestion.label}</h3>
                    </div>
                ))
            ) : (
                <div className='text-gray-400 mt-5'>No suggestions</div>
            )}
        </>
    );
}

export default LocationSearchPannel;
