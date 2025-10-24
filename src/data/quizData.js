export const quizData = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["London", "Berlin", "Paris", "Madrid"],
    correctAnswer: 2,
    explanation: "Paris is the capital and largest city of France."
  },
  {
    id: 2,
    question: "Which planet is known as the Red Planet?",
    options: ["Venus", "Mars", "Jupiter", "Saturn"],
    correctAnswer: 1,
    explanation: "Mars is known as the Red Planet due to iron oxide on its surface."
  },
  {
    id: 3,
    question: "What is the largest mammal in the world?",
    options: ["African Elephant", "Blue Whale", "Giraffe", "Hippopotamus"],
    correctAnswer: 1,
    explanation: "The Blue Whale is the largest mammal and animal on Earth."
  },
  {
    id: 4,
    question: "Which programming language is known for its use in web development?",
    options: ["Python", "JavaScript", "C++", "Java"],
    correctAnswer: 1,
    explanation: "JavaScript is widely used for web development, both frontend and backend."
  },
  {
    id: 5,
    question: "What is the chemical symbol for Gold?",
    options: ["Go", "Gd", "Au", "Ag"],
    correctAnswer: 2,
    explanation: "Au is the chemical symbol for Gold, derived from the Latin word 'aurum'."
  },
  {
    id: 6,
    question: "Who painted the Mona Lisa?",
    options: ["Vincent van Gogh", "Pablo Picasso", "Leonardo da Vinci", "Michelangelo"],
    correctAnswer: 2,
    explanation: "Leonardo da Vinci painted the Mona Lisa during the Italian Renaissance."
  },
  {
    id: 7,
    question: "What is the smallest country in the world?",
    options: ["Monaco", "Vatican City", "Liechtenstein", "San Marino"],
    correctAnswer: 1,
    explanation: "Vatican City is the smallest country in the world by both area and population."
  },
  {
    id: 8,
    question: "Which ocean is the largest?",
    options: ["Atlantic", "Indian", "Pacific", "Arctic"],
    correctAnswer: 2,
    explanation: "The Pacific Ocean is the largest and deepest ocean on Earth."
  },
  {
    id: 9,
    question: "What is the speed of light in vacuum?",
    options: ["300,000 km/s", "299,792,458 m/s", "186,000 miles/s", "All of the above"],
    correctAnswer: 3,
    explanation: "All options represent the speed of light in different units: approximately 300,000 km/s, exactly 299,792,458 m/s, and about 186,000 miles/s."
  },
  {
    id: 10,
    question: "Which year did World War II end?",
    options: ["1944", "1945", "1946", "1947"],
    correctAnswer: 1,
    explanation: "World War II ended in 1945 with the surrender of Japan on September 2, 1945."
  }
];

export const quizConfig = {
  totalQuestions: quizData.length,
  timePerQuestion: 30, 
  passingScore: 60 
};
