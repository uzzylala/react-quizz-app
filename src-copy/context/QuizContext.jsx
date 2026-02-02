import { createContext, useContext, useEffect, useReducer } from "react";

const QuizContext = createContext();

const initialState = {
  questions: [],
  //loading, error, ready, active, finished
  status: "loading",
  index: 0,
  answer: null,
  points: 0,
  highscore: 0,
  secondsRemaining: null,
};

const TIME_PER_QUESTION = 20;

function reducer(state, action) {
  switch (action.type) {
    case "dataRecieved":
      return { ...state, questions: action.payload, status: "ready" };
    case "dataFailed":
      return { ...state, status: "error" };
    case "startQuiz":
      return {
        ...state,
        status: "active",
        secondsRemaining: state.questions.length * TIME_PER_QUESTION,
      };
    case "newAnswer": {
      const question = state.questions.at(state.index);
      // const question = state.questions[0];
      // console.log(state.questions);
      return {
        ...state,
        answer: action.payload,
        points:
          action.payload === question.correctOption
            ? state.points + question.points
            : state.points,
      };
    }
    case "nextQuestion":
      return { ...state, index: state.index + 1, answer: null };
    case "finishQuestion":
      return {
        ...state,
        status: "finished",
        highscore:
          state.points > state.highscore ? state.points : state.highscore,
      };
    case "ticktock":
      return {
        ...state,
        secondsRemaining: state.secondsRemaining - 1,
        status: state.secondsRemaining === 0 ? "finished" : state.status,
      };
    case "restartQuiz":
      return { ...initialState, questions: state.questions, status: "ready" };
    default:
      throw new Error("action unknown");
  }
}

function QuizProvider({ children }) {
  const [
    { questions, status, index, answer, points, highscore, secondsRemaining },
    dispatch,
  ] = useReducer(reducer, initialState);

  const numOfQuestions = questions.length;

  const totalQuestionPoints = questions.reduce(
    (prev, current) => prev + current.points,
    0,
  );
  // console.log(totalQuestionPoints);

  useEffect(() => {
    async function fetchQuestions() {
      try {
        const res = await fetch(
          "https://my-json-server.typicode.com/uzzylala/my-json-data/questions",
        );
        const data = await res.json();
        dispatch({ type: "dataRecieved", payload: data });
      } catch (err) {
        console.log(err, dispatch({ type: "dataFailed" }));
      }
    }
    fetchQuestions();
  }, []);

  return (
    <QuizContext.Provider
      value={{
        questions,
        status,
        numOfQuestions,
        index,
        totalQuestionPoints,
        answer,
        points,
        secondsRemaining,
        highscore,
        dispatch,
      }}
    >
      {children}
    </QuizContext.Provider>
  );
}

function useQuiz() {
  const context = useContext(QuizContext);
  if (context === undefined) {
    throw new Error("Contxt used out of Provider");
  }
  return context;
}

export { QuizProvider, useQuiz };
