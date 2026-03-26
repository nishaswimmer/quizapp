"use client";


import React, {useEffect, useState,useRef} from 'react'

import { Button } from './ui/button'

interface QuestionProps{
    question:{
        question:string;
        options:string[];
        answer:string;
        timelimit:number;    
    };
    onAnswer:(answer:string)=>void;
    onTimeout:()=>void;
    }

const Question = ({question, onAnswer, onTimeout }:QuestionProps)=> {
    const [timeleft, setTimeLeft] = useState(question.timelimit);

    const timeoutCalled = useRef(false);
    useEffect(()=>{
        timeoutCalled.current = false;
        
    },[question])

useEffect(()=>{
    const timer = setInterval(()=>{
        setTimeLeft((prev)=>Math.max(prev-1,0));
    },1000);
    
    return()=>        clearInterval(timer);
    },[question]);

    useEffect
(()=>{
    if(timeleft === 0 && !timeoutCalled.current){
    
        timeoutCalled.current = true;
        onTimeout();

    }
},[timeleft,onTimeout])
           


  return (
    <div className='bg-white shadow-md rounded-lg p-6'>
        <h2 className='text-xl font-semibold mb-4'>{question.question}</h2>
      <div className='space-y-2'>
        {question.options.map((option,index)=>(
            <Button key={index} onClick={()=>onAnswer(option)} className='w-full bg-blue-500 text-left justify-start text-white px-4 py-2 rounded-lg text-lg font-semibold hover:bg-blue-600'>{option}</Button>
        ))}

      </div>
      <div className='mt-4 text-center'>
        <p className='text-sm font-medium'>Time left:{timeleft} seconds</p>
        <div className='w-full bg-gray-200 rounded-full h-2.5 mt-2'>
            <div className='bg-blue-600 h-2.5 rounded-full transtion-all duration-1000 ease-linear'
            style={{width:`${(timeleft / question.timelimit) * 100}%`}}>

            </div>
        </div>
      </div>
    </div>
  )
}
export default Question;
