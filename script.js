const lineupBtn = document.getElementById("lineup-btn")
const statsBtn = document.getElementById("stats-btn")

const lineupSection = document.getElementById("lineup-section")
const statsSection = document.getElementById("stats-section")

lineupBtn.addEventListener("click", () => {

  lineupSection.classList.remove("hidden")
  statsSection.classList.add("hidden")

  lineupBtn.classList.add("active")
  statsBtn.classList.remove("active")

})

statsBtn.addEventListener("click", () => {

  statsSection.classList.remove("hidden")
  lineupSection.classList.add("hidden")

  statsBtn.classList.add("active")
  lineupBtn.classList.remove("active")

})