import { useQuiz } from "./context/QuizContext";
//missing index
function Questions() {
  const { questions, index } = useQuiz();
  console.log(questions[index].question);
  return (
    <div>
      <h4>{questions[index].question}</h4>
      <Option />
    </div>
  );
}

export default Questions;

function Option() {
  const { questions, index, dispatch, answer } = useQuiz();
  const hasAnswered = answer !== null;
  // console.log(answer);
  return (
    <div className="options">
      {questions[index].options.map((opt, i) => (
        <button
          className={`btn btn-option ${i === answer ? "answer" : ""} ${
            hasAnswered
              ? i === questions[index].correctOption
                ? "correct"
                : "wrong"
              : ""
          }`}
          key={opt}
          onClick={() => dispatch({ type: "newAnswer", payload: i })}
          disabled={hasAnswered}
        >
          {opt}
        </button>
      ))}
    </div>
  );
}
