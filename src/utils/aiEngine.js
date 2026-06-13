// Simulated AI Engine - rule-based NLP heuristics for journal analysis
// and personalized wellness coaching. Designed to feel like an AI assistant.

const MOOD_META = {
  Happy: { emoji: '😄', score: 9, color: '#22c55e' },
  Motivated: { emoji: '🚀', score: 8, color: '#3b82f6' },
  Calm: { emoji: '😌', score: 8, color: '#2a9d8f' },
  Stressed: { emoji: '😰', score: 4, color: '#f59e0b' },
  Anxious: { emoji: '😟', score: 3, color: '#f97316' },
  'Burned Out': { emoji: '🥱', score: 2, color: '#ef4444' },
  Sad: { emoji: '😢', score: 3, color: '#6366f1' },
  Frustrated: { emoji: '😤', score: 3, color: '#dc2626' },
};

export function getMoodMeta(mood) {
  return MOOD_META[mood] || { emoji: '🙂', score: 5, color: '#94a3b8' };
}

export const MOOD_OPTIONS = Object.keys(MOOD_META);

const POSITIVE_WORDS = [
  'happy', 'good', 'great', 'confident', 'productive', 'progress', 'calm',
  'relaxed', 'motivated', 'excited', 'proud', 'grateful', 'hopeful', 'focused',
  'energized', 'win', 'improved', 'better', 'love', 'enjoyed', 'accomplished',
];

const NEGATIVE_WORDS = [
  'stress', 'stressed', 'anxious', 'anxiety', 'tired', 'exhausted', 'worried',
  'fail', 'failure', 'overwhelmed', 'pressure', 'sad', 'depressed', 'lonely',
  'angry', 'frustrated', 'hopeless', 'panic', 'cry', 'crying', 'scared',
  'afraid', 'burnout', 'burned out', 'sleep', 'sleepless', 'pain', 'hate',
  'worthless', 'give up', "can't", 'cant', 'unable', 'behind', 'doubt',
];

const CRISIS_WORDS = [
  'suicide', 'kill myself', 'end my life', 'want to die', 'self harm',
  'self-harm', 'no point living', 'better off dead', "don't want to live",
];

function countMatches(text, words) {
  const lower = text.toLowerCase();
  return words.reduce((acc, w) => acc + (lower.includes(w) ? 1 : 0), 0);
}

export function detectCrisisLanguage(text) {
  return countMatches(text, CRISIS_WORDS) > 0;
}

// Analyze a single journal entry + check-in data
export function analyzeJournal({ mood, stress, energy, journal }) {
  const text = journal || '';
  const posCount = countMatches(text, POSITIVE_WORDS);
  const negCount = countMatches(text, NEGATIVE_WORDS);

  const moodScore = getMoodMeta(mood).score;
  // Combine mood score, stress, energy and journal sentiment into one index
  let sentimentScore = moodScore * 10 - stress * 4 + energy * 2 + posCount * 5 - negCount * 6;
  sentimentScore = Math.max(0, Math.min(100, Math.round(sentimentScore)));

  // Emotional Summary
  let emotionalSummary;
  if (sentimentScore >= 70) {
    emotionalSummary = `You seem to be in a positive headspace today. Your mood "${mood}" combined with your journal tone suggests good emotional balance and resilience.`;
  } else if (sentimentScore >= 45) {
    emotionalSummary = `Your entry reflects a mixed emotional state — some positivity, but also signs of pressure. This is completely normal during exam preparation.`;
  } else {
    emotionalSummary = `Your journal and check-in suggest you're going through a tough phase emotionally. Stress and fatigue seem to be weighing on you right now, and that's okay — you're not alone.`;
  }

  // Stress Indicators
  const stressIndicators = [];
  if (stress >= 7) stressIndicators.push('High self-reported stress level (7+/10)');
  if (energy <= 3) stressIndicators.push('Low energy levels reported');
  if (negCount >= 2) stressIndicators.push(`Detected ${negCount} stress-related keywords in your journal (e.g. tired, overwhelmed, pressure)`);
  if (['Anxious', 'Stressed', 'Burned Out', 'Frustrated', 'Sad'].includes(mood)) {
    stressIndicators.push(`Mood logged as "${mood}", often linked to exam pressure and overload`);
  }
  if (text.toLowerCase().includes('sleep')) stressIndicators.push('Possible sleep-related concerns mentioned');
  if (stressIndicators.length === 0) stressIndicators.push('No major stress indicators detected — great job maintaining balance!');

  // Positive Insights
  const positiveInsights = [];
  if (posCount > 0) positiveInsights.push(`Found ${posCount} positive expression(s) in your journal — a good sign of self-awareness and optimism`);
  if (energy >= 7) positiveInsights.push('Your energy levels are strong — great time to tackle challenging topics');
  if (['Happy', 'Motivated', 'Calm'].includes(mood)) positiveInsights.push(`Your "${mood}" mood is a great foundation for productive, focused study sessions`);
  if (stress <= 4) positiveInsights.push('Your stress levels are well within a healthy range');
  if (positiveInsights.length === 0) positiveInsights.push('Even on tough days, simply checking in shows commitment to your wellbeing — that matters!');

  // Suggested Actions
  const suggestedActions = generateSuggestedActions({ mood, stress, energy, sentimentScore });

  return {
    sentimentScore,
    emotionalSummary,
    stressIndicators,
    positiveInsights,
    suggestedActions,
    isCrisis: detectCrisisLanguage(text) || stress >= 9,
  };
}

function generateSuggestedActions({ mood, stress, energy, sentimentScore }) {
  const actions = [];

  if (stress >= 7) {
    actions.push('Try a 5-minute box breathing exercise (4-4-4-4 pattern) to calm your nervous system');
    actions.push('Take a 15-20 minute break away from study materials — go for a short walk');
  }
  if (energy <= 3) {
    actions.push('Consider an early sleep schedule tonight — aim for 7-8 hours');
    actions.push('Try light stretching or a power nap (max 20 mins) to restore energy');
  }
  if (['Anxious', 'Stressed', 'Frustrated'].includes(mood)) {
    actions.push('Write down 3 things within your control today and focus only on those');
  }
  if (mood === 'Sad' || mood === 'Burned Out') {
    actions.push('Reach out to a friend, family member, or mentor for a short, supportive conversation');
  }
  if (sentimentScore >= 70) {
    actions.push('Channel this positive energy into your most challenging subject today');
    actions.push('Keep a gratitude note — write 1 thing that went well to revisit on harder days');
  }
  if (actions.length === 0) {
    actions.push('Maintain your current routine — it seems to be working well for you');
    actions.push('Stay hydrated and take regular 5-minute breaks every 45-50 minutes of study');
  }

  return actions.slice(0, 4);
}

// Weekly pattern analysis across all logs
export function analyzeWeeklyPatterns(logs) {
  if (logs.length === 0) {
    return {
      avgMood: 0,
      avgStress: 0,
      avgEnergy: 0,
      wellnessScore: 0,
      trend: 'neutral',
      insight: 'Start logging your mood daily to unlock personalized wellness insights!',
    };
  }

  const recent = logs.slice(-7);
  const avgMood = recent.reduce((a, l) => a + getMoodMeta(l.mood).score, 0) / recent.length;
  const avgStress = recent.reduce((a, l) => a + l.stress, 0) / recent.length;
  const avgEnergy = recent.reduce((a, l) => a + l.energy, 0) / recent.length;

  const wellnessScore = Math.round(
    Math.max(0, Math.min(100, avgMood * 6 + avgEnergy * 4 - avgStress * 4))
  );

  let trend = 'stable';
  if (recent.length >= 3) {
    const firstHalf = recent.slice(0, Math.floor(recent.length / 2));
    const secondHalf = recent.slice(Math.floor(recent.length / 2));
    const avgFirst = firstHalf.reduce((a, l) => a + getMoodMeta(l.mood).score - l.stress, 0) / firstHalf.length;
    const avgSecond = secondHalf.reduce((a, l) => a + getMoodMeta(l.mood).score - l.stress, 0) / secondHalf.length;
    if (avgSecond > avgFirst + 0.5) trend = 'improving';
    else if (avgSecond < avgFirst - 0.5) trend = 'declining';
  }

  let insight;
  if (wellnessScore >= 70) {
    insight = `Your wellness score is excellent (${wellnessScore}/100)! Your mood and energy levels indicate a healthy balance between study and self-care. Keep it up!`;
  } else if (wellnessScore >= 45) {
    insight = `Your wellness score is moderate (${wellnessScore}/100). There's room to build in more recovery time — consider adding short breaks and mindfulness sessions to your routine.`;
  } else {
    insight = `Your wellness score (${wellnessScore}/100) suggests elevated stress recently. We recommend prioritizing rest, talking to someone you trust, and using the AI Wellness Coach for support strategies.`;
  }

  if (trend === 'improving') insight += ' Great news — your emotional trend is improving compared to earlier this week! 📈';
  if (trend === 'declining') insight += ' Your trend shows increasing stress this week — it might help to slow down and recharge. 📉';

  return { avgMood: avgMood.toFixed(1), avgStress: avgStress.toFixed(1), avgEnergy: avgEnergy.toFixed(1), wellnessScore, trend, insight };
}

// AI Wellness Coach recommendations
export function getCoachRecommendations({ mood, stress, energy }) {
  const copingStrategies = [];
  const balanceTips = [];
  const motivation = [];

  // Coping strategies based on mood/stress
  if (stress >= 7 || ['Anxious', 'Stressed', 'Burned Out'].includes(mood)) {
    copingStrategies.push('Practice the 4-7-8 breathing technique: inhale 4s, hold 7s, exhale 8s — repeat 4 times');
    copingStrategies.push('Try progressive muscle relaxation: tense and release each muscle group for 5 seconds');
    copingStrategies.push('Use the "5-4-3-2-1" grounding technique to reconnect with the present moment');
  } else {
    copingStrategies.push('Maintain your momentum with the Pomodoro technique: 25 min focus, 5 min break');
    copingStrategies.push('Practice gratitude journaling — note 3 wins from today, big or small');
    copingStrategies.push('Try light physical activity like a 10-minute walk between study sessions');
  }

  // Study-life balance
  if (energy <= 4) {
    balanceTips.push('Schedule your hardest subject during your peak energy hours (often mornings)');
    balanceTips.push('Avoid back-to-back study marathons — alternate subjects every 90 minutes');
  } else {
    balanceTips.push('Block out at least 1 hour daily for a non-academic hobby or activity');
    balanceTips.push('Set a "no-study" cutoff time each evening to protect your sleep schedule');
  }
  balanceTips.push('Stay connected — schedule short calls with friends or family during breaks');

  // Motivation messages
  const motivationPool = [
    "Every topper was once a beginner who didn't give up. Your consistency today builds your success tomorrow.",
    "Your worth isn't defined by one exam. You are capable, resilient, and growing every single day.",
    "Progress, not perfection. Small consistent efforts compound into extraordinary results.",
    "It's okay to rest. Rest is part of the process, not a deviation from it.",
    "You've overcome 100% of your bad days so far. That's a perfect track record worth remembering.",
    "Focus on what you can control today — your effort, attitude, and choices. The rest will follow.",
  ];
  // Pick 2 based on a simple hash for variety but determinism
  const seed = (mood.length + stress + energy) % motivationPool.length;
  motivation.push(motivationPool[seed]);
  motivation.push(motivationPool[(seed + 3) % motivationPool.length]);

  const breathingExercise = {
    name: '4-7-8 Calming Breath',
    steps: [
      'Sit comfortably and relax your shoulders',
      'Inhale quietly through your nose for 4 seconds',
      'Hold your breath for 7 seconds',
      'Exhale completely through your mouth for 8 seconds',
      'Repeat this cycle 4 times',
    ],
  };

  const mindfulnessActivities = [
    '🧘 5-minute guided body scan meditation before bed',
    '🎵 Listen to calming instrumental music while reviewing notes',
    '📓 Write down one worry and one action you can take about it',
    '🌿 Step outside for fresh air and notice 5 things around you',
    '🙏 Practice 1-minute gratitude reflection each morning',
  ];

  return { copingStrategies, balanceTips, motivation, breathingExercise, mindfulnessActivities };
}
