import { useState } from 'react'
import './App.css'
import { Button, Flex, Box } from '@chakra-ui/react'

function App() {
  const [write, setWrite] = useState("")

 function handleWrite(n){
    setWrite(write + n) 
 } 

 function handleReset(){
  setWrite("")
 }

   const calculate = () => {
      const result = eval(write); 
      setWrite(`${result}`);
  };

  const square = () => {
    const result = eval(write)*eval(write)
    setWrite(`${result}`);
  }
  return (
    <>
      <Flex direction='column' bg='white' w='700px' h='900px' gap='35px' alignItems='center' justifyContent='center'>
        <Box bg='black' w='500px' h='100px' color='white' fontSize='32px' alignItems='center' fontFamily='fantasy'>{write}</Box>
        <Flex gap='50px'>
          <Flex direction='column' gap='25px' alignItems='center'>
            <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>handleWrite(1)}>1</Button>
            <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>handleWrite(2)}>2</Button>
            <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>handleWrite(3)}>3</Button>
            <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>handleWrite(4)}>4</Button>
            <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>handleWrite(5)}>5</Button>
                     <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>square("x^2")}>x^2</Button>
          </Flex>
          <Flex direction='column' gap='25px'>
            <Button color='white' w='90px' bg='yellow.400' h='90px' fontSize='30px' onClick={()=>handleWrite(6)}>6</Button>
            <Button color='white' w='90px' bg='yellow.400' h='90px' fontSize='30px' onClick={()=>handleWrite(7)}>7</Button>
            <Button color='white' w='90px' bg='yellow.400' h='90px' fontSize='30px' onClick={()=>handleWrite(8)}>8</Button>
            <Button color='white' w='90px' bg='yellow.400' h='90px' fontSize='30px' onClick={()=>handleWrite(9)}>9</Button>
            <Button color='white' w='90px' bg='yellow.400' h='90px' fontSize='30px' onClick={()=>handleWrite(0)}>0</Button>
             <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>handleWrite(".")}>.</Button>
          </Flex>
          <Flex direction='column' gap='25px'>
            <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>handleWrite("-")}>-</Button>
            <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>handleWrite("+")}>+</Button>
            <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>handleWrite("*")}>*</Button>
            <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>handleWrite("/")}>/</Button>
            <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>calculate()}>=</Button>
            <Button color='white' bg='yellow.400' w='90px' h='90px' fontSize='30px' onClick={()=>handleReset()}>C</Button>
          </Flex>
        </Flex>
      </Flex>
    </>
  )
}

export default App
