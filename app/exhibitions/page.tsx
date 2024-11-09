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
    <div>
      <h1>California Exhibitions</h1>
      <ExhibitionContent exhibitions={otherExhibitions} />
      <h1>Vermont Exhibitions</h1>
      <ExhibitionContent exhibitions={vtExhibitions} />
    </div>
  )
}

export default ExhibitionsPage