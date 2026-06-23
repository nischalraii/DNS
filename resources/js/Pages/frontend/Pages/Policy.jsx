import React, { useState } from 'react'
import { MdKeyboardArrowRight } from "react-icons/md";
import { motion } from "framer-motion";
import ReactQuill from 'react-quill';
import 'react-quill/dist/quill.bubble.css';
import DOMPurify from 'dompurify';
import GuestLayout from '@/Layouts/frontend/GuestLayout';

const Policy = ({ privacy_policy, terms_and_condition, return_policy, type }) => {
  const [selectedSection, setSelectedSection] = useState(type || "privacy");

  // Animation variants for content appearance
  const contentVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  };

  return (
    <GuestLayout>

      <div className='container mt-14 md:flex gap-10 px-4 md:px-0'>

        <div className='md:w-[20%] mb-8'>
          <div className='sticky top-5'>
            <button className={`p-2 w-full rounded flex items-center gap-1 duration-300 ${selectedSection === "privacy" ? "bg-gray-300" : "bg-gray-200 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedSection("privacy")}
            >
              <MdKeyboardArrowRight /> Privacy Policy
            </button>
            <button className={`p-2 w-full rounded flex items-center gap-1 duration-300 mt-3 ${selectedSection === "return" ? "bg-gray-300" : "bg-gray-200 hover:bg-gray-300"
              }`}
              onClick={() => setSelectedSection("return")}
            >
              <MdKeyboardArrowRight /> Return Policy
            </button>
            <br />
            <button className={`p-2 w-full rounded flex items-center gap-1 duration-300 -mt-3 ${selectedSection === "terms" ? "bg-gray-300" : "bg-gray-200 hover:bg-gray-300"
                }`}
              onClick={() => setSelectedSection("terms")}
            >
              <MdKeyboardArrowRight /> Terms & Conditions
            </button>
          </div>
        </div>

        <motion.div
          className="md:w-[80%] border border-gray-300 shadow rounded"
          initial="hidden"
          animate="visible"
          variants={contentVariants}
          key={selectedSection}
        >
          {selectedSection === "privacy" && (
            <ReactQuill
              className="ql-editor text-for-quill"
              value={privacy_policy.content}
              style={{ fontSize: '18px' }}  // Correct syntax for inline styles
              readOnly={true}
              theme='bubble'
            />

          )}

          {selectedSection === "return" && (
            <ReactQuill
              className="ql-editor text-for-quill"
              value={return_policy.content}
              style={{ fontSize: '18px' }}  // Correct syntax for inline styles
              readOnly={true}
              theme='bubble'
            />
          )}

          {selectedSection === "terms" && (
            <ReactQuill
              className="ql-editor text-for-quill"
              value={terms_and_condition.content}
              style={{ fontSize: '18px' }}  // Correct syntax for inline styles
              readOnly={true}
              theme='bubble'
            />
          )}
        </motion.div>
      </div>
    </GuestLayout>
  )
}

export default Policy