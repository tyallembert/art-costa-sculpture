import ContactForm from '@/components/ContactForm';
import Image from 'next/image';
import React from 'react'

function ContactPage() {
  return (
    <div className='flex h-[90vh]'>
      <div className='hidden md:block w-1/2 max-h-full overflow-hidden rounded-md relative'>
        <Image className='rounded'
            src={"https://zrjbqnswrzlphcrvwqcg.supabase.co/storage/v1/object/public/other-images/art_portrait.jpg"}
            alt="art glueing"
            layout="fill"   
            objectFit="cover"            
            objectPosition="center" 
            />
      </div>
        <ContactForm />
    </div>
  )
}

export default ContactPage