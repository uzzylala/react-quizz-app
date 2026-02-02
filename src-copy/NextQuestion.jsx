import { useQuiz } from "./context/QuizContext";

function NextQuestion() {
  const { answer, index, numOfQuestions, dispatch } = useQuiz();

  if (answer === null) return null;

  if (index < numOfQuestions - 1)
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "nextQuestion" })}
      >
        Next Question
      </button>
    );

  if (index === numOfQuestions - 1)
    return (
      <button
        className="btn btn-ui"
        onClick={() => dispatch({ type: "finishQuestion" })}
      >
        Finish
      </button>
    );
}

export default NextQuestion;
