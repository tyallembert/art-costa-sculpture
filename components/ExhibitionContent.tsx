import React from 'react'
import { Exhibition } from '@/types/exhibitions'

type Props = {
    exhibitions: Exhibition[]
}

function ExhibitionContent({exhibitions}: Props) {
    return (
        <div className='flex flex-wrap gap-5 w-full mb-10'>
            {
            exhibitions.map((exhibition, id) => (
                <div key={id} className='w-full md:w-[calc(50%-10px)]'>
                    <h2 className='font-semibold text-lg'>{exhibition.title}</h2>
                    <p>{exhibition.location}</p>
                </div>
            ))
            }
        </div>
    )
}

export default ExhibitionContent