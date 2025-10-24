import { useState } from 'react'
import './App.css'
import { Button, Box } from '@chakra-ui/react'
import { useNavigate } from "react-router-dom";
import  { useCalculator }  from "./Calculator"

function App() {
   const navigate = useNavigate()

  function handleNext() {
    navigate("/Calculator");
  }
  
  return (
   
    <>
      <Box p={10}>
        <Button color="white" fontFamily="cursive" onClick={handleNext}>
          Go Calculator
        </Button>
      </Box>
    </>
  )
}

export default App
