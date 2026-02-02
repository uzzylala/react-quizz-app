import { useQuiz } from "./context/QuizContext";

function Progress() {
  const { numOfQuestions, index, points, totalQuestionPoints, answer } =
    useQuiz();
  return (
    <header className="progress">
      <progress max={numOfQuestions} value={index + Number(answer !== null)} />
      <p>
        Question <strong>{index + 1}</strong>/ {numOfQuestions}
      </p>
      <p>
        <strong>{points}</strong>/{totalQuestionPoints}
      </p>
    </header>
  );
}

export default Progress;
