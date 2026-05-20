let audioUrl = "";
let audio = null;
let isPlaying = false;
let firstInteractionMusicEnabled = false;

// Carga los datos personalizados y los inserta en la pagina.
const fetchData = () => {
  fetch("wishes.json")
    .then((data) => data.json())
    .then((data) => {
      dataArr = Object.keys(data);
      dataArr.map((customData) => {
        if (data[customData] !== "") {
          if (customData === "imagePath") {
            document
              .querySelector(`[data-node-name="${customData}"]`)
              .setAttribute("src", data[customData]);
          } else if (customData === "fonts") {
            data[customData].forEach((font) => {
              if (font.path) {
                const link = document.createElement("link");
                link.rel = "stylesheet";
                link.href = font.path;
                document.head.appendChild(link);
              }
            });
          } else if (customData === "music") {
            audioUrl = data[customData];
            audio = new Audio(audioUrl);
            audio.preload = "auto";
            startMusic();
            enableMusicOnFirstInteraction();
          } else {
            const target = document.querySelector(
              `[data-node-name="${customData}"]`
            );

            if (target) {
              target.innerText = data[customData];
            }
          }
        }

        // Cuando termina la carga de datos, prepara el boton de inicio.
        if (dataArr.length === dataArr.indexOf(customData) + 1) {
          document
            .querySelector("#startButton")
            .addEventListener("click", () => {
              document.querySelector(".startSign").style.display = "none";
              animationTimeline();
            });
          // animationTimeline()
        }
      });
    });
};

// Linea de tiempo de la animacion.
const animationTimeline = () => {
  // Divide los textos en letras para poder animarlas una por una.
  const textBoxChars = document.getElementsByClassName("hbd-chatbox")[0];
  const hbd = document.getElementsByClassName("wish-hbd")[0];

  textBoxChars.innerHTML = splitTextIntoSpans(textBoxChars.innerText);

  hbd.innerHTML = hbd.innerText
    .split("\n")
    .map((line) => `<div class="wish-line">${splitTextIntoSpans(line)}</div>`)
    .join("");

  const ideaTextTrans = {
    opacity: 0,
    y: -20,
    rotationX: 5,
    skewX: "15deg",
  };

  const ideaTextTransLeave = {
    opacity: 0,
    y: 20,
    rotationY: 5,
    skewX: "-15deg",
  };

  const tl = new TimelineMax();

  tl.to(".container", 0.1, {
    visibility: "visible",
  })
    .from(".one", 0.7, {
      opacity: 0,
      y: 10,
    })
    .from(".two", 0.4, {
      opacity: 0,
      y: 10,
    })
    .to(
      ".one",
      0.7,
      {
        opacity: 0,
        y: 10,
      },
      "+=2.5"
    )
    .to(
      ".two",
      0.7,
      {
        opacity: 0,
        y: 10,
      },
      "-=1"
    )
    .from(".three", 0.7, {
      opacity: 0,
      y: 10,
      // scale: 0.7
    })
    .to(
      ".three",
      0.7,
      {
        opacity: 0,
        y: 10,
      },
      "+=2"
    )
    .from(".four", 0.7, {
      scale: 0.2,
      opacity: 0,
    })
    .from(".fake-btn", 0.3, {
      scale: 0.2,
      opacity: 0,
    })
    .staggerTo(
      ".hbd-chatbox span",
      0.5,
      {
        visibility: "visible",
      },
      0.05
    )
    .to(".fake-btn", 0.1, {
      backgroundColor: "#8FE3B6",
    })
    .to(
      ".four",
      0.5,
      {
        scale: 0.2,
        opacity: 0,
        y: -150,
      },
      "+=0.7"
    )
    .from(".idea-1", 0.7, ideaTextTrans)
    .to(".idea-1", 0.7, ideaTextTransLeave, "+=1.5")
    .from(".idea-2", 0.7, ideaTextTrans)
    .to(".idea-2", 0.7, ideaTextTransLeave, "+=1.5")
    .from(".idea-3", 0.7, ideaTextTrans)
    .to(".idea-3 strong", 0.5, {
      scale: 1.2,
      x: 10,
      backgroundColor: "rgb(21, 161, 237)",
      color: "#fff",
    })
    .to(".idea-3", 0.7, ideaTextTransLeave, "+=1.5")
    .from(".idea-4", 0.7, ideaTextTrans)
    .to(".idea-4", 0.7, ideaTextTransLeave, "+=1.5")
    .from(
      ".idea-5",
      0.7,
      {
        rotationX: 15,
        rotationZ: -10,
        skewY: "-5deg",
        y: 50,
        z: 10,
        opacity: 0,
      },
      "+=0.5"
    )
    .to(
      ".idea-5 .smiley",
      0.7,
      {
        rotation: 90,
        x: 8,
      },
      "+=0.4"
    )
    .to(
      ".idea-5",
      0.7,
      {
        scale: 0.2,
        opacity: 0,
      },
      "+=2"
    )
    .staggerFrom(
      ".idea-6 span",
      0.8,
      {
        scale: 3,
        opacity: 0,
        rotation: 15,
        ease: Expo.easeOut,
      },
      0.2
    )
    .staggerTo(
      ".idea-6 span",
      0.8,
      {
        scale: 3,
        opacity: 0,
        rotation: -15,
        ease: Expo.easeOut,
      },
      0.2,
      "+=1"
    )
    .staggerFromTo(
      ".baloons img",
      2.5,
      {
        opacity: 0.9,
        y: 1400,
      },
      {
        opacity: 1,
        y: -1000,
      },
      0.2
    )
    .fromTo(
      ".birthday-photo-frame",
      0.5,
      {
        scale: 3.5,
        opacity: 0,
        x: 25,
        y: -25,
        rotationZ: -45,
      },
      {
        scale: 1,
        opacity: 1,
        x: 0,
        y: 0,
        rotationZ: -1,
      },
      "-=2"
    )
    .staggerFrom(
      ".wish-hbd span",
      0.7,
      {
        opacity: 0,
        y: -50,
        // scale: 0.3,
        rotation: 150,
        skewX: "30deg",
        ease: Elastic.easeOut.config(1, 0.5),
      },
      0.1
    )
    .staggerFromTo(
      ".wish-hbd span",
      0.7,
      {
        scale: 1.4,
        rotationY: 150,
      },
      {
        scale: 1,
        rotationY: 0,
        color: "#ff69b4",
        ease: Expo.easeOut,
      },
      0.1,
      "party"
    )
    .from(
      ".wish h5",
      0.5,
      {
        opacity: 0,
        y: 10,
        skewX: "-15deg",
      },
      "party"
    )
    .staggerTo(
      ".eight svg",
      1.5,
      {
        visibility: "visible",
        opacity: 0,
        scale: 80,
        repeat: 3,
        repeatDelay: 1.4,
      },
      0.3
    )
    .to(".six", 0.5, {
      opacity: 0,
      y: 30,
      zIndex: "-1",
    })
    .staggerFrom(".nine p", 1, ideaTextTrans, 1.2)
    .to(
      ".last-smile",
      0.5,
      {
        rotation: 90,
      },
      "+=1"
    );

  // tl.seek("currentStep");
  // tl.timeScale(2);

  // Reinicia la animacion al hacer clic.
  const replayBtn = document.getElementById("replay");
  replayBtn.addEventListener("click", () => {
    tl.restart();
  });
};

// Ejecuta la carga de datos y luego deja lista la animacion.
fetchData();
createHeartRain();

const playPauseButton = document.getElementById("playPauseButton");

document.getElementById("startButton").addEventListener("click", () => {
  if (audio) {
    startMusic();
  }
});

playPauseButton.addEventListener("click", () => {
  if (audio) {
    togglePlay(!isPlaying);
  }
});

function togglePlay(play) {
  if (!audio) return;

  if (!play) {
    audio.pause();
    setPlayingState(false);
    return;
  }

  startMusic();
}

function startMusic() {
  if (!audio) return;

  const playPromise = audio.play();

  if (playPromise && typeof playPromise.then === "function") {
    playPromise
      .then(() => setPlayingState(true))
      .catch(() => setPlayingState(false));
  } else {
    setPlayingState(true);
  }
}

function enableMusicOnFirstInteraction() {
  if (firstInteractionMusicEnabled) return;

  firstInteractionMusicEnabled = true;
  document.addEventListener("pointerdown", startMusic, { once: true });
  document.addEventListener("keydown", startMusic, { once: true });
}

function setPlayingState(play) {
  isPlaying = play;
  playPauseButton.classList.toggle("playing", play);
}

function splitTextIntoSpans(text) {
  return `<span>${text.split("").join("</span><span>")}</span>`;
}

function createHeartRain() {
  const heartRain = document.createElement("div");
  heartRain.className = "heart-rain";

  for (let i = 0; i < 22; i++) {
    const heart = document.createElement("span");
    const size = 8 + Math.random() * 12;

    heart.className = "falling-heart";
    heart.style.setProperty("--left", `${Math.random() * 100}%`);
    heart.style.setProperty("--size", `${size}px`);
    heart.style.setProperty("--duration", `${10 + Math.random() * 10}s`);
    heart.style.setProperty("--delay", `${Math.random() * -18}s`);
    heart.style.setProperty("--drift", `${Math.random() * 90 - 45}px`);
    heart.style.setProperty("--opacity", `${0.18 + Math.random() * 0.18}`);
    heartRain.appendChild(heart);
  }

  document.body.appendChild(heartRain);
}
