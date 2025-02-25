import {React, useState} from "react";
import Button from "./Button";
import { MdOutlineMessage } from "react-icons/md";
import { IoCall } from "react-icons/io5";
import { IoMdMail } from "react-icons/io";
import svg from "../assets/Service.svg";
const ContactForm = () => {

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const onSubmit = (e) => {
    e.preventDefault();

    setName(e.target[0].value);
    setEmail(e.target[1].value);
    setMessage(e.target[2].value);
    

  };

  return (
    <div>
      <div className="flex items-center max-w-[1000px] my-0 mx-auto">
        <div>
          <div className="flex gap-[24px] mt-10 justify-between">
            <Button text="VIA SUPPORT CHAT" icon={<MdOutlineMessage />} />

            <Button text="VIA CALL" icon={<IoCall />} />
          </div>
          <Button text="VIA EMAIL FORM" icon={<IoMdMail />} isOutline={true} />

          <form onSubmit={onSubmit}>
            <div>
              <div className="flex flex-col w-[100%] mt-5">
                <label
                  htmlFor="name"
                  className="absolute z-10 mt-[-12px] px-3 mx-5 bg-white "
                >
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  placeholder="Enter Name"
                  className="border-2 border-black px-[8px] h-[40px] relative rounded-md"
                />
              </div>
              <div className="flex flex-col w-[100%] mt-5">
                <label
                  htmlFor="email"
                  className="absolute z-10 mt-[-12px] px-3 mx-5 bg-white "
                >
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  placeholder="Enter Email"
                  className="border-2 border-black px-[8px] h-[40px] relative rounded-md"
                />
              </div>
              <div className="flex flex-col w-[100%] my-5">
                <label
                  htmlFor="text"
                  className="absolute z-10 mt-[-12px] px-3 mx-5 bg-white "
                >
                  Text
                </label>
                <textarea
                  type="text"
                  name="text"
                  placeholder="Write Something.."
                  className="border-2 border-black p-[8px] h-[100px] relative rounded-md "
                />
              </div>
            </div>
            <div className="flex justify-end">
              <Button text="Submit" />
            </div>
          </form>
        </div>
        <div className="">
          <img src={svg} />
        </div>
      </div>

      <div className="py-5">
        Name is {name}
        <br></br>
        Email is {email}
        <br></br>
        Message is {message}
      </div>
    </div>
  );
};

export default ContactForm;
