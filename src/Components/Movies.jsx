import React from 'react';
import { Link, Outlet } from 'react-router-dom';

function Movies(props) {

    let movies = [
        {id:1,name:"Bahubali 2",year:2018},
        {id:2,name:"Chhava",year:2025},
        {id:3,name:"Coolie",year:2025},
        {id:4,name:"Pushpa 2",year:2024}
    ]
    return (
        <div>
            <h1>Movies</h1>
            {
                movies.map((m,index)=>{
                    return (
                        <>
                        <Link to={`/movies/moviesdetails/${m.id}`} key={index}>{m.name}</Link>
                        {/* <Link to={`/movies/moviesdetails/${m.id}`} key={index}>{m.name}</Link> */}
                        <br />
                        <Outlet />
                        </>
                        
                    )
                })
            }
        </div>
    );
}

export default Movies;