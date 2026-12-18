enum Choice {
  rock = 1,
  paper,
  scissors
};

type UserRole = 'machine' | 'user' 
type ChoiceRecord = Record<UserRole, Choice[]>;

const WINNING_TIMES = 3;


export default Choice;
export { WINNING_TIMES, type UserRole, type ChoiceRecord };
