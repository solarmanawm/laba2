// Starting feature branch

import { addLetterGrade } from './addLetterGrade';
import { calculateAverage } from './calculateAverage';
import { filterFailed } from './filterFailed';
import { findTopStudent } from './findTopStudent';

const students = [
    { name: "Анна",  score: 95 },
    { name: "Борис", score: 82 },
    { name: "Виктор", score: 58 },
    { name: "Галина", score: 74 },
    { name: "Дмитрий", score: 60 }
];

console.log("Средний балл:", calculateAverage(students));
console.log("Лучший студент:", findTopStudent(students));
console.log("Не сдали:", filterFailed(students, 60));
console.log("С оценками:", addLetterGrade(students));