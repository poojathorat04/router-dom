import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';

function SearchParamDemo(props) {

    let [searchparam,setSearchParam] = useSearchParams()
    function update(e)
    {
        setSearchParam({price:e.target.value,cat:"MEN"})
    }
    let price = searchparam.get('price')
    let cat = searchparam.get('cat')
    return (
        <div>
            Price Range :
            <input type="range" min={100} max={1000}  onChange={update} />

            {/* <h2>{range}</h2> */}
            {price} - {cat}
         </div>
    );
}

export default SearchParamDemo;


// import React, { useState } from 'react';

// function SearchParamDemo(props) {

//     let [range,setRange] = useState(0)
//     return (
//         <div>
//             Price Range :
//             <input type="range" min={100} max={1000}  onChange={(e)=> setRange(e.target.value)} />

//             <h2>{range}</h2>
//         </div>
//     );
// }

// export default SearchParamDemo;