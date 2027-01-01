'use client'
import React, { useEffect, useState } from 'react'

const Year = () => {
    const [year , setyear]= useState()
    useEffect(()=>{
        setyear(new Date().getFullYear())
    },[])
  return year
}

export default Year