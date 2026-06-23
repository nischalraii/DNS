import { handleError } from "@/Components/HandleToast";
import GuestLayout from "@/Layouts/frontend/GuestLayout";
import { router, useForm } from "@inertiajs/react";
import React from "react";
import { CiPhone, CiMail, CiLocationArrow1 } from "react-icons/ci";

const Contact = ({ contacts }) => {

  const {data,setData,reset} = useForm({
    full_name: '',
    email: '',
    subject:'',
    message: '',
  })

  const handleSubmit = () => {
    console.log(data);

    router.post(route('contacts.store'),data,{
      preserveScroll:true,
      onSuccess:()=> {
        reset('full_name','email','message','subject');
      },
      onError:(error)=> {
        handleError(error)
      }
    })
    
  }


  return (
    <>
      <GuestLayout>
        <div className="w-full h-[32rem] pb-5">
          <iframe
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3533.162207336234!2d85.32924847507972!3d27.68138107619754!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x39eb19c757b96f8f%3A0x3e02763a2f6ff4e6!2sSysQube%20Technology%20Pvt.Ltd.!5e0!3m2!1sen!2snp!4v1724838619249!5m2!1sen!2snp"
            width="100%"
            height="100%"
            style={{ border: 0, outline: "none", filter: "grayscale(1) contrast(1) opacity(2)" }}
            allowfullscreen=""
            loading="lazy"
          ></iframe>
        </div>

        <div className="container md:flex mt-12 items-center py-4 md:py-14 gap-12 w-[90%] md:w-[80%]">
          <div className="md:flex-1 ">
            <h1 className="text-4xl  font-bold">Our Locations</h1>
            <p className="py-5 mb-1 md:mb-0">Lorem proin gravida nibh enean s mauris enean sollicitudin, lom himenaeos conita summ vero lorem proin gravida nibh.</p>
            <div className="grid md:grid-cols-2 gap-8 mb-12">
              {contacts.map((contact, index) => (
                <>
                  <ul className="leading-8 md:mb-0">
                    <h2 className="font-semibold text-2xl pb-3">{contact?.location}</h2>
                    <li className="flex items-center gap-2"><CiPhone className=""/>{contact?.phone_number}</li>
                    <li className="flex items-center gap-2"><CiMail />{contact?.email}</li>
                    <li className="flex items-center gap-2"><CiLocationArrow1 />{contact?.address}</li>
                  </ul>
                </>
              ))}
            </div>
          </div>

          <div className="md:flex-1 ">
            <input type="text" placeholder="FULL NAME" value={data.full_name} onChange={e=>setData('full_name',e.target.value)} className="w-full border-b border-gray-400 mb-6 placeholder:text-sm focus:outline-none pb-1" />
            <input type="text" placeholder="EMAIL" value={data.email} onChange={e=>setData('email',e.target.value)} className="w-full border-b border-gray-400 mb-6 placeholder:text-sm focus:outline-none pb-1" />
            <input type="text" placeholder="SUBJECT" value={data.subject} onChange={e=>setData('subject',e.target.value)} className="w-full border-b border-gray-400 mb-8 placeholder:text-sm focus:outline-none pb-1" />
            <textarea type="text" placeholder="MESSAGE" value={data.message} onChange={e=>setData('message',e.target.value)} className="w-full bg-[#F6F6F6] px-3 mb-5 placeholder:text-sm focus:outline-none pb-1 resize-y h-24 focus:ring-0 focus:border-gray-400" />
            <button className="p-2 w-full bg-black text-white rounded-b" onClick={handleSubmit}>Send us a Message</button>
          </div>
        </div>
      </GuestLayout>
    </>
  );
};

export default Contact;
