const glassMl = 250;
let dailyGoal = 8;
let glass = 0;
let xp = 0;
let coins = 0;
let streak = 0;
let themeUnlocked = false;

const activityMultipliers = {
  low: 1.0,
  moderate: 1.1,
  high: 1.2
};

const tipMessages = [
  'Start with a full glass after waking up to energize your morning.',
  'Drinking water before meals helps digestion and clears your mind.',
  'Keep a reusable bottle nearby — it makes staying on track easier.',
  'Try a splash of citrus for a refreshing flavor without sugar.',
  'Every glass counts. Celebrate progress, not perfection.'
];

const countEl = document.getElementById('count');
const xpEl = document.getElementById('xp');
const coinsEl = document.getElementById('coins');
const streakEl = document.getElementById('streak');
const levelEl = document.getElementById('level');
const petEl = document.getElementById('pet');
const waterEl = document.getElementById('water');
const badgeEl = document.getElementById('badge');
const tipEl = document.getElementById('tip');
const logEl = document.getElementById('log');
const drinkBtn = document.getElementById('drinkBtn');
const unlockBtn = document.getElementById('unlockBtn');
const resetBtn = document.getElementById('resetBtn');
const heroGoalEl = document.getElementById('heroGoal');
const weightInput = document.getElementById('weightInput');
const activitySelect = document.getElementById('activitySelect');
const calcBtn = document.getElementById('calcBtn');
const recommendationEl = document.getElementById('recommendation');
const recommendedGoalEl = document.getElementById('recommendedGoal');

function getLevel() {
  if (xp >= 200) return 'Water Master';
  if (xp >= 100) return 'Hydration Hero';
  if (xp >= 40) return 'Rising Drinker';
  return 'Beginner';
}

function formatVolume(ml) {
  return `${(ml / 1000).toFixed(1)} L`;
}

function updateGoalDisplay() {
  heroGoalEl.innerText = `${dailyGoal} glasses`;
  recommendedGoalEl.innerText = `${dailyGoal} glasses • ${formatVolume(dailyGoal * glassMl)}`;
}

function updateInterface() {
  countEl.innerText = `${glass} / ${dailyGoal} glasses`;
  xpEl.innerText = `XP ${xp}`;
  coinsEl.innerText = `Coins ${coins}`;
  streakEl.innerText = `Streak ${streak}`;
  levelEl.innerText = `Level: ${getLevel()}`;
  petEl.innerText = glass === dailyGoal ? '😁' : glass >= Math.ceil(dailyGoal / 2) ? '🙂' : '😢';
  waterEl.style.height = `${Math.min(100, (glass / dailyGoal) * 100)}%`;
  tipEl.innerText = tipMessages[glass % tipMessages.length];
  updateGoalDisplay();

  if (glass === 0) {
    badgeEl.innerText = '—';
  }
}

function addLogEntry() {
  const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
  const entry = document.createElement('li');
  entry.textContent = `${timestamp} — Glass ${glass}`;

  if (logEl.querySelector('.empty')) {
    logEl.innerHTML = '';
  }

  logEl.prepend(entry);
}

function awardMilestone() {
  if (glass === 1) {
    badgeEl.innerText = '🥤 First glass';
  } else if (glass === Math.ceil(dailyGoal / 2)) {
    badgeEl.innerText = '⭐ Halfway there';
  } else if (glass === dailyGoal) {
    badgeEl.innerText = '🏆 Water Champion';
  }
}

function completeGoal() {
  streak += 1;
  coins += 50;
  xp += 100;
  updateInterface();
  setTimeout(() => {
    alert('Goal complete! +50 coins and +100 XP added.');
  }, 100);
}

function drinkWater() {
  if (glass >= dailyGoal) {
    alert('You already completed the daily goal. Great work!');
    return;
  }

  glass += 1;
  xp += 12;
  coins += 6;
  addLogEntry();
  awardMilestone();
  updateInterface();

  if (glass === dailyGoal) {
    completeGoal();
  }
}

function calculateGoal() {
  const weight = Number(weightInput.value);
  const activity = activitySelect.value;

  if (!weight || weight < 20) {
    alert('Please enter a valid body weight in kilograms.');
    return;
  }

  const dailyMl = Math.round(weight * 35 * activityMultipliers[activity]);
  const newGoal = Math.max(4, Math.min(16, Math.round(dailyMl / glassMl)));
  dailyGoal = newGoal;
  recommendationEl.innerText = `Based on ${weight} kg and ${activity} activity, your hydration target is ${formatVolume(dailyMl)}.`;
  updateInterface();
}

function unlockTheme() {
  if (themeUnlocked) {
    alert('Premium theme already unlocked!');
    return;
  }

  if (coins >= 50) {
    coins -= 50;
    themeUnlocked = true;
    document.body.classList.add('premium-theme');
    updateInterface();
    alert('Premium theme unlocked! Enjoy the new look.');
  } else {
    alert('Not enough coins yet — keep drinking to earn rewards.');
  }
}

function resetDay() {
  const confirmReset = confirm('Reset today’s progress and start fresh?');
  if (!confirmReset) return;

  glass = 0;
  xp = 0;
  logEl.innerHTML = '<li class="empty">No drinks logged yet. Tap “Drink water” to start.</li>';
  updateInterface();
}

drinkBtn.addEventListener('click', drinkWater);
unlockBtn.addEventListener('click', unlockTheme);
resetBtn.addEventListener('click', resetDay);
calcBtn.addEventListener('click', calculateGoal);

updateInterface();
