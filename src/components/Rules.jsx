import React from 'react';
import styled from 'styled-components';

const Rules = () => {
  console.log("Rules component rendered");

  return (
    <RulesContainer>
      <h2>How to Play</h2>
      <div className="text">
        <p>Select any number</p>
        <p>Click on dice image</p>
        <p>
          After clicking on the dice, if your selected number matches the dice number,
          you will gain points equal to the dice value.
        </p>
        <p>If your guess is wrong, 2 points will be deducted.</p>
      </div>
    </RulesContainer>
  );
};

export default Rules;

const RulesContainer = styled.div`
  max-width: 800px;
  margin: 0 auto;
  margin-top: 70px;
  margin-bottom:100px ;
  border-radius: 10px;
  background-color: #fbf1f1;
  padding: 20px;

  h2 {
    font-size: 24px;
    text-align: center;
  }

  .text {
    margin-top: 24px;

    p {
      font-size: 18px;
      line-height: 1.5;
      margin-bottom: 10px;
    }
  }
`;
