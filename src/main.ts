import './style.css'

interface DiceState {
  dice: [number, number]
  rolling: boolean
}

const state: DiceState = {
  dice: [1, 1],
  rolling: false
}

function createPips(value: number): string {
  const pipPositions: Record<number, string[]> = {
    1: ['center'],
    2: ['top-right', 'bottom-left'],
    3: ['top-right', 'center', 'bottom-left'],
    4: ['top-left', 'top-right', 'bottom-left', 'bottom-right'],
    5: ['top-left', 'top-right', 'center', 'bottom-left', 'bottom-right'],
    6: ['top-left', 'top-right', 'middle-left', 'middle-right', 'bottom-left', 'bottom-right']
  }
  
  return pipPositions[value]
    .map(pos => `<span class="pip ${pos}"></span>`)
    .join('')
}

function renderDice(): void {
  const dice1 = document.getElementById('dice1')!
  const dice2 = document.getElementById('dice2')!
  const total = document.getElementById('total')!
  
  dice1.innerHTML = createPips(state.dice[0])
  dice2.innerHTML = createPips(state.dice[1])
  total.textContent = `Total: ${state.dice[0] + state.dice[1]}`
}

function randomDice(): number {
  return Math.floor(Math.random() * 6) + 1
}

async function roll(): Promise<void> {
  if (state.rolling) return
  
  state.rolling = true
  const rollBtn = document.getElementById('rollBtn')!
  const dice1 = document.getElementById('dice1')!
  const dice2 = document.getElementById('dice2')!
  
  rollBtn.classList.add('disabled')
  dice1.classList.add('rolling')
  dice2.classList.add('rolling')
  
  // Animate for ~1 second with rapid changes
  const duration = 1000
  const interval = 50
  const iterations = duration / interval
  
  for (let i = 0; i < iterations; i++) {
    state.dice = [randomDice(), randomDice()]
    renderDice()
    await new Promise(r => setTimeout(r, interval))
  }
  
  // Final result
  state.dice = [randomDice(), randomDice()]
  renderDice()
  
  dice1.classList.remove('rolling')
  dice2.classList.remove('rolling')
  rollBtn.classList.remove('disabled')
  state.rolling = false
}

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `
  <div class="dice-roller">
    <h1>🎲 Dice Roller</h1>
    <div class="dice-container">
      <div class="dice" id="dice1"></div>
      <div class="dice" id="dice2"></div>
    </div>
    <div class="total" id="total">Total: 2</div>
    <button id="rollBtn" type="button">Roll Dice!</button>
  </div>
`

renderDice()
document.getElementById('rollBtn')!.addEventListener('click', roll)
