import React from 'react'

type Props = {
    exhibitions: Exhibition[]
}

function ExhibitionContent({exhibitions}: Props) {
    return (
        <div className='flex flex-col gap-5'>
            {
            exhibitions.map((exhibition, id) => (
                <div key={id}>
                    <h2 className='font-semibold text-xl'>{exhibition.title}</h2>
                    <p>{exhibition.location}</p>
                </div>
            ))
            }
        </div>
    )
}

export default ExhibitionContent