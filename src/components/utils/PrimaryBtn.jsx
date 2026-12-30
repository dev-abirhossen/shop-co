import React from 'react'

const PrimaryBtn = ({className, text}) => {
  return (
    <button className={`font-bold font-sen text-base text-white py-3 px-8 bg-btncolor leading-[150%] uppercase cursor-pointer ${className}`}>{text}</button>
  )
}

export default PrimaryBtn