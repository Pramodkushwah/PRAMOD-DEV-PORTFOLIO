
/*
===========================================================
PROJECT: PRAMOD.DEV
FILE: IntroReveal.jsx

PURPOSE:
Interactive portfolio introduction screen.

FEATURES:
1. Premium introduction screen
2. Real avatar image integration
3. Dark avatar background
4. Mouse-following face reveal
5. Circular spotlight animation
6. Framer Motion entrance animation
7. Enter Portfolio button
8. Touch device support
===========================================================
*/


// =========================================================
// 1. IMPORTS
// =========================================================

// useRef:
// HTML element ko directly access karne ke liye.

import { useRef, useState } from "react";

// motion:
// Smooth animations ke liye.

import { motion } from "framer-motion";

// Icons:
import {
  ArrowUpRight,
  ArrowDown
} from "lucide-react";


// =========================================================
// 2. COMPONENT
// =========================================================

function IntroReveal({ onEnter }) {


  // =======================================================
  // 3. REFS AND STATES
  // =======================================================

  // Portrait container ka reference.

  const portraitRef = useRef(null);


  // Mouse position store karne ke liye state.

  const [mouse, setMouse] = useState(null);


  // Touch device par reveal position store karne ke liye.

  const [isTouch, setIsTouch] = useState(false);


  // =======================================================
  // 4. MOUSE MOVE HANDLER
  // =======================================================

  const handleMouseMove = (event) => {

    // Agar portrait container available nahi hai
    // toh function stop kar do.

    if (!portraitRef.current) return;


    // Container ki exact position aur dimensions.

    const rect =
      portraitRef.current.getBoundingClientRect();


    // Cursor position ko container ke relative calculate karo.

    const x = event.clientX - rect.left;

    const y = event.clientY - rect.top;


    // Mouse coordinates update karo.

    setMouse({
      x,
      y
    });

  };


  // =======================================================
  // 5. MOUSE LEAVE HANDLER
  // =======================================================

  const handleMouseLeave = () => {

    // Cursor bahar jaane par reveal hide kar do.

    setMouse(null);

  };


  // =======================================================
  // 6. TOUCH HANDLER
  // =======================================================

  const handleTouch = (event) => {

    if (!portraitRef.current) return;

    // Touch interaction active hai.

    setIsTouch(true);

    // Container dimensions.

    const rect =
      portraitRef.current.getBoundingClientRect();

    // First touch ki position.

    const touch = event.touches[0];

    // Relative coordinates.

    const x = touch.clientX - rect.left;

    const y = touch.clientY - rect.top;

    // Reveal update.

    setMouse({
      x,
      y
    });

  };


  // =======================================================
  // 7. REVEAL CIRCLE SIZE
  // =======================================================

  // Desktop aur mobile par reveal circle ka radius.

  const revealRadius = isTouch ? 100 : 125;


  // =======================================================
  // 8. JSX RETURN
  // =======================================================

  return (

    <motion.section

      className="intro-screen"

      // Initial animation state.

      initial={{
        opacity: 0,
        y: 20
      }}

      // Final animation state.

      animate={{
        opacity: 1,
        y: 0
      }}

      // Animation duration.

      transition={{
        duration: 0.9,
        ease: "easeOut"
      }}

    >


      {/* =================================================
          SECTION 1: HEADER
      ================================================= */}

      <header className="intro-header">


        {/* Website logo */}

        <div className="brand">

          PRAMOD<span>.DEV</span>

        </div>


        {/* Header right text */}

        <p className="intro-label">

          PORTFOLIO EXPERIENCE · 2026

        </p>

      </header>



      {/* =================================================
          SECTION 2: MAIN CONTENT
      ================================================= */}

      <div className="intro-content">


        {/* ===============================================
            2.1 INTRODUCTION HEADING
        =============================================== */}

        <motion.div

          className="intro-heading"

          initial={{
            opacity: 0,
            y: 30
          }}

          animate={{
            opacity: 1,
            y: 0
          }}

          transition={{
            delay: 0.2,
            duration: 0.8
          }}

        >


          {/* Small heading */}

          <span className="eyebrow">

            AN INTRODUCTION TO

          </span>


          {/* Main title */}

          <h1>

            THE PERSON

            <br />

            BEHIND THE <span>CODE.</span>

          </h1>


          {/* Description */}

          <p>

            Every great digital experience starts
            with a creative mind.

          </p>

        </motion.div>



        {/* ===============================================
            2.2 INTERACTIVE PORTRAIT
        =============================================== */}

        <motion.div

          className="portrait-container"

          ref={portraitRef}

          // Desktop mouse interaction.

          onPointerMove={(event) => {

            if (event.pointerType === "mouse") {

              setIsTouch(false);

              handleMouseMove(event);

            }

          }}

          onPointerLeave={handleMouseLeave}

          // Mobile touch interaction.

          onTouchStart={handleTouch}

          onTouchMove={handleTouch}

          onTouchEnd={handleMouseLeave}

          initial={{
            opacity: 0,
            scale: 0.95
          }}

          animate={{
            opacity: 1,
            scale: 1
          }}

          transition={{
            delay: 0.35,
            duration: 0.8
          }}

        >


          {/* ===========================================
              LAYER 1: DARK AVATAR
          =========================================== */}

          {/*
            Ye image permanently background mein visible
            rahegi.

            Brightness filter se image dark dikhegi.
          */}

          <div className="portrait-dark">

            <img

              src="/images/pramod-avatar.webp"

              alt="Pramod dark portrait"

              draggable="false"

              style={{

                width: "100%",

                height: "100%",

                objectFit: "cover",

                objectPosition: "center top",

                filter: "brightness(0.30) saturate(0.85)"

              }}

            />

          </div>



          {/* ===========================================
              LAYER 2: ORIGINAL AVATAR REVEAL
          =========================================== */}

          {/*
            Jab mouse move karega tab circular area ke
            andar original bright image reveal hogi.
          */}

          <div

            className="portrait-reveal"

            style={{

              clipPath: mouse

                ? `circle(
                    ${revealRadius}px
                    at ${mouse.x}px ${mouse.y}px
                  )`

                : "circle(0px at 50% 50%)"

            }}

          >

            <img

              src="/images/pramod-avatar.webp"

              alt="Pramod original portrait"

              draggable="false"

              style={{

                width: "100%",

                height: "100%",

                objectFit: "cover",

                objectPosition: "center top"

              }}

            />

          </div>



          {/* ===========================================
              LAYER 3: SPOTLIGHT RING
          =========================================== */}

          {/*
            Cursor ke around purple circular border.
          */}

          {mouse && (

            <div

              className="spotlight-ring"

              style={{

                left: mouse.x,

                top: mouse.y

              }}

            />

          )}

        </motion.div>



        {/* ===============================================
            2.3 ENTER PORTFOLIO BUTTON
        =============================================== */}

        <motion.div

          className="intro-bottom"

          initial={{
            opacity: 0,
            y: 20
          }}

          animate={{
            opacity: 1,
            y: 0
          }}

          transition={{
            delay: 0.6,
            duration: 0.7
          }}

        >


          {/* Interaction instruction */}

          <p className="reveal-hint">

            MOVE YOUR CURSOR TO DISCOVER ME

          </p>


          {/* Main CTA */}

          <button

            className="enter-button"

            onClick={onEnter}

          >

            ENTER PORTFOLIO

            <ArrowUpRight size={18} />

          </button>

        </motion.div>

      </div>



      {/* =================================================
          SECTION 3: FOOTER
      ================================================= */}

      <footer className="intro-footer">


        {/* Left footer */}

        <span>

          CREATIVE DEVELOPER

        </span>


        {/* Right footer */}

        <span>

          SCROLL TO EXPLORE

          <ArrowDown size={14} />

        </span>

      </footer>


    </motion.section>

  );

}


// =========================================================
// 9. EXPORT COMPONENT
// =========================================================

export default IntroReveal;
