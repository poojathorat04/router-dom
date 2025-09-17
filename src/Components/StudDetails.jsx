import React from 'react';
import { useParams } from 'react-router-dom';

function StudDetails(props) {
    let {id} =  useParams()
    return (
        <div>
            <h1>Student Details</h1>
            {id}
        </div>
    );
}

export default StudDetails;