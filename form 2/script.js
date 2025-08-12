// const steps = [
//   { id: "step-1", nextBtn: "next-btn-1" },
//   { id: "step-2", nextBtn: "next-btn-2" },
//   { id: "step-3" }
// ];

// let currentStep = 0;
// const submitBtn = document.querySelector("#submit-btn");
// const NameOfUser = document.querySelector("#name");
// const Email = document.querySelector("#email");
// const address = document.querySelector("#address");
// const city = document.querySelector("#city");
// const progressBar = document.getElementById('progress-bar');
// const progressText = document.getElementById('progress-text');
// const storedData = document.querySelector(".stored-info");
// const form = document.getElementById('multi-step-form');

// function easeContainer() {
//         window.onload = () => {
//         document.querySelector(".container").classList.add("smooth");
//     }
// }
// easeContainer();

// function updateProgressBar() {
//   const progress = ((currentStep + 1) / steps.length) * 100;
//   progressBar.style.width = `${progress}%`;
//   progressText.textContent = `Step ${currentStep + 1} of ${steps.length}`;
// }

// function showNextStep() {
//   const currentStepElement = document.getElementById(steps[currentStep].id);
//   currentStepElement.style.display = "none";
//   currentStep++;
//   const nextStepElement = document.getElementById(steps[currentStep].id);
//   nextStepElement.style.display = "block";
//   if ((currentStep + 1) === steps.length) {
//     const userName = NameOfUser.value.trim();
//     const emailOfUser = Email.value.trim();
//     const addressOfUser = address.value.trim();
//     const cityOfUser = city.value.trim();
//     storedData.innerHTML = `
//         <div class="info">
//             <p>Name: ${userName}</p><br>
//             <p>Email: ${emailOfUser}</p><br>
//             <p>Address: ${addressOfUser}</p><br>
//             <p>City: ${cityOfUser}</p>
//         </div>
//     `;
//   } else {
//     updateProgressBar();
//   }
//   updateProgressBar();
// }

// steps.forEach(step => {

//   if (step.nextBtn) {
//     const nextBtn = document.getElementById(step.nextBtn);
//     nextBtn.addEventListener('click', showNextStep);
//   }
// });

// form.addEventListener('submit', (e) => {
//   e.preventDefault();
//   console.log('Form submitted!');
//   // Handle form submission here
// });

// submitBtn.addEventListener("click", () => {
//     form.style.display = "none";
//     document.querySelector(".submit-form").style.display = "Block";
// });

// updateProgressBar();









let currentStep = 0;
const steps = [
  { id: "step-1", nextBtn: "next-btn-1", title: "Step 1: Contact Information" },
  { id: "step-2", nextBtn: "next-btn-2", title: "Step 2: Address" },
  { id: "step-3" }
];

const progressBar = document.getElementById('progress-bar');
const progressText = document.getElementById('progress-text');
const form = document.getElementById('multi-step-form');
const submitBtn = document.querySelector("#submit-btn");
const NameOfUser = document.querySelector("#name");
const Email = document.querySelector("#email");
const address = document.querySelector("#address");
const city = document.querySelector("#city");
const storedData = document.querySelector(".stored-info");

function validateInputs() {
  const name = NameOfUser.value.trim();
  const email = Email.value.trim();
  const addressValue = address.value.trim();
  const cityValue = city.value.trim();

  if (currentStep === 0) {
    return name !== "" && email !== "";
  } else if (currentStep === 1) {
    return addressValue !== "" && (cityValue !== "" || city.placeholder === "Optional");
  } else {
    return true;
  }
}

function updateProgressBar() {
  const progress = ((currentStep + 1) / steps.length) * 100;
  progressBar.style.width = `${progress}%`;
  progressText.textContent = `Step ${currentStep + 1} of ${steps.length}`;
}

function typeWriter(element, text) {
  let index = 0;
  function type() {
    if (index < text.length) {
      element.innerHTML += text.charAt(index);
      index++;
      setTimeout(type, 80);
    }
  }
  type();
}

function showNextStep() {
  if (validateInputs()) {
    const currentStepElement = document.getElementById(steps[currentStep].id);
    currentStepElement.style.display = "none";
    currentStep++;
    const nextStepElement = document.getElementById(steps[currentStep].id);
    nextStepElement.style.display = "block";
    nextStepElement.classList.add("smooth-on");

    const titleElement = nextStepElement.querySelector("h2");
    titleElement.innerHTML = "";
    if (currentStep < steps.length - 1) {
      typeWriter(titleElement, steps[currentStep].title);
    }

    if ((currentStep + 1) === steps.length) {
      const userName = NameOfUser.value.trim();
      const emailOfUser = Email.value.trim();
      const addressOfUser = address.value.trim();
      const cityOfUser = city.value.trim();
      storedData.innerHTML = `
          <div class="info">
              <p>Name: ${userName}</p><br>
              <p>Email: ${emailOfUser}</p><br>
              <p>Address: ${addressOfUser}</p><br>
              <p>City: ${cityOfUser}</p>
          </div>
      `;
    }
    updateProgressBar();
  }
}

steps.forEach(step => {
  if (step.nextBtn) {
    const nextBtn = document.getElementById(step.nextBtn);
    nextBtn.addEventListener('click', showNextStep);
    if (currentStep === 0 && step.id === "step-1") {
      nextBtn.disabled = true;
      NameOfUser.addEventListener("input", () => {
        if (validateInputs()) {
          nextBtn.disabled = false;
        } else {
          nextBtn.disabled = true;
        }
      });
      Email.addEventListener("input", () => {
        if (validateInputs()) {
          nextBtn.disabled = false;
        } else {
          nextBtn.disabled = true;
        }
      });
    } else if (currentStep === 1 && step.id === "step-2") {
      nextBtn.disabled = true;
      address.addEventListener("input", () => {
        if (validateInputs()) {
          nextBtn.disabled = false;
        } else {
          nextBtn.disabled = true;
        }
      });
      city.addEventListener("input", () => {
        if (validateInputs()) {
          nextBtn.disabled = false;
        } else {
          nextBtn.disabled = true;
        }
      });
    }
  }
});

submitBtn.addEventListener("click", () => {
  if (validateInputs()) {
    form.style.display = "none";
    document.querySelector(".submit-form").style.display = "Block";
  }
});

form.addEventListener('submit', (e) => {
  if (!validateInputs()) {
    e.preventDefault();
  } else {
    e.preventDefault();
    console.log('Form submitted!');
  }
});

const titleElement = document.querySelector("#step-1 h2");
typeWriter(titleElement, steps[0].title);
updateProgressBar();