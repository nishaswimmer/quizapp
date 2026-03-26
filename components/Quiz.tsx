"use client"
import React from 'react'
import { useWindowSize } from 'react-use';
import { Button } from './ui/button';
import Question from './Question';
import Confetti from 'react-confetti';
const question =[
    {
        question : "What does HTML stand for?",
        options :["Hyper Text Markup Language","Home Tool Markup Language","Hyperlinks and Text Markup Language","Hyperlinking Text Marking Language"],
        answer : "Hyper Text Markup Language",
        timelimit : 10,
    },
    {
        question : "What does CSS stand for?",
        options :["Creative Style Sheets","Cascading Style Sheets","Computer Style Sheets","Colorful Style Sheets"],
        answer : "Cascading Style Sheets",
        timelimit : 10,
    },
    {
        question : "What does JS stand for?",
        options :["JavaScript","JustScript","JavaSource","JScript"],
        answer : "JavaScript",
        timelimit : 15,
    },
    {
        question : "What does SQL stand for?",
        options :["Structured Query Language","Strong Question Language","Structured Question Language","Stylish Query Language"],
        answer : "Structured Query Language",
        timelimit : 10,
    },
    {
        question : "What does API stand for?",
        options :["Application Programming Interface","Application Programming Internet","Application Protocol Interface","Application Protocol Internet"],
        answer : "Application Programming Interface",
        timelimit : 15,
    }
]

const Quiz = () => {
    const { width,height } = useWindowSize();
    const[quizStarted,setQuizStarted] = React.useState(false);
    const [currentQuestion, setCurrentQuestion] = React.useState(0);
    const [score, setScore] = React.useState(0);
const [quizCompleted, setQuizCompleted] = React.useState(false);
const [answeredQuestions, setAnsweredQuestions] = React.useState<string[]>([]);

const startQuiz =()=>{
    setQuizStarted(true);
    setCurrentQuestion(0);
    setScore(0);
    setQuizCompleted(false);
    setAnsweredQuestions([]);
}


const handleAnswer = (answer:string)=>{
    setAnsweredQuestions(answeredQuestions.concat([answer]));

    if(answer === question[currentQuestion].answer){
        setScore(score+1);
    }
        if(currentQuestion < question.length -1){
            setCurrentQuestion(currentQuestion + 1);
        } else {
            setQuizCompleted(true);
        }
    }



const handleTimeout =()=>{
    setAnsweredQuestions(answeredQuestions.concat(""));

    if(currentQuestion < question.length -1){   
        setCurrentQuestion(currentQuestion + 1);
    } else {
        setQuizCompleted(true);
    }
    }

if(!quizStarted){
    return(
        <div className='text-center'>
            <h1 className='text-3xl font-bold mb-6'>Quiz App</h1>
<Button
onClick={startQuiz} className='bg-blue-500 text-white px-6 py-2 rounded-lg text-lg font-semibold hover:bg-blue-600'>Start Quiz</Button>     
   </div>
    )
}

if(quizCompleted){
    const isPerfectScore = score === question.length;

  return (
    <div className='w-full max-w-md mx-auto text-center'>
      <h1 className='text-3xl font-bold mb-6'>Quiz App</h1>
      <h2 className='text-2xl font-semibold mb-4'>Quiz Completed!</h2>
      {isPerfectScore && <Confetti width={width} height={height}  />}
      <p className={`text-xl ${isPerfectScore ? 'text-green-500' : ""}`}>
        Your score: {score} out of {question.length}
      </p>
      
        <Button onClick={startQuiz} className='mt-6 bg-blue-500 text-white px-6 py-2 rounded-lg text-lg font-semibold hover:bg-blue-600'>Restart Quiz</Button>
    </div>
  )
}
return (
    <div className='w-full max-w-md mx-auto text-center'>
      <h1 className='text-3xl font-bold mb-6'>Quiz App</h1>
   <Question question={question[currentQuestion]}onAnswer={handleAnswer} onTimeout={handleTimeout}/>

   <p className='mt-4 text-lg'>
  Question {currentQuestion + 1} of {question.length}
</p>



    
    </div>
  )
}

export default Quiz
