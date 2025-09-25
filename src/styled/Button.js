import styled from 'styled-components';

export const Button = styled.button`
  color: white;
  background-color: black;
  padding: 10px 12px;
  border-radius: 5px;
  min-width: 220px;
  border: none;

  &:hover {
    background-color: white;
    color: black;
    cursor: pointer;
    transition: all 0.3s ease-in-out;
    border: 1px solid black;
  }
`;

export const OutlineButton = styled(Button)`
  background-color: white;
  color: black;
  border: 1px solid black;

  &:hover {
    background-color: black;
    color: white;
    cursor: pointer;
    border: 1px solid black;
  }
`;
