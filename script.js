
const expressions = {
  happy: {
    name: "HAPPY",
    description: "明るく親しみやすい笑顔",
    eyes: `<path d="M548 615 Q600 535 650 615"/><path d="M666 615 Q715 535 760 615"/>`,
    mouth: `<path d="M625 790 Q700 865 770 790"/>`,
    extras: ``
  },
  grin: {
    name: "BIG GRIN",
    description: "満面の笑み",
    eyes: `<path d="M548 615 Q600 570 650 615"/><path d="M666 615 Q715 570 760 615"/>`,
    mouth: `<path d="M625 770 Q700 900 785 770"/><path d="M655 820 Q700 850 755 820"/>`,
    extras: ``
  },
  wink: {
    name: "WINK",
    description: "片目を閉じたウインク",
    eyes: `<path d="M548 615 Q600 535 650 615"/><path d="M675 615 Q720 660 760 615"/>`,
    mouth: `<path d="M650 800 Q700 850 755 790"/>`,
    extras: ``
  },
  shy: {
    name: "SHY",
    description: "恥ずかしそうな表情",
    eyes: `<path d="M550 620 Q600 590 640 620"/><path d="M675 620 Q715 590 755 620"/>`,
    mouth: `<path d="M675 805 Q700 825 725 805"/>`,
    extras: `<path d="M540 700 l-22 18 M560 720 l-22 18 M765 700 l22 18 M745 720 l22 18"/>`
  },
  sad: {
    name: "SAD",
    description: "悲しい表情",
    eyes: `<path d="M548 620 Q600 680 650 620"/><path d="M670 620 Q720 680 760 620"/>`,
    mouth: `<path d="M650 865 Q700 805 755 865"/>`,
    extras: ``
  },
  angry: {
    name: "ANGRY",
    description: "怒った表情",
    eyes: `<path d="M545 650 L650 585"/><path d="M670 585 L765 650"/>`,
    mouth: `<path d="M650 835 L755 835"/>`,
    extras: ``
  },
  surprised: {
    name: "SURPRISED",
    description: "驚いた表情",
    eyes: `<ellipse cx="600" cy="615" rx="38" ry="55"/><ellipse cx="715" cy="615" rx="38" ry="55"/>`,
    mouth: `<ellipse cx="700" cy="825" rx="38" ry="58"/>`,
    extras: ``
  },
  sleepy: {
    name: "SLEEPY",
    description: "眠そうな表情",
    eyes: `<path d="M545 615 Q600 665 650 615"/><path d="M670 615 Q720 665 765 615"/>`,
    mouth: `<path d="M675 820 Q700 830 725 820"/>`,
    extras: ``
  },
  love: {
    name: "LOVE",
    description: "ハートの目",
    eyes: `<path d="M580 615 C540 570 590 535 610 585 C635 535 680 570 640 615 Z"/><path d="M690 615 C650 570 700 535 720 585 C745 535 790 570 750 615 Z"/>`,
    mouth: `<path d="M625 790 Q700 880 775 790"/>`,
    extras: ``
  },
  confused: {
    name: "CONFUSED",
    description: "困惑した表情",
    eyes: `<path d="M545 620 Q595 565 650 625"/><path d="M675 650 Q720 610 760 650"/>`,
    mouth: `<path d="M660 835 Q700 795 745 835"/>`,
    extras: ``
  },
  smirk: {
    name: "SMIRK",
    description: "ニヤリとした表情",
    eyes: `<path d="M548 620 Q600 565 650 620"/><path d="M670 620 Q720 585 760 625"/>`,
    mouth: `<path d="M630 835 Q700 850 780 770"/>`,
    extras: ``
  },
  neutral: {
    name: "NEUTRAL",
    description: "通常の表情",
    eyes: `<path d="M550 620 L650 620"/><path d="M670 620 L760 620"/>`,
    mouth: `<path d="M665 830 L740 830"/>`,
    extras: ``
  }
};

function setExpression(type) {
  const face = expressions[type];
  if (!face) return;

  document.getElementById("eyes").innerHTML = face.eyes;
  document.getElementById("mouth").innerHTML = face.mouth;
  document.getElementById("extras").innerHTML = face.extras;

  document.getElementById("face-name").textContent = face.name;
  document.getElementById("face-description").textContent = face.description;
  document.getElementById("status").textContent = "EMOTION: " + face.name;

  document.querySelectorAll("[data-face]").forEach(button => {
    button.classList.toggle("active", button.dataset.face === type);
  });
}

document.querySelectorAll("[data-face]").forEach(button => {
  button.addEventListener("click", () => {
    setExpression(button.dataset.face);
  });
});

document.getElementById("random").addEventListener("click", () => {
  const keys = Object.keys(expressions);
  setExpression(keys[Math.floor(Math.random() * keys.length)]);
});

document.getElementById("reset").addEventListener("click", () => {
  setExpression("happy");
});

setExpression("happy");
