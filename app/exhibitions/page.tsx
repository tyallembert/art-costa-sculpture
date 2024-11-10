import React from 'react';
import { supabase } from '@/utils/supabase/server';
import ExhibitionContent from '@/components/ExhibitionContent';

async function ExhibitionsPage() {
  const { data } = await supabase.from("exhibitions").select()
  const vtExhibitions: Exhibition[] = data?.filter(
    (exhibition) => exhibition.location.includes("VT")
  ) || [];
  
  const otherExhibitions: Exhibition[] = data?.filter(
    (exhibition) => !exhibition.location.includes("VT")
  ) || [];
  return (
    <div className='w-[80%] m-auto'>
      <h1 className='text-4xl mt-10'>California Exhibitions</h1>
      <p className='mb-10'>1985 - 1995</p>
      <ExhibitionContent exhibitions={otherExhibitions} />
      <h1 className='text-4xl mt-10'>Vermont Exhibitions</h1>
      <p className='mb-10'>1995 - Present</p>
      <ExhibitionContent exhibitions={vtExhibitions} />
    </div>
  )
}

export default ExhibitionsPage