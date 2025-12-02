import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import './index.css';
import App from "./components/App.jsx";

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <>
      <div className="p-4 max-w-3xl mx-auto">
        <h1 className="text-4xl mb-12">Let's play trivia!</h1>
        <App />
      </div>
    </>
  </StrictMode>,
)
