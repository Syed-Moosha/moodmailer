// import React from 'react'

import MoodInput from "@/components/MoodInput"
import MoodOutput from "@/components/MoodOutput"
import { useState } from "react"

const Home = () => {

  const [mood, setMood] = useState("");
  const [subject, setSubject] = useState("")
  const [footer, setSFooter] = useState("")
  const [generated, setGenerated] = useState(false)
  
  const handelRest=()=>{
    setMood("");
    setSubject("");
    setSFooter("");
    setGenerated(false)
  }

  const handelGenerate=()=>{
    const lowerMood=mood.toLowerCase();
    
    if(lowerMood.includes("good")){
      setSubject("feeling great today !");
      setSFooter("stay awesome");
    }
    else if(lowerMood.includes("bad")){
      setSubject("just another bad today..... !");
      setSFooter("sending hugs");}
    else if(lowerMood.includes("angry")){
      setSubject("Need to be calm..... !");
      setSFooter("Take a deep breath");}
      else{
        setSubject("Mood Update!");
        setSFooter("catch you later");}
        setGenerated(true)
      }

  return (
    <div className='max-w-xl mx-auto mt-20 p-6 rounded-lg bg-white space-y-6'>
        <h2 className='text-2xl font-bold text-gray-800'>Mood Mail Generator</h2>

        {!generated?(<MoodInput mood={mood} setMood={setMood} onGenerate={handelGenerate} disabled={generated}/>):
        (<MoodOutput subject={subject} footer={footer} onRest={handelRest}/>)}
        
    </div>
  )
}

export default Home