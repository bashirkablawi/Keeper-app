export type Food = { name: string; serving: string; protein: number };

// Easy, low-appetite friendly protein foods. Values are typical, rounded.
export const FOODS: Food[] = [
  { name: 'Protein shake', serving: '1 bottle', protein: 30 },
  { name: 'Greek yogurt', serving: '1 cup', protein: 20 },
  { name: 'Cottage cheese', serving: '1/2 cup', protein: 14 },
  { name: 'Eggs', serving: '2 large', protein: 12 },
  { name: 'Chicken breast', serving: '4 oz', protein: 35 },
  { name: 'String cheese', serving: '1 stick', protein: 7 },
  { name: 'Bone broth', serving: '1 cup', protein: 10 },
  { name: 'Tuna pouch', serving: '1 pouch', protein: 17 },
  { name: 'Edamame', serving: '1/2 cup', protein: 9 },
  { name: 'Turkey slices', serving: '3 oz', protein: 15 },
  { name: 'Protein pudding', serving: '1 cup', protein: 20 },
  { name: 'Salmon', serving: '4 oz', protein: 25 },
  { name: 'Milk', serving: '1 cup', protein: 8 },
  { name: 'Tofu', serving: '1/2 cup', protein: 10 },
  { name: 'Lentil soup', serving: '1 cup', protein: 9 },
  { name: 'Protein bar', serving: '1 bar', protein: 20 },
];

export const FEELINGS = ['Felt fine', 'Nausea', 'Constipation', 'Heartburn', 'Tired', 'No appetite'] as const;

export const FEELING_TIPS: Record<string, string> = {
  Nausea: 'Try small, cold, bland foods today: a shake, yogurt or broth. Sip water slowly.',
  Constipation: 'Extra water and fibre help. If it lasts several days, check with your doctor.',
  'No appetite': 'Drink your protein today. A shake or milk counts.',
  Heartburn: 'Smaller meals, and avoid lying down right after eating.',
  Tired: 'Low energy is common. Protein and water first, then a short walk if you can.',
};

export type Move = { name: string; detail: string; how: string };

export const WORKOUTS: { name: string; moves: Move[] }[] = [
  {
    name: 'Workout A',
    moves: [
      { name: 'Chair squats', detail: '3 sets of 10', how: 'Sit down to a chair and stand back up without using your hands.' },
      { name: 'Wall push-ups', detail: '3 sets of 10', how: 'Hands on a wall at chest height, bend your elbows and push back.' },
      { name: 'Glute bridges', detail: '3 sets of 12', how: 'Lie on your back, knees bent, lift your hips and squeeze.' },
      { name: 'Standing calf raises', detail: '3 sets of 15', how: 'Hold a counter and rise up on your toes, slowly lower.' },
    ],
  },
  {
    name: 'Workout B',
    moves: [
      { name: 'Step-ups', detail: '3 sets of 8 each leg', how: 'Step up onto a low step or stair, then step down.' },
      { name: 'Band or towel rows', detail: '3 sets of 12', how: 'Pull a band (or towel around a post) toward your ribs.' },
      { name: 'Bird dogs', detail: '3 sets of 8 each side', how: 'On hands and knees, reach one arm and the opposite leg out.' },
      { name: 'Carry two bags', detail: '3 walks of 30 sec', how: 'Hold a heavy bag in each hand and walk tall.' },
    ],
  },
];

export const PHASES = [
  { id: 'starting', label: 'Just starting' },
  { id: 'on', label: 'On it a while' },
  { id: 'stopping', label: 'Stopping or tapering' },
  { id: 'off', label: 'Already stopped' },
] as const;

export const LANDING_STEPS = [
  { weeks: 'Weeks 1 to 4', text: 'Build the habits while still on your dose' },
  { weeks: 'Weeks 5 to 8', text: 'Lower the dose with your doctor, keep protein up' },
  { weeks: 'Weeks 9 to 12', text: 'Off the medication, watch your band closely' },
  { weeks: 'Weeks 13 to 16', text: 'Lock it in: same habits, less checking' },
];

export const HABITS = ['Protein at breakfast, 25 g or more', '2 strength workouts', 'Weigh in 3 mornings'];

export const DAYS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
