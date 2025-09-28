import React from 'react';

function NoDataMessage({ message }) {
    return (
        <h2 className='text-5xl font-bold mb-5 text-center'>
            {message}
        </h2>
    )
}

export default NoDataMessage