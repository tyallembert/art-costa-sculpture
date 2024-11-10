import ContactForm from '@/components/ContactForm';
import Head from 'next/head';
import Image from 'next/image';
import React from 'react'

function ContactPage() {
  return (
    <>
    <Head>
      <title>Contact Art Costa | Cardboard Sculpture Inquiries</title>
      <meta name="description" content="Contact Art Costa for inquiries about exhibitions, commissions, or collaborations in cardboard sculpture. Connect with an artist dedicated to sustainable, eco-friendly art." />
      <meta name="keywords" content="Contact Art Costa, sculpture inquiries, art commissions, sustainable art collaborations" />
      <meta property="og:title" content="Contact Art Costa | Cardboard Sculpture Inquiries" />
      <meta property="og:description" content="Get in touch with Art Costa for sculpture commissions, exhibitions, and collaboration opportunities." />
      <meta property="og:url" content="https://artcostasculpture.com/contact" />
    </Head>
    <div className='flex h-[90vh]'>
      <div className='hidden md:block w-1/2 max-h-full overflow-hidden rounded-md relative'>
        <Image className='rounded'
            src={"https://zrjbqnswrzlphcrvwqcg.supabase.co/storage/v1/object/public/other-images/art_portrait.jpg"}
            alt="art portrait"
            layout="fill"   
            objectFit="cover"            
            objectPosition="center" 
            />
      </div>
        <ContactForm />
    </div>
    </>
  )
}

export default ContactPage