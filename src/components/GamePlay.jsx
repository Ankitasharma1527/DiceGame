import styled from 'styled-components';
import { useState } from 'react';
import NumberSelector from "./NumberSelector";
import TotalScore from "./TotalScore";
import RoleDice from './RoleDice';
import { Button, OutlineButton } from '../styled/Button';
import Rules from './Rules';



const GamePlay = () => {
  const [score, setScore] = useState(0); 
  const [selectedNumber, setSelectedNumber] = useState();
  const [currentDice, setCurrentDice] = useState(1);
  const[showRules, setShowRules]=useState(false);

  const generateRandomNumber = (min, max) => {
    return Math.floor(Math.random() * (max - min) + min);
  };

 const roleDice = () => {
  if (!selectedNumber) {
    alert("Please select a number first!");
    return;
  }

  const randomNumber = generateRandomNumber(1, 7);
  setCurrentDice(randomNumber);

  if (randomNumber === selectedNumber) {
    setScore((prevScore) => prevScore + 2);
  } else {
    setScore((prevScore) => prevScore - 2); 
  }

  setSelectedNumber(undefined);
};


const resetScore=()=>{
  setScore(0);
}

  return (

    <MainContainer>
      <div className="top_section">
        <TotalScore score={score} />
        <NumberSelector
          selectedNumber={selectedNumber}
          setSelectedNumber={setSelectedNumber}
        />
      </div>


      <RoleDice currentDice={currentDice} roleDice={roleDice} />

      <div className="btns">
      <OutlineButton  onClick={resetScore}>Reset</OutlineButton>
      <Button onClick={()=> setShowRules((prev)=> !prev)}> {showRules ? "Hide" : "Show"} Rules</Button>

      </div>

    {showRules && <Rules />}
    </MainContainer>
  );
};

export default GamePlay;

const MainContainer = styled.main`
  padding-top: 16px;

  .top_section {
    display: flex;
    justify-content: space-around;
    align-items: center;
  }
.btns{
  margin-top: 50px;
  display: flex;
  justify-content: center;
  flex-direction: column;
  align-items: center;
  gap: 10px;
}

`;
