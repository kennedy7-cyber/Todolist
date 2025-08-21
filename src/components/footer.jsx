import React, { useState,useEffect } from 'react'

const Footer = () => {
  const[quoteData,setQuoteData]=useState({})
  useEffect(()=>{
    const fetchData =async()=>{
      const data =await getQuote()
    }
  })

  
  return (
    <div className='bg-slate-600 h-40 w-screen flex flex-col item-center justify-center px-45 fixed bottom-0'>
      <div className='text-white text-2xl'>
      <div className='mb-5'>

{`'${quoteData.quote}'`}
      </div>
      <div>

{`--${quoteData.author}`}
      </div>
      </div>
    </div>
  )
}

export default Footer
