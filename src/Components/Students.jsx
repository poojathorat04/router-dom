import React from 'react';
import { Link } from 'react-router-dom';

function Students(props) {
    let students = [
        {id:1001,name:"Monika",per:90},
        {id:1002,name:"Samrudhhi",per:70},
        {id:1003,name:"Ravi",per:35}
    ]
    return (
        <div>
            <h1>Students Components</h1>
            {
                students.map((s,index)=>{
                    return (
                        <>
                        <Link to={`student_details/${s.id}`} key={index}>{s.name}</Link>
                        <br />
                        </>
                    )
                })
            }
        </div>
    );
}

export default Students;