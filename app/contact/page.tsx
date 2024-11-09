import ContactForm from '@/components/ContactForm';
import Image from 'next/image';
import React from 'react'

function ContactPage() {
  return (
    <div className='flex h-[90vh]'>
      <div className='hidden md:block w-1/2 max-h-full overflow-hidden rounded-md'>
        <Image className=' w-full h-auto -translate-y-20'
            src={"https://zrjbqnswrzlphcrvwqcg.supabase.co/storage/v1/object/public/other-images/art_glueing.jpg"}
            alt="art glueing"
            width={800}
            height={100}
            />
      </div>
        <ContactForm />
    </div>
  )
}

export default ContactPage