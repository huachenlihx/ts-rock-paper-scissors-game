#!/usr/bin/env node

import promptSync from "prompt-sync";
import Choice, { WINNING_TIMES, type UserRole } from "@/utils/types";
import { isValidChoice, getRandomChoice, isUserWin } from "@/utils/util";
const prompt = promptSync({ sigint: true });

function getUserValidChoice(): Choice {
  console.log("Available choices:", Object.values(Choice).filter((c) => typeof c === "string").join(", "));
  while (true) {
    Object.values(Choice).filter((c) => typeof c === "string").forEach((c, i) => console.log(`${i + 1}. ${c}`));
    const userInput = Number(prompt("Pick 1-3: "));
    
    if (isValidChoice(userInput)) {
      return userInput;
    } 
    console.log(`You picked ${userInput}. Invalid choice, try again.\n`);
  }
}

function playGame() {
  console.log("Welcome to Rock Paper Scissors Game!");

  const history: Record<UserRole, Choice[]> = { machine: [], user: [] };
  const score: Record<UserRole, number> = { machine: 0, user: 0 };

  while (score.machine < WINNING_TIMES && score.user < WINNING_TIMES) {
    const machineChoice: Choice = getRandomChoice();
    history.machine.push(machineChoice);
    const userChoice = getUserValidChoice();
    history.user.push(userChoice);

    console.log(`You picked ${Choice[userChoice]}; Machine chose ${Choice[machineChoice]}.\n`);

    if (userChoice === machineChoice) {
      console.log("You are even. Try again.\n");
    } else if (isUserWin(userChoice, machineChoice)) {
      score.user++;
    } else {
      score.machine++;
    }
  }
  console.log(`Score - you: ${score.user}; machine: ${score.machine}`);
  console.log(score.user === WINNING_TIMES ? "You win!" : "Machine wins!");

  const labelWidth = "machine:".length;
  for (const [userRole, choices] of Object.entries(history)) {
    console.log(`${userRole}:`.padStart(labelWidth), choices.map(choice=>Choice[choice]).join(', '));
  }
}

playGame()
