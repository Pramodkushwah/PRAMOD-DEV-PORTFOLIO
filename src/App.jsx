
import { useState } from "react";
import { AnimatePresence } from "framer-motion";

import IntroReveal from "./sections/IntroReveal";
import Portfolio from "./sections/Portfolio";

import "./App.css";

function App() {
  // Controls whether the intro screen or portfolio is visible.
  const [entered, setEntered] = useState(false);

  return (
    <AnimatePresence mode="wait">

      {!entered ? (
        <IntroReveal
          key="intro"
          onEnter={() => setEntered(true)}
        />
      ) : (
        <Portfolio
          key="portfolio"
          onBack={() => setEntered(false)}
        />
      )}

    </AnimatePresence>
  );
}

export default App;
