import React from 'react';
import { useParams } from 'react-router-dom';

function MoviesDetails(props) {
    let {id} = useParams();

    let movies = [
        {id:1,name:"Bahubali 2",year:2018},
        {id:2,name:"Chhava",year:2025},
        {id:3,name:"Coolie",year:2025},
        {id:4,name:"Pushpa 2",year:2024}
    ]

    // console.log(typeof(+id))
    let m_id = +id
    let movie = movies.find((m)=> m.id == m_id)
    console.log(movie)
    return (
        <div>
            <h2>Movies Details : </h2>
            <table border={1}>
                <tr>
                    <th>Id</th> <th>{movie.id}</th>
                </tr>
                <tr>
                    <th>Year</th> <th>{movie.year}</th>
                </tr>
                <tr>
                    <th>Name</th> <th>{movie.name}</th>
                </tr>
            </table>
        </div>
    );
}

export default MoviesDetails;