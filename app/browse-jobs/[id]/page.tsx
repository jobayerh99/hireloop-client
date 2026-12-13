import React from 'react';

const JobDetailsPage = ({params} : {params : {id: string}}) => {

    const {id} = params;
    console.log("id", id);

    return (
        <div>
            <h1>JobDetailsPage</h1>
        </div>
    );
};

export default JobDetailsPage;