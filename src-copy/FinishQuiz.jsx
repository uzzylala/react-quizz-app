import { useQuiz } from "./context/QuizContext";

function FinishQuiz() {
  const { points, totalQuestionPoints, highscore, dispatch } = useQuiz();

  const percentage = (points / totalQuestionPoints) * 100;
  return (
    <>
      <p className="result">
        You scored <strong>{points}</strong> out of {totalQuestionPoints} (
        {Math.ceil(percentage)}%)
      </p>
      <p className="highscore">Highscore: {highscore} points</p>
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "restartQuiz" })}
      >
        Restart Quiz
      </button>
    </>
  );
}

export default FinishQuiz;
