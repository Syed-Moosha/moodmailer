// import React from 'react'

import { Button } from "./ui/button"
import { Input } from "./ui/input"
import { Textarea } from "./ui/textarea"

type Props={
  subject:string,
  footer:string,
  onRest:()=>void
}

const MoodOutput = ({subject, footer, onRest}:Props) => {
  return (
    <div className="space-y-4">
      <div>
        <label className="block font-medium">Subject:</label>
        <Input value={subject} readOnly/>
      </div>
      <div>
        <label className="block font-medium">Footer Part:</label>
        <Textarea value={footer}/>
      </div>
      <Button variant="destructive" className="w-full" onClick={onRest}>Rest</Button>

    </div>
    
  )
}

export default MoodOutput