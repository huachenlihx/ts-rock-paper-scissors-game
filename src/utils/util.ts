import { randomInt } from "node:crypto";
import Choice from "./types";
function isValidChoice(choice: Choice|undefined): choice is Choice {
  return (
    typeof choice === 'number' &&
    Number.isInteger(choice) && 
    choice >= Choice.rock &&
    choice <= Choice.scissors
  );
}

function getRandomChoice(): Choice {
  return randomInt(1, 4) as Choice;
}


function isUserWin(userChoice: Choice, machineChoice: Choice): boolean {
  return (userChoice === Choice.rock && machineChoice === Choice.scissors) ||
         (userChoice === Choice.paper && machineChoice === Choice.rock) ||
         (userChoice === Choice.scissors && machineChoice === Choice.paper);
}

export {
  isValidChoice,
  getRandomChoice,
  isUserWin
};
