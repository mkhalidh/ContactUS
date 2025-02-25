import React from 'react'
import ContactForm from './ContactForm';

const ContactUs = () => {
  return (
    <div className="px-[188px] w-auto ] ">
      <h1 className="leading-[72px] text-[48px]  poppins-extrabold">
        Contact Us
      </h1>
      <p className="poppins-medium leading-5">
        LET’S CONNECT: WE’RE HERE TO HELP, AND WE’D LOVE TO HEAR FROM YOU!
        WHETHER YOU HAVE A QUESTION, COMMENT, OR JUST WANT TO CHAT , YOU CAN
        REACH OUT TO US THROUGH THE CONTACT FORM OF THIS PAGE, OR BY PHONE,
        EMAIL, OR SOCIAL MEDIA.{" "}
      </p>

      <ContactForm/>
      
    </div>
  );
}

export default ContactUs