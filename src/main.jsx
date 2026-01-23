import { StrictMode, useState } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from "./components/App.jsx";

function Main() {
  const [questionsLoaded, setQuestionsLoaded] = useState(false);

  return (
    <div className="p-4 max-w-sm mx-auto">
      {!questionsLoaded && <h1 className="text-4xl mb-12">Let's play trivia!</h1>}
      <App onQuestionsLoaded={setQuestionsLoaded} />
    </div>
  )
}

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <Main />
  </StrictMode>,
)
