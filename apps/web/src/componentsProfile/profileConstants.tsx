// profileConstants.tsx
import {
  Heart, Wind, Droplets, Thermometer, TestTube, Activity,
  User, Ruler, Scale, Dumbbell, Timer, Footprints,
  ChevronUp, Shield, Accessibility, Anchor, Fingerprint, Target, ArrowLeftRight, Zap, Move,
  Sun, Sword, Moon, TreePine, Bird, Triangle, Bed, Clock, MessageSquare, BatteryLow,
  Globe, RefreshCw, RotateCcw, ArrowDown, MoveDown, Split, Bug, Repeat, Ship,
  Pizza, Drumstick, Salad, Waves, GlassWater, Stars, Eye, Volume2, UserRound
} from 'lucide-react';

export interface MetricThresholds {
  warningHigh?: number;
  warningLow?: number;
  criticalHigh?: number;
  criticalLow?: number;
}

export const BP_THRESHOLDS = {
  systolic: { warningHigh: 130, warningLow: 90, criticalHigh: 180, criticalLow: 70 } as MetricThresholds,
  diastolic: { warningHigh: 84, warningLow: 60, criticalHigh: 120, criticalLow: 40 } as MetricThresholds
};

export const VITAL_KEY_MAP: Record<string, string> = {
  'Systolic BP': 'bpSyst',
  'Diastolic BP': 'bpDias',
  'Heart Rate': 'hr',
  'O2 Saturation': 'spo2',
  'Resp. Rate': 'rr',
  'Temp': 'temp'
};

export const BLOODTEST_KEY_MAP: Record<string, string> = {
  'Glucose': 'glucose',
  'Cholesterol': 'cholesterol',
  'Ketones': 'ketones',
  'Uric Acid': 'uricAcid',
  'Lactate': 'lactate',
  'Hemoglobin': 'hemoglobin',
  'Hematocrit': 'hematocrit'
};

export const SYMPTOM_KEY_MAP: Record<string, string> = {
  'Nausea': 'nausea',
  'Headache': 'headache',
  'Sore Throat': 'soreThroat',
  'Pain': 'pain',
  'Energy level': 'energyLevel',
  'Last bowel movement': 'lastBm',
  'Cough': 'cough',
  'Fatigue': 'fatigue',
  'Dizziness': 'dizziness',
  'Shortness of Breath': 'dyspnea'
};

export const DIET_TYPES_MAP: Record<string, any> = {
  'Food Guide': {
    carbs: { min: 0.45, max: 0.65 },
    fat: { min: 0.20, max: 0.35 },
    protein: { min: 0.10, max: 0.35 }
  },
  'Mediterranean': {
    carbs: { min: 0.40, max: 0.50 },
    fat: { min: 0.30, max: 0.40 },
    protein: { min: 0.15, max: 0.20 }
  },
  'High-Protein Fitness': {
    carbs: { min: 0.20, max: 0.40 },
    fat: { min: 0.20, max: 0.30 },
    protein: { min: 0.30, max: 0.50 }
  },
  'Keto': {
    carbs: { min: 0.05, max: 0.10 },
    fat: { min: 0.70, max: 0.80 },
    protein: { min: 0.15, max: 0.25 }
  },
  'DASH': {
    carbs: { min: 0.50, max: 0.60 },
    fat: { min: 0.20, max: 0.30 },
    protein: { min: 0.15, max: 0.20 },
    sodium: { max: 2300 }
  },
  'Kidney Health': {
    carbs: { min: 0.45, max: 0.60 },
    fat: { min: 0.25, max: 0.35 },
    protein: { min: 0.10, max: 0.20 },
    sodium: { max: 2000 },
    potassium: { max: 2000 },
    phosphorus: { max: 1000 }
  }
};

export const DIET_KEY_MAP: Record<string, string> = {
  'Calories': 'calories',
  'Carbohydrates': 'carbs',
  'Protein': 'protein',
  'Fat': 'fat',
  'Saturated Fat': 'sat_fat',
  'Trans Fat': 'trans_fat',
  'Sugar': 'sugar',
  'Cholesterol': 'diet_cholesterol',
  'Sodium': 'sodium',
  'Fiber': 'fiber'
};

export const MICRONUTRIENT_KEY_MAP: Record<string, string> = {
  // Minerals
  'Calcium': 'calcium',
  'Iron': 'iron',
  'Magnesium': 'magnesium',
  'Potassium': 'potassium',
  'Zinc': 'zinc',
  'Phosphorus': 'phosphorus',
  'Copper': 'copper',
  'Manganese': 'manganese',
  // Vitamins
  'Vitamin A': 'vit_a',
  'Vitamin C': 'vit_c',
  'Vitamin D': 'vit_d',
  'Vitamin E': 'vit_e',
  'Vitamin K': 'vit_k',
  'Vitamin B1 (Thiamin)': 'vit_b1',
  'Vitamin B2 (Riboflavin)': 'vit_b2',
  'Vitamin B3 (Niacin)': 'vit_b3',
  'Vitamin B6': 'vit_b6',
  'Vitamin B12': 'vit_b12',
  'Folate': 'folate',
  'Biotin': 'biotin',
  // Performance
  'Caffeine': 'caffeine',
  'Creatine': 'creatine',
  'Alcohol': 'alcohol',
  'Omega-3': 'omega_3',
  'Water': 'water_intake'
};

// All in kg
export const STRENGTH_KEY_MAP: Record<string, string> = {
  // Full Body / Olympic
  'Snatch': 'snatch',
  'Clean and Jerk': 'cleanAndJerk',
  'Power Clean': 'powerClean',

  // Chest & Horizontal Push (Bodyweight/Barbell -> Dumbbell)
  'Dips': 'dips',
  'Bench Press': 'benchPress',
  'Incline Press': 'inclinePress',
  'Dumbbell Press': 'dbPress',
  'Dumbbell Incline Press': 'dbInclinePress',
  'Dumbbell Fly': 'dbFly',
  'Dumbbell Pullover': 'dbPullover',

  // Shoulders & Vertical Push (Barbell -> Dumbbell)
  'Overhead Press': 'overheadPress',
  'Dumbbell Overhead Press': 'dbOverheadPress',
  'Dumbbell Anterior Raise': 'dbAnteriorRaise',
  'Dumbbell Lateral Raise': 'dbLateralRaise',
  'Dumbbell Posterior Raise': 'dbPosteriorRaise',

  // Back & Pulling (Bodyweight/Vertical -> Barbell -> Dumbbell -> Cable)
  'Muscle-ups': 'muscle-ups',
  'Pull-ups': 'pull-ups',
  'Chin-ups': 'chin-ups',
  'Lat Pulldown': 'latPulldown',
  'Pendlay Row': 'pendlayRow',
  'Barbell Row': 'bbRow',
  'Dumbbell Row': 'dbRow',
  'Face Pull': 'facePull',

  // Arms — Biceps & Forearms (Barbell -> Dumbbell)
  'Barbell Bicep Curl': 'bbBicepCurl',
  'Barbell Preacher Curl': 'bbPreacherCurl',
  'Barbell Reverse Curl': 'bbReverseCurl',
  'Dumbbell Bicep Curl': 'dbBicepCurl',
  'Dumbbell Preacher Curl': 'dbPreacherCurl',
  'Dumbbell Hammer Curl': 'dbHammerCurl',

  // Arms — Triceps (Barbell -> Dumbbell -> Cable)
  'Barbell Tricep Extension': 'bbTriExt',
  'Dumbbell Tricep Extension': 'dbTriExt',
  'Cable Tricep Extension': 'cableTriExt',
  'Overhead Cable Tricep Extension': 'ohCableTriExt',

  // Lower Body — Quad-Dominant & Unilateral (Barbell -> Dumbbell -> Machine)
  'Squat': 'squat',
  'Front Squat': 'frontSquat',
  'Overhead Squat': 'overheadSquat',
  'Barbell Forward Lunge': 'bbForwardLunge',
  'Barbell Reverse Lunge': 'bbReverseLunge',
  'Goblet Squat': 'gobletSquat',
  'Bulgarian Split Squat': 'bulgarianSplitSquat',
  'Dumbbell Forward Lunge': 'dbForwardLunge',
  'Dumbbell Reverse Lunge': 'dbReverseLunge',
  'Leg Press': 'legPress',
  'Leg Extension': 'legExtension',

  // Lower Body — Posterior Chain, Hinge & Calves (Barbell -> Machine)
  'Deadlift': 'deadlift',
  'Sumo Deadlift': 'sumoDeadlift',
  'Romanian Deadlift': 'romanianDeadlift',
  'Stiff Leg Deadlift': 'stiffLegDeadlift',
  'Good Morning': 'goodMorning',
  'Hip Thrust': 'hipThrust',
  'Glute Machine': 'gluteMachine',
  'Hip Abduction Machine': 'hipAbduction',
  'Hip Adduction Machine': 'hipAdduction',
  'Hamstring Curl': 'hamCurl',
  'Leg Curl': 'legCurl',
  'Calf Raise': 'calfRaise',
};

// All in sec
export const SPEED_KEY_MAP: Record<string, string> = {
  '100m': 'speed100m',
  '400m': 'speed400m',
  '1 mile': 'speed1Mile',
  '10k': 'speed10k',
  'Marathon': 'marathon',
  'Bike 100m': 'bike100m',
  'Bike 400m': 'bike400m',
  'Bike 1 mile': 'bike1Mile',
  'Bike 5k': 'bike5k',
  'Bike 10k': 'bike10k',
  'Bike Marathon': 'bikeMarathon',
  'Rowing machine 100m': 'row100m',
  'Rowing machine 400m': 'row400m',
  'Rowing machine 800m': 'row800m',
  'Rowing machine 1200m': 'row1200m',
  'Rowing machine 1 mile': 'row1Mile',
  'Rowing machine 5k': 'row5k',
  'Rowing machine 10k': 'row10k',
  'Rowing machine Marathon': 'rowMarathon',
  
  // Freestyle Swim
  'Freestyle 100m': 'swimFree100m',
  'Freestyle 400m': 'swimFree400m',
  'Freestyle 1 mile': 'swimFree1Mile',
  'Freestyle 10k': 'swimFree10k',
  'Freestyle Marathon': 'swimFreeMarathon',

  // Backstroke Swim
  'Backstroke 100m': 'swimBack100m',
  'Backstroke 400m': 'swimBack400m',
  'Backstroke 1 mile': 'swimBack1Mile',
  'Backstroke 10k': 'swimBack10k',
  'Backstroke Marathon': 'swimBackMarathon',

  // Breaststroke Swim
  'Breaststroke 100m': 'swimBreast100m',
  'Breaststroke 400m': 'swimBreast400m',
  'Breaststroke 1 mile': 'swimBreast1Mile',
  'Breaststroke 10k': 'swimBreast10k',
  'Breaststroke Marathon': 'swimBreastMarathon',

  // Butterfly Swim
  'Butterfly 100m': 'swimFly100m',
  'Butterfly 400m': 'swimFly400m',
  'Butterfly 1 mile': 'swimFly1Mile',
  'Butterfly 10k': 'swimFly10k',
  'Butterfly Marathon': 'swimFlyMarathon',
};

// some in cm
export const PLYO_KEY_MAP: Record<string, string> = {
  'Broad Jump': 'broadJump',
  'Box Jump': 'boxJump',
  'Vertical Leap': 'verticalLeap',
  'Depth Jumps': 'depthJump',
  'Burpees': 'burpees',
  'Clap Push-ups': 'clapPushUp',
};

// These should be sec (with maximum being better)
export const YOGA_KEY_MAP: Record<string, string> = {
  'Downward Dog': 'downwardDog',
  'Warrior I': 'warrior1',
  'Warrior II': 'warrior2',
  'Cobra Pose': 'cobraPose',
  'Childs Pose': 'childsPose',
  'Tree Pose': 'treePose',
  'Pigeon Pose': 'pigeonPose',
  'Triangle Pose': 'trianglePose',
  'Crow Pose': 'crowPose',
  'Savasana': 'savasana'
};

export const ENDURANCE_KEY_MAP: Record<string, string> = {
  'Push-ups': 'pushUp',
  'Sit-ups': 'sitUp',
  'Knee Raises': 'kneeRaise',
  'Leg Raises': 'legRaise',
  'Single Leg Squat': 'singleLegSquat',
  'Air Squat': 'airSquat',
  'Hollow Body Hold': 'hollowHold',
  'Plank': 'plank',
  'Copenhagen Plank': 'copenhagenPlank',
  'Farmers Carry': 'farmersCarry',
};

export const MOBILITY_KEY_MAP: Record<string, string> = {
  'Steps' : 'steps',
  'Worlds Greatest Stretch': 'worldsGreatestStretch',
  '90/90 Hip Switch': 'hip9090Switch',
  'Thoracic Rotations': 'tSpineRotation',
  'Deep Squat Hold': 'deepSquatHold',
  'Ankle Dorsiflexion': 'ankleDorsiflexion',
  'Cossack Squat': 'cossackSquat',
  'Inchworms': 'inchworms',
  'Shoulder Pass-Throughs': 'shoulderPassThrough'
};

export const PHYSIO_KEY_MAP: Record<string, string> = {
  'Shoulder External Rotation': 'shoulderExtRot',
  'Tibialis Raise': 'tibialisRaise',
  'Single Leg Squat (Assisted)': 'assistedSLSquat',
  'Single-Leg RDL': 'singleLegRdl',
  'Towel Scrunches': 'towelScrunches',
  'Serratus Punch': 'serratusPunch',
  'Pallof Press': 'pallofPress',
  'Nerve Glides': 'nerveGlides',
  'Prone Y-T-W': 'proneYtw'
};

export const VITAL_LIST = Object.keys(VITAL_KEY_MAP);
export const BLOODTEST_LIST = Object.keys(BLOODTEST_KEY_MAP);
export const SYMPTOM_LIST = Object.keys(SYMPTOM_KEY_MAP);
export const DIET_LIST = Object.keys(DIET_KEY_MAP);
export const MICRONUTRIENT_LIST = Object.keys(MICRONUTRIENT_KEY_MAP);
export const STRENGTH_LIST = Object.keys(STRENGTH_KEY_MAP);
export const SPEED_LIST = Object.keys(SPEED_KEY_MAP);
export const PLYO_LIST = Object.keys(PLYO_KEY_MAP);
export const ENDURANCE_LIST = Object.keys(ENDURANCE_KEY_MAP);
export const YOGA_LIST = Object.keys(YOGA_KEY_MAP);
export const MOBILITY_LIST = Object.keys(MOBILITY_KEY_MAP);
export const PHYSIO_LIST = Object.keys(PHYSIO_KEY_MAP);

export const ALL_CATEGORY_MAPS = [
  VITAL_KEY_MAP,
  BLOODTEST_KEY_MAP,
  SYMPTOM_KEY_MAP,
  DIET_KEY_MAP,
  MICRONUTRIENT_KEY_MAP,
  STRENGTH_KEY_MAP,
  SPEED_KEY_MAP,
  PLYO_KEY_MAP,
  YOGA_KEY_MAP,
  ENDURANCE_KEY_MAP,
  MOBILITY_KEY_MAP,
  PHYSIO_KEY_MAP,
];

const CATEGORY_ORDER_LOOKUP = new Map<string, number>();
let globalIndex = 0;

ALL_CATEGORY_MAPS.forEach((categoryMap) => {
  Object.values(categoryMap).forEach((metricKey) => {
    CATEGORY_ORDER_LOOKUP.set(metricKey.toLowerCase(), globalIndex++);
  });
});

export const METRIC_CATEGORY_MAP = new Map<string, string>();

const CATEGORY_DEFINITIONS = [
  { category: 'vital', map: VITAL_KEY_MAP },
  { category: 'bloodtest', map: BLOODTEST_KEY_MAP },
  { category: 'symptom', map: SYMPTOM_KEY_MAP },
  { category: 'diet', map: DIET_KEY_MAP },
  { category: 'micronutrient', map: MICRONUTRIENT_KEY_MAP },
  { category: 'strength', map: STRENGTH_KEY_MAP },
  { category: 'speed', map: SPEED_KEY_MAP },
  { category: 'plyometrics', map: PLYO_KEY_MAP },
  { category: 'endurance', map: ENDURANCE_KEY_MAP },
  { category: 'yoga', map: YOGA_KEY_MAP },
  { category: 'mobility', map: MOBILITY_KEY_MAP },
  { category: 'physiotherapy', map: PHYSIO_KEY_MAP },
];

// Populate once at runtime initialization
CATEGORY_DEFINITIONS.forEach(({ category, map }) => {
  Object.values(map).forEach((metricKey) => {
    METRIC_CATEGORY_MAP.set(metricKey.toLowerCase(), category);
  });
});

// Centralized Category Definitions & Helpers
export type ExerciseCategory = 'Strength' | 'Speed' | 'Plyometrics' | 'Yoga' | 'Endurance' | 'Mobility' | 'Physiotherapy' | 'Custom';
export const CATEGORIES: ExerciseCategory[] = ['Strength', 'Speed', 'Plyometrics', 'Yoga', 'Endurance', 'Mobility', 'Physiotherapy', 'Custom'];

export const CATEGORY_MAPS: Record<string, Record<string, string>> = {
  Strength: STRENGTH_KEY_MAP,
  Speed: SPEED_KEY_MAP,
  Plyometrics: PLYO_KEY_MAP,
  Yoga: YOGA_KEY_MAP,
  Endurance: ENDURANCE_KEY_MAP,  
  Mobility: MOBILITY_KEY_MAP,
  Physiotherapy: PHYSIO_KEY_MAP,
};

export const isStrengthExercise = (key?: string) => key ? METRIC_CATEGORY_MAP.get(key.toLowerCase()) === 'strength' : false;
export const isSpeedExercise = (key?: string) => key ? METRIC_CATEGORY_MAP.get(key.toLowerCase()) === 'speed' : false;
export const isPlyometricExercise = (key?: string) => key ? METRIC_CATEGORY_MAP.get(key.toLowerCase()) === 'plyometrics' : false;
export const isCmPlyometricsExercise = (key?: string) => {
  if (!key) return false;
  return isPlyometricExercise(key) && getStandardUnit(key) === 'cm';
};
export const isYogaExercise = (key?: string) => key ? METRIC_CATEGORY_MAP.get(key.toLowerCase()) === 'yoga' : false;
export const isEnduranceExercise = (key?: string) => key ? METRIC_CATEGORY_MAP.get(key.toLowerCase()) === 'endurance' : false;
export const isSecEnduranceExercise = (key?: string) => {
  if (!key) return false;
  return isEnduranceExercise(key) && getStandardUnit(key) === 'sec';
};
export const isKgSecEnduranceExercise = (key?: string) => {
  if (!key) return false;
  return isEnduranceExercise(key) && getStandardUnit(key) === 'kg×sec';
};
export const isMobilityExercise = (key?: string) => key ? METRIC_CATEGORY_MAP.get(key.toLowerCase()) === 'mobility' : false;
export const isSecMobilityExercise = (key?: string) => {
  if (!key) return false;
  return isMobilityExercise(key) && getStandardUnit(key) === 'sec';
};
export const isCmMobilityExercise = (key?: string) => {
  if (!key) return false;
  return isMobilityExercise(key) && getStandardUnit(key) === 'cm';
};
export const isPhysiotherapyExercise = (key?: string) => key ? METRIC_CATEGORY_MAP.get(key.toLowerCase()) === 'physiotherapy' : false;
export const isDiet = (key?: string) => key ? METRIC_CATEGORY_MAP.get(key.toLowerCase()) === 'diet' : false;
export const isMicronutrient = (key?: string) => key ? METRIC_CATEGORY_MAP.get(key.toLowerCase()) === 'micronutrient' : false;



const RAW_SINGLE_GRAPHS = [
  // Core Vitals
  { key: 'hr', title: 'HEART RATE', unit: 'BPM', icon: <Heart className="text-red-500" />, color: '#ef4444', thresholds: { warningHigh: 100, warningLow: 50, criticalHigh: 120, criticalLow: 40 } as MetricThresholds },
  { key: 'rr', title: 'RESPIRATION RATE', unit: 'Breaths/min', icon: <Wind className="text-blue-500" />, color: '#3b82f6', thresholds: { warningHigh: 22, warningLow: 12, criticalHigh: 26, criticalLow: 8 } as MetricThresholds },
  { key: 'spo2', title: 'OXYGEN SATURATION', unit: '%', icon: <Droplets className="text-emerald-500" />, color: '#10b981', domain: [90, 100] as [number, number], thresholds: { warningLow: 95, criticalLow: 92 } as MetricThresholds },
  { key: 'temp', title: 'BODY TEMPERATURE', unit: '°C', icon: <Thermometer className="text-amber-500" />, color: '#f59e0b', domain: [30, 43] as [number, number], thresholds: { warningHigh: 38.5, warningLow: 35.0, criticalHigh: 40, criticalLow: 34.0 } as MetricThresholds },
  
  // Blood & Metabolic
  { key: 'glucose', title: 'GLUCOSE', unit: 'mmol/L', icon: <TestTube className="text-rose-500" />, color: '#f43f5e', thresholds: { warningHigh: 7.2, warningLow: 3.9, criticalHigh: 10, criticalLow: 3.5 } as MetricThresholds },
  { key: 'cholesterol', title: 'CHOLESTEROL', unit: 'mg/dL', icon: <Activity className="text-yellow-500" />, color: '#eab308' },
  { key: 'ketones', title: 'KETONES', unit: 'mmol/L', icon: <TestTube className="text-purple-500" />, color: '#a855f7', thresholds: { warningHigh: 0.6, criticalHigh: 1.6 } as MetricThresholds },
  { key: 'uricAcid', title: 'URIC ACID', unit: 'mg/dL', icon: <Droplets className="text-cyan-500" />, color: '#06b6d4', thresholds: { warningHigh: 6.8, criticalHigh: 7.0 } as MetricThresholds },
  { key: 'lactate', title: 'LACTATE', unit: 'mmol/L', icon: <Activity className="text-teal-500" />, color: '#14b8a6' },
  { key: 'hemoglobin', title: 'HEMOGLOBIN', unit: 'g/dL', icon: <Droplets className="text-red-600" />, color: '#dc2626', thresholds: { warningLow: 12.0, criticalLow: 7.0 } as MetricThresholds },
  { key: 'hematocrit', title: 'HEMATOCRIT', unit: '%', icon: <Activity className="text-red-700" />, color: '#b91c1c' },

  // Symptoms & GI
  { key: 'nausea', 
    title: 'NAUSEA', 
    unit: '/10', 
    icon: <Droplets className="text-lime-500" />, 
    color: '#84cc16', 
    domain: [0, 10] as [number, number], 
    thresholds: { warningHigh: 4, criticalHigh: 7 } as MetricThresholds 
  },
{ 
    key: 'headache', 
    title: 'HEADACHE', 
    unit: '/10', 
    icon: <UserRound className="text-amber-500" />,
    color: '#f59e0b', 
    domain: [0, 10] as [number, number], 
    thresholds: { warningHigh: 5, criticalHigh: 8 } as MetricThresholds 
  },
  { 
    key: 'soreThroat', 
    title: 'SORE THROAT', 
    unit: '/10', 
    icon: <Volume2 className="text-orange-500" />,
    color: '#f97316', 
    domain: [0, 10] as [number, number], 
    thresholds: { warningHigh: 5, criticalHigh: 8 } as MetricThresholds 
  },
  { 
    key: 'pain', 
    title: 'PAIN LEVEL', 
    unit: '/10', 
    icon: <Zap className="text-red-500" />,
    color: '#ef4444', 
    domain: [0, 10] as [number, number], 
    thresholds: { warningHigh: 5, criticalHigh: 8 } as MetricThresholds 
  },
  { 
    key: 'energyLevel', 
    title: 'ENERGY LEVEL', 
    unit: '/10', 
    icon: <BatteryLow className="text-orange-400" />, 
    color: '#fb923c', 
    domain: [0, 10] as [number, number], 
    thresholds: { warningLow: 5, criticalLow: 2 } as MetricThresholds 
  },
  { 
    key: 'lastBm', 
    title: 'LAST BOWEL MOVEMENT', 
    unit: 'Time', 
    icon: <Clock className="text-slate-500" />, 
    color: '#64748b' 
  },
  { 
    key: 'cough', 
    title: 'COUGH INTENSITY', 
    unit: '/10', 
    icon: <MessageSquare className="text-slate-400" />, 
    color: '#94a3b8', 
    domain: [0, 10] as [number, number],
    thresholds: { warningHigh: 4, criticalHigh: 7 } as MetricThresholds 
  },
  { 
    key: 'fatigue', 
    title: 'FATIGUE', 
    unit: '/10', 
    icon: <BatteryLow className="text-indigo-500" />, 
    color: '#6366f1', 
    domain: [0, 10] as [number, number],
    thresholds: { warningHigh: 6, criticalHigh: 8 } as MetricThresholds 
  },
  { 
    key: 'dizziness', 
    title: 'DIZZINESS', 
    unit: '/10', 
    icon: <RefreshCw className="text-violet-500" />, 
    color: '#8b5cf6', 
    domain: [0, 10] as [number, number],
    thresholds: { warningHigh: 4, criticalHigh: 7 } as MetricThresholds 
  },
  { 
    key: 'dyspnea', 
    title: 'SHORTNESS OF BREATH', 
    unit: '/10', 
    icon: <Wind className="text-sky-500" />, 
    color: '#0ea5e9', 
    domain: [0, 10] as [number, number],
    thresholds: { warningHigh: 4, criticalHigh: 6 } as MetricThresholds 
  },
  
  // Note that the threshold values may depend on factor like weight. Currently there is no modification.
  // Diet & Nutrition
  { key: 'calories', title: 'CALORIES', unit: 'kcal', icon: <Scale className="text-orange-500" />, color: '#f97316' },
  { key: 'carbs', title: 'CARBOHYDRATES', unit: 'g', icon: <Pizza className="text-yellow-600" />, color: '#ca8a04' },
  { key: 'protein', title: 'PROTEIN', unit: 'g', icon: <Drumstick className="text-rose-700" />, color: '#be123c' },
  { key: 'fat', title: 'TOTAL FAT', unit: 'g', icon: <Droplets className="text-amber-500" />, color: '#f59e0b' },
  { key: 'sodium', title: 'SODIUM', unit: 'mg', icon: <Waves className="text-blue-400" />, color: '#60a5fa', thresholds: { warningHigh: 2300, criticalHigh: 3400 } as MetricThresholds },
  { key: 'fiber', title: 'FIBER', unit: 'g', icon: <Salad className="text-emerald-600" />, color: '#059669', thresholds: { warningLow: 25, criticalLow: 15 } as MetricThresholds },
  { key: 'sugar', title: 'SUGAR', unit: 'g', icon: <Pizza className="text-pink-500" />, color: '#ec4899', thresholds: { warningHigh: 50, criticalHigh: 100 } as MetricThresholds },
  { key: 'sat_fat', title: 'SATURATED FAT', unit: 'g', icon: <Droplets className="text-red-500" />, color: '#ef4444', thresholds: { warningHigh: 20, criticalHigh: 30 } as MetricThresholds },
  { key: 'trans_fat', title: 'TRANS FAT', unit: 'g', icon: <Activity className="text-red-700" />, color: '#b91c1c', thresholds: { warningHigh: 0, criticalHigh: 2 } as MetricThresholds },
  { key: 'diet_cholesterol', title: 'CHOLESTEROL', unit: 'mg', icon: <Activity className="text-yellow-600" />, color: '#ca8a04', thresholds: { warningHigh: 300 } as MetricThresholds },

  // Minerals (mg)
  { key: 'calcium', title: 'CALCIUM', unit: 'mg', icon: <Shield className="text-slate-400" />, color: '#94a3b8', thresholds: { warningLow: 1000, criticalLow: 700, warningHigh: 2500 } as MetricThresholds },
  { key: 'iron', title: 'IRON', unit: 'mg', icon: <Anchor className="text-stone-500" />, color: '#78716c', thresholds: { warningLow: 8, criticalLow: 5, warningHigh: 45 } as MetricThresholds },
  { key: 'magnesium', title: 'MAGNESIUM', unit: 'mg', icon: <Zap className="text-indigo-400" />, color: '#818cf8', thresholds: { warningLow: 310, criticalLow: 200, warningHigh: 400 } as MetricThresholds },
  { key: 'potassium', title: 'POTASSIUM', unit: 'mg', icon: <Waves className="text-orange-400" />, color: '#fb923c', thresholds: { warningLow: 3400, criticalLow: 2500 } as MetricThresholds },
  { key: 'zinc', title: 'ZINC', unit: 'mg', icon: <Shield className="text-blue-300" />, color: '#93c5fd', thresholds: { warningLow: 8, warningHigh: 40 } as MetricThresholds },
  { key: 'phosphorus', title: 'PHOSPHORUS', unit: 'mg', icon: <Activity className="text-purple-400" />, color: '#c084fc' },
  { key: 'copper', title: 'COPPER', unit: 'mg', icon: <Shield className="text-orange-300" />, color: '#fdba74' },
  { key: 'manganese', title: 'MANGANESE', unit: 'mg', icon: <Shield className="text-teal-300" />, color: '#5eead4' },
  
  // Vitamins (mcg)
  { key: 'vit_a', title: 'VITAMIN A', unit: 'mcg', icon: <Eye className="text-emerald-500" />, color: '#10b981', thresholds: { warningLow: 700, warningHigh: 3000 } as MetricThresholds },
  { key: 'vit_d', title: 'VITAMIN D', unit: 'mcg', icon: <Sun className="text-yellow-400" />, color: '#facc15', thresholds: { warningLow: 15, criticalLow: 10, warningHigh: 100 } as MetricThresholds },
  { key: 'vit_k', title: 'VITAMIN K', unit: 'mcg', icon: <Droplets className="text-green-600" />, color: '#16a34a', thresholds: { warningLow: 90 } as MetricThresholds },
  { key: 'vit_b12', title: 'VITAMIN B12', unit: 'mcg', icon: <Zap className="text-pink-500" />, color: '#ec4899', thresholds: { warningLow: 2.4 } as MetricThresholds },
  { key: 'folate', title: 'FOLATE', unit: 'mcg', icon: <Salad className="text-green-500" />, color: '#22c55e', thresholds: { warningLow: 400, criticalLow: 200 } as MetricThresholds },
  { key: 'biotin', title: 'BIOTIN', unit: 'mcg', icon: <Stars className="text-fuchsia-400" />, color: '#e879f9', thresholds: { warningLow: 30 } as MetricThresholds },

  // Vitamins (mg)
  { key: 'vit_c', title: 'VITAMIN C', unit: 'mg', icon: <Zap className="text-orange-500" />, color: '#f97316', thresholds: { warningLow: 75, warningHigh: 2000 } as MetricThresholds },
  { key: 'vit_e', title: 'VITAMIN E', unit: 'mg', icon: <Shield className="text-yellow-600" />, color: '#ca8a04', thresholds: { warningLow: 15, warningHigh: 1000 } as MetricThresholds },
  { key: 'vit_b1', title: 'VITAMIN B1', unit: 'mg', icon: <Activity className="text-blue-500" />, color: '#3b82f6' },
  { key: 'vit_b2', title: 'VITAMIN B2', unit: 'mg', icon: <Activity className="text-cyan-500" />, color: '#06b6d4' },
  { key: 'vit_b3', title: 'VITAMIN B3', unit: 'mg', icon: <Activity className="text-teal-500" />, color: '#14b8a6', thresholds: { warningHigh: 35 } as MetricThresholds },
  { key: 'vit_b6', title: 'VITAMIN B6', unit: 'mg', icon: <Zap className="text-indigo-500" />, color: '#6366f1', thresholds: { warningHigh: 100 } as MetricThresholds },

  // Performance & Others
  { key: 'caffeine', title: 'CAFFEINE', unit: 'mg', icon: <Zap className="text-amber-700" />, color: '#b45309', thresholds: { warningHigh: 400, criticalHigh: 600 } as MetricThresholds },
  { key: 'creatine', title: 'CREATINE', unit: 'g', icon: <Dumbbell className="text-slate-500" />, color: '#64748b' },
  { key: 'omega_3', title: 'OMEGA-3', unit: 'g', icon: <Waves className="text-cyan-600" />, color: '#0891b2', thresholds: { warningLow: 1.1 } as MetricThresholds },
  { key: 'alcohol', title: 'ALCOHOL', unit: 'units', icon: <GlassWater className="text-red-400" />, color: '#f87171', thresholds: { warningHigh: 2, criticalHigh: 4 } as MetricThresholds },
  { key: 'water_intake', title: 'WATER', unit: 'ml', icon: <Droplets className="text-blue-500" />, color: '#3b82f6', thresholds: { warningLow: 2000, criticalLow: 1000 } as MetricThresholds },

  // Body Measurements
  { key: 'age', title: 'AGE', unit: 'Years', icon: <User className="text-slate-500" />, color: '#64748b' },
  { key: 'height', title: 'HEIGHT', unit: 'cm', icon: <Ruler className="text-blue-400" />, color: '#60a5fa' },
  { key: 'weight', title: 'WEIGHT', unit: 'kg', icon: <Scale className="text-emerald-400" />, color: '#34d399' },
  
  // STRENGTH
  // Full Body / Olympic
  { key: 'snatch', title: 'SNATCH', unit: 'kg', icon: <Zap className="text-amber-700" />, color: '#b45309' },
  { key: 'cleanAndJerk', title: 'CLEAN AND JERK', unit: 'kg', icon: <Zap className="text-amber-600" />, color: '#d97706' },
  { key: 'powerClean', title: 'POWER CLEAN', unit: 'kg', icon: <Zap className="text-amber-500" />, color: '#f59e0b' },

  // Chest & Horizontal Push (Bodyweight/Barbell -> Dumbbell)
  { key: 'dips', title: 'DIPS', unit: 'kg', icon: <Activity className="text-emerald-500" />, color: '#10b981' },
  { key: 'benchPress', title: 'BENCH PRESS', unit: 'kg', icon: <Dumbbell className="text-indigo-600" />, color: '#4f46e5' },
  { key: 'inclinePress', title: 'INCLINE PRESS', unit: 'kg', icon: <Dumbbell className="text-indigo-600" />, color: '#4338ca' },
  { key: 'dbPress', title: 'DUMBBELL PRESS', unit: 'kg', icon: <Dumbbell className="text-blue-500" />, color: '#3b82f6' },
  { key: 'dbInclinePress', title: 'DUMBBELL INCLINE PRESS', unit: 'kg', icon: <Dumbbell className="text-blue-500" />, color: '#1e40af' },
  { key: 'dbFly', title: 'DUMBBELL FLY', unit: 'kg', icon: <Dumbbell className="text-blue-600" />, color: '#1e40af' },
  { key: 'dbPullover', title: 'DUMBBELL PULLOVER', unit: 'kg', icon: <Dumbbell className="text-blue-700" />, color: '#1e40af' },

  // Shoulders & Vertical Push (Barbell -> Dumbbell)
  { key: 'overheadPress', title: 'OVERHEAD PRESS', unit: 'kg', icon: <Dumbbell className="text-indigo-600" />, color: '#3730a3' },
  { key: 'dbOverheadPress', title: 'DUMBBELL OVERHEAD PRESS', unit: 'kg', icon: <Dumbbell className="text-blue-500" />, color: '#1e3a8a' },
  { key: 'dbAnteriorRaise', title: 'DUMBBELL ANTERIOR RAISE', unit: 'kg', icon: <Dumbbell className="text-sky-500" />, color: '#0284c7' },
  { key: 'dbLateralRaise', title: 'DUMBBELL LATERAL RAISE', unit: 'kg', icon: <Dumbbell className="text-sky-600" />, color: '#0284c7' },
  { key: 'dbPosteriorRaise', title: 'DUMBBELL POSTERIOR RAISE', unit: 'kg', icon: <Dumbbell className="text-sky-700" />, color: '#0284c7' },

  // Back & Pulling (Bodyweight/Vertical -> Barbell -> Dumbbell -> Cable)
  { key: 'muscle-ups', title: 'MUSCLE-UPS', unit: 'kg', icon: <Activity className="text-emerald-600" />, color: '#059669' },
  { key: 'pull-ups', title: 'PULL-UPS', unit: 'kg', icon: <Activity className="text-emerald-800" />, color: '#065f46' },
  { key: 'chin-ups', title: 'CHIN-UPS', unit: 'kg', icon: <Activity className="text-emerald-700" />, color: '#063f46' },
  { key: 'latPulldown', title: 'LAT PULLDOWN', unit: 'kg', icon: <Activity className="text-slate-700" />, color: '#1e293b' },
  { key: 'pendlayRow', title: 'PENDLAY ROW', unit: 'kg', icon: <Dumbbell className="text-stone-700" />, color: '#44403c' },
  { key: 'bbRow', title: 'BARBELL ROW', unit: 'kg', icon: <Dumbbell className="text-slate-800" />, color: '#0f172a' },
  { key: 'dbRow', title: 'DUMBBELL ROW', unit: 'kg', icon: <Dumbbell className="text-stone-600" />, color: '#57534e' },
  { key: 'facePull', title: 'FACE PULL', unit: 'kg', icon: <Activity className="text-stone-800" />, color: '#292524' },

  // Arms — Biceps & Forearms (Barbell -> Dumbbell)
  { key: 'bbBicepCurl', title: 'BARBELL BICEP CURL', unit: 'kg', icon: <Dumbbell className="text-indigo-400" />, color: '#c7d2fe' },
  { key: 'bbPreacherCurl', title: 'BARBELL PREACHER CURL', unit: 'kg', icon: <Dumbbell className="text-indigo-500" />, color: '#c7d2fe' },
  { key: 'bbReverseCurl', title: 'BARBELL REVERSE CURL', unit: 'kg', icon: <Dumbbell className="text-indigo-300" />, color: '#e0e7ff' },
  { key: 'dbBicepCurl', title: 'DUMBBELL BICEP CURL', unit: 'kg', icon: <Dumbbell className="text-blue-400" />, color: '#93c5fd' },
  { key: 'dbPreacherCurl', title: 'DUMBBELL PREACHER CURL', unit: 'kg', icon: <Dumbbell className="text-blue-500" />, color: '#93c5fd' },
  { key: 'dbHammerCurl', title: 'DUMBBELL HAMMER CURL', unit: 'kg', icon: <Dumbbell className="text-sky-400" />, color: '#38bdf8' },

  // Arms — Triceps (Barbell -> Dumbbell -> Cable)
  { key: 'bbTriExt', title: 'BARBELL TRICEP EXTENSION', unit: 'kg', icon: <Dumbbell className="text-indigo-400" />, color: '#a5b4fc' },
  { key: 'dbTriExt', title: 'DUMBBELL TRICEP EXTENSION', unit: 'kg', icon: <Dumbbell className="text-blue-400" />, color: '#60a5fa' },
  { key: 'cableTriExt', title: 'CABLE TRICEP EXTENSION', unit: 'kg', icon: <Dumbbell className="text-violet-400" />, color: '#a78bfa' },
  { key: 'ohCableTriExt', title: 'OVERHEAD CABLE TRICEP EXTENSION', unit: 'kg', icon: <Dumbbell className="text-violet-500" />, color: '#8b5cf6' },

  // Lower Body — Quad-Dominant & Unilateral (Barbell -> Dumbbell -> Machine)
  { key: 'squat', title: 'SQUAT', unit: 'kg', icon: <Dumbbell className="text-indigo-700" />, color: '#312e81' },
  { key: 'frontSquat', title: 'FRONT SQUAT', unit: 'kg', icon: <Dumbbell className="text-indigo-700" />, color: '#1e1b4b' },
  { key: 'overheadSquat', title: 'OVERHEAD SQUAT', unit: 'kg', icon: <Dumbbell className="text-indigo-700" />, color: '#2e1065' },
  { key: 'bbForwardLunge', title: 'BARBELL FORWARD LUNGE', unit: 'kg', icon: <Dumbbell className="text-indigo-500" />, color: '#6366f1' },
  { key: 'bbReverseLunge', title: 'BARBELL REVERSE LUNGE', unit: 'kg', icon: <Dumbbell className="text-indigo-500" />, color: '#818cf8' },
  { key: 'gobletSquat', title: 'GOBLET SQUAT', unit: 'kg', icon: <Dumbbell className="text-purple-600" />, color: '#7e22ce' },
  { key: 'bulgarianSplitSquat', title: 'BULGARIAN SPLIT SQUAT', unit: 'kg', icon: <Dumbbell className="text-fuchsia-600" />, color: '#c026d3' },
  { key: 'dbForwardLunge', title: 'DUMBBELL FORWARD LUNGE', unit: 'kg', icon: <Dumbbell className="text-blue-600" />, color: '#2563eb' },
  { key: 'dbReverseLunge', title: 'DUMBBELL REVERSE LUNGE', unit: 'kg', icon: <Dumbbell className="text-blue-600" />, color: '#1d4ed8' },
  { key: 'legPress', title: 'LEG PRESS', unit: 'kg', icon: <Dumbbell className="text-purple-700" />, color: '#6b21a8' },
  { key: 'legExtension', title: 'LEG EXTENSION', unit: 'kg', icon: <Dumbbell className="text-purple-800" />, color: '#581c87' },

  // Lower Body — Posterior Chain, Hinge & Calves (Barbell -> Machine)
  { key: 'deadlift', title: 'DEADLIFT', unit: 'kg', icon: <Dumbbell className="text-indigo-800" />, color: '#a21caf' },
  { key: 'sumoDeadlift', title: 'SUMO DEADLIFT', unit: 'kg', icon: <Dumbbell className="text-fuchsia-800" />, color: '#86198f' },
  { key: 'romanianDeadlift', title: 'ROMANIAN DEADLIFT', unit: 'kg', icon: <Dumbbell className="text-pink-700" />, color: '#be185d' },
  { key: 'stiffLegDeadlift', title: 'STIFF LEG DEADLIFT', unit: 'kg', icon: <Dumbbell className="text-pink-600" />, color: '#be185d' },
  { key: 'goodMorning', title: 'GOOD MORNING', unit: 'kg', icon: <Dumbbell className="text-pink-800" />, color: '#9d174d' },
  { key: 'hipThrust', title: 'HIP THRUST', unit: 'kg', icon: <Dumbbell className="text-rose-600" />, color: '#be123c' },
  { key: 'gluteMachine', title: 'GLUTE MACHINE', unit: 'kg', icon: <Dumbbell className="text-fuchsia-700" />, color: '#c026d3' },
  { key: 'hipAbduction', title: 'HIP ABDUCTION', unit: 'kg', icon: <Dumbbell className="text-fuchsia-800" />, color: '#c026d3' },
  { key: 'hipAdduction', title: 'HIP ADDUCTION', unit: 'kg', icon: <Dumbbell className="text-fuchsia-800" />, color: '#c026d3' },
  { key: 'hamCurl', title: 'HAMSTRING CURL', unit: 'kg', icon: <Dumbbell className="text-rose-700" />, color: '#9f1239' },
  { key: 'legCurl', title: 'LEG CURL', unit: 'kg', icon: <Dumbbell className="text-rose-800" />, color: '#9f1239' },
  { key: 'calfRaise', title: 'CALF RAISE', unit: 'kg', icon: <Dumbbell className="text-red-800" />, color: '#881337' },

  // SPEED
  { key: 'speed100m', title: '100M SPRINT', unit: 'sec', icon: <Timer className="text-orange-500" />, color: '#f97316' },
  { key: 'speed400m', title: '400M SPRINT', unit: 'sec', icon: <Timer className="text-orange-600" />, color: '#ea580c' },
  { key: 'speed1Mile', title: '1 MILE RUN', unit: 'sec', icon: <Timer className="text-orange-700" />, color: '#c2410c' },
  { key: 'speed10k', title: '10K RUN', unit: 'sec', icon: <Activity className="text-orange-800" />, color: '#9a3412' },
  { key: 'marathon', title: 'MARATHON', unit: 'sec', icon: <Activity className="text-red-900" />, color: '#7f1d1d' },
  { key: 'bike100m', title: 'BIKE 100M', unit: 'sec', icon: <Zap className="text-lime-400" />, color: '#a3e635' },
  { key: 'bike400m', title: 'BIKE 400M', unit: 'sec', icon: <Zap className="text-lime-500" />, color: '#84cc16' },
  { key: 'bike1Mile', title: 'BIKE 1 MILE', unit: 'sec', icon: <Zap className="text-lime-600" />, color: '#65a30d' },
  { key: 'bike5k', title: 'BIKE 5K', unit: 'sec', icon: <Zap className="text-lime-600" />, color: '#65a30d' },
  { key: 'bike10k', title: 'BIKE 10K', unit: 'sec', icon: <Zap className="text-lime-700" />, color: '#4d7c0f' },
  { key: 'bikeMarathon', title: 'BIKE MARATHON', unit: 'sec', icon: <Zap className="text-lime-800" />, color: '#3f6212' },
  { key: 'row100m', title: 'ROW 100M', unit: 'sec', icon: <Ship className="text-teal-400" />, color: '#2dd4bf' },
  { key: 'row400m', title: 'ROW 400M', unit: 'sec', icon: <Ship className="text-teal-500" />, color: '#14b8a6' },
  { key: 'row800m', title: 'ROW 800M', unit: 'sec', icon: <Ship className="text-teal-500" />, color: '#14b8a6' },
  { key: 'row1200m', title: 'ROW 1200M', unit: 'sec', icon: <Ship className="text-teal-500" />, color: '#14b8a6' },
  { key: 'row1Mile', title: 'ROW 1 MILE', unit: 'sec', icon: <Ship className="text-teal-600" />, color: '#0d9488' },
  { key: 'row5k', title: 'ROW 5K', unit: 'sec', icon: <Ship className="text-teal-600" />, color: '#0d9488' },
  { key: 'row10k', title: 'ROW 10K', unit: 'sec', icon: <Ship className="text-teal-700" />, color: '#0f766e' },
  { key: 'rowMarathon', title: 'ROW MARATHON', unit: 'sec', icon: <Ship className="text-teal-800" />, color: '#115e59' },
  { key: 'swimFree100m', title: 'FREESTYLE 100M', unit: 'sec', icon: <Waves className="text-sky-400" />, color: '#38bdf8' },
  { key: 'swimFree400m', title: 'FREESTYLE 400M', unit: 'sec', icon: <Waves className="text-sky-500" />, color: '#0ea5e9' },
  { key: 'swimFree1Mile', title: 'FREESTYLE 1 MILE', unit: 'sec', icon: <Waves className="text-sky-600" />, color: '#0284c7' },
  { key: 'swimFree10k', title: 'FREESTYLE 10K', unit: 'sec', icon: <Waves className="text-sky-700" />, color: '#0369a1' },
  { key: 'swimFreeMarathon', title: 'FREESTYLE MARATHON', unit: 'sec', icon: <Waves className="text-sky-800" />, color: '#075985' },
  { key: 'swimBack100m', title: 'BACKSTROKE 100M', unit: 'sec', icon: <Waves className="text-blue-400" />, color: '#60a5fa' },
  { key: 'swimBack400m', title: 'BACKSTROKE 400M', unit: 'sec', icon: <Waves className="text-blue-500" />, color: '#3b82f6' },
  { key: 'swimBack1Mile', title: 'BACKSTROKE 1 MILE', unit: 'sec', icon: <Waves className="text-blue-600" />, color: '#2563eb' },
  { key: 'swimBack10k', title: 'BACKSTROKE 10K', unit: 'sec', icon: <Waves className="text-blue-700" />, color: '#1d4ed8' },
  { key: 'swimBackMarathon', title: 'BACKSTROKE MARATHON', unit: 'sec', icon: <Waves className="text-blue-800" />, color: '#1e40af' },
  { key: 'swimBreast100m', title: 'BREASTSTROKE 100M', unit: 'sec', icon: <Waves className="text-cyan-400" />, color: '#22d3ee' },
  { key: 'swimBreast400m', title: 'BREASTSTROKE 400M', unit: 'sec', icon: <Waves className="text-cyan-500" />, color: '#06b6d4' },
  { key: 'swimBreast1Mile', title: 'BREASTSTROKE 1 MILE', unit: 'sec', icon: <Waves className="text-cyan-600" />, color: '#0891b2' },
  { key: 'swimBreast10k', title: 'BREASTSTROKE 10K', unit: 'sec', icon: <Waves className="text-cyan-700" />, color: '#0e7490' },
  { key: 'swimBreastMarathon', title: 'BREASTSTROKE MARATHON', unit: 'sec', icon: <Waves className="text-cyan-800" />, color: '#155e75' },
  { key: 'swimFly100m', title: 'BUTTERFLY 100M', unit: 'sec', icon: <Waves className="text-indigo-400" />, color: '#818cf8' },
  { key: 'swimFly400m', title: 'BUTTERFLY 400M', unit: 'sec', icon: <Waves className="text-indigo-500" />, color: '#6366f1' },
  { key: 'swimFly1Mile', title: 'BUTTERFLY 1 MILE', unit: 'sec', icon: <Waves className="text-indigo-600" />, color: '#4f46e5' },
  { key: 'swimFly10k', title: 'BUTTERFLY 10K', unit: 'sec', icon: <Waves className="text-indigo-700" />, color: '#4338ca' },
  { key: 'swimFlyMarathon', title: 'BUTTERFLY MARATHON', unit: 'sec', icon: <Waves className="text-indigo-800" />, color: '#3730a3' },

  // Plyometrics
  { key: 'boxJump', title: 'BOX JUMP', unit: 'cm', icon: <ChevronUp className="text-amber-400" />, color: '#fbbf24' },
  { key: 'broadJump', title: 'BROAD JUMP', unit: 'cm', icon: <ArrowLeftRight className="text-amber-500" />, color: '#f59e0b' },
  { key: 'verticalLeap', title: 'VERTICAL LEAP', unit: 'cm', icon: <Zap className="text-amber-300" />, color: '#fcd34d' },
  { key: 'burpees', title: 'BURPEES', unit: 'Reps', icon: <Activity className="text-amber-600" />, color: '#d97706' },
  { key: 'depthJump', title: 'DEPTH JUMP', unit: 'Reps', icon: <Activity className="text-emerald-500" />, color: '#10b981' },
  { key: 'clapPushUp', title: 'CLAP PUSH-UP', unit: 'Reps', icon: <Zap className="text-amber-500" />, color: '#f59e0b' },

  // Yoga
  { key: 'downwardDog', title: 'DOWNWARD DOG', unit: 'sec', icon: <Sun className="text-violet-500" />, color: '#8b5cf6' },
  { key: 'warrior1', title: 'WARRIOR I', unit: 'sec', icon: <Sword className="text-violet-600" />, color: '#7c3aed' },
  { key: 'warrior2', title: 'WARRIOR II', unit: 'sec', icon: <Sword className="text-violet-700" />, color: '#6d28d2' },
  { key: 'cobraPose', title: 'COBRA POSE', unit: 'sec', icon: <Zap className="text-purple-500" />, color: '#a855f7' },
  { key: 'childsPose', title: 'CHILDS POSE', unit: 'sec', icon: <Moon className="text-purple-400" />, color: '#c084fc' },
  { key: 'treePose', title: 'TREE POSE', unit: 'sec', icon: <TreePine className="text-fuchsia-500" />, color: '#d946ef' },
  { key: 'pigeonPose', title: 'PIGEON POSE', unit: 'sec', icon: <Bird className="text-fuchsia-600" />, color: '#c026d3' },
  { key: 'trianglePose', title: 'TRIANGLE POSE', unit: 'sec', icon: <Triangle className="text-pink-500" />, color: '#ec4899' },
  { key: 'crowPose', title: 'CROW POSE', unit: 'sec', icon: <Bird className="text-pink-600" />, color: '#db2777' },
  { key: 'savasana', title: 'SAVASANA', unit: 'sec', icon: <Bed className="text-slate-400" />, color: '#94a3b8' },

  // ENDURANCE
  { key: 'pushUp', title: 'PUSH-UPS', unit: 'Reps', icon: <User className="text-rose-500" />, color: '#f43f5e' },
  { key: 'sitUp', title: 'SIT-UPS', unit: 'Reps', icon: <User className="text-rose-500" />, color: '#f43f5e' },
  { key: 'kneeRaise', title: 'KNEE RAISES', unit: 'Reps', icon: <User className="text-rose-500" />, color: '#f43f5e' },
  { key: 'legRaise', title: 'LEG RAISES', unit: 'Reps', icon: <User className="text-rose-500" />, color: '#f43f5e' },
  { key: 'singleLegSquat', title: 'SINGLE LEG SQUAT', unit: 'Reps', icon: <Accessibility className="text-rose-600" />, color: '#e11d48' },
  { key: 'airSquat', title: 'AIR SQUAT', unit: 'Reps', icon: <Move className="text-rose-400" />, color: '#fb7185' },
  { key: 'hollowHold', title: 'HOLLOW BODY HOLD', unit: 'sec', icon: <Target className="text-rose-700" />, color: '#be123c' },
  { key: 'plank', title: 'PLANK', unit: 'sec', icon: <Timer className="text-slate-600" />, color: '#475569' },
  { key: 'copenhagenPlank', title: 'COPENHAGEN PLANK', unit: 'sec', icon: <Timer className="text-cyan-700" />, color: '#0e7490' },
  { key: 'farmersCarry', title: 'FARMERS CARRY', unit: 'kg×sec', icon: <Dumbbell className="text-teal-600" />, color: '#0d9488' },

  // Mobility
  { key: 'steps', title: 'Steps', unit: 'steps', icon: <Footprints className="text-cyan-500" />, color: '#0891b2' },
  { key: 'worldsGreatestStretch', title: "WORLD'S GREATEST STRETCH", unit: 'Reps', icon: <Globe className="text-emerald-600" />, color: '#059669' },
  { key: 'hip9090Switch', title: '90/90 HIP SWITCH', unit: 'Reps', icon: <RefreshCw className="text-emerald-700" />, color: '#047857' },
  { key: 'tSpineRotation', title: 'THORACIC ROTATIONS', unit: 'Reps', icon: <RotateCcw className="text-teal-600" />, color: '#0d9488' },
  { key: 'deepSquatHold', title: 'DEEP SQUAT HOLD', unit: 'sec', icon: <ArrowDown className="text-teal-700" />, color: '#0f766e' },
  { key: 'ankleDorsiflexion', title: 'ANKLE DORSIFLEXION', unit: 'cm', icon: <MoveDown className="text-lime-600" />, color: '#65a30d' },
  { key: 'cossackSquat', title: 'COSSACK SQUAT', unit: 'Reps', icon: <Split className="text-lime-700" />, color: '#4d7c0f' },
  { key: 'inchworms', title: 'INCHWORMS', unit: 'Reps', icon: <Bug className="text-green-600" />, color: '#16a34a' },
  { key: 'shoulderPassThrough', title: 'SHOULDER PASS-THROUGHS', unit: 'Reps', icon: <Repeat className="text-green-700" />, color: '#15803d' },

  // Physiotherapy
  { key: 'shoulderExtRot', title: 'SHOULDER EXT. ROTATION', unit: 'Reps', icon: <Activity className="text-cyan-600" />, color: '#0891b2' },
  { key: 'tibialisRaise', title: 'TIBIALIS RAISE', unit: 'Reps', icon: <ChevronUp className="text-cyan-600" />, color: '#0891b2' },
  { key: 'assistedSLSquat', title: 'ASSISTED SINGLE LEG SQUAT', unit: 'Reps', icon: <Accessibility className="text-cyan-700" />, color: '#0e7490' },
  { key: 'singleLegRdl', title: 'SINGLE-LEG RDL', unit: 'Reps', icon: <Anchor className="text-cyan-800" />, color: '#155e75' },
  { key: 'towelScrunches', title: 'TOWEL SCRUNCHES', unit: 'Reps', icon: <Fingerprint className="text-blue-600" />, color: '#2563eb' },
  { key: 'serratusPunch', title: 'SERRATUS PUNCH', unit: 'Reps', icon: <Target className="text-blue-700" />, color: '#1d4ed8' },
  { key: 'pallofPress', title: 'PALLOF PRESS', unit: 'Reps', icon: <ArrowLeftRight className="text-blue-800" />, color: '#1e40af' },
  { key: 'nerveGlides', title: 'NERVE GLIDES', unit: 'Reps', icon: <Zap className="text-indigo-500" />, color: '#6366f1' },
  { key: 'proneYtw', title: 'PRONE Y-T-W', unit: 'Reps', icon: <Move className="text-indigo-600" />, color: '#4f46e5' }
];

export const SINGLE_GRAPHS = [...RAW_SINGLE_GRAPHS].sort((a, b) => {
  const posA = CATEGORY_ORDER_LOOKUP.get(a.key.toLowerCase()) ?? Infinity;
  const posB = CATEGORY_ORDER_LOOKUP.get(b.key.toLowerCase()) ?? Infinity;
  return posA - posB;
});

export const SINGLE_GRAPHS_MAP = new Map(SINGLE_GRAPHS.map(g => [g.key, g]));

export const getStandardUnit = (key: string): string => {
  if (key === 'bpSyst' || key === 'bpDias') return 'mmHg';
  return SINGLE_GRAPHS_MAP.get(key)?.unit || '';
};

export const getThresholds = (key: string): MetricThresholds | undefined => {
  if (key === 'bpSyst') return BP_THRESHOLDS.systolic;
  if (key === 'bpDias') return BP_THRESHOLDS.diastolic;
  return SINGLE_GRAPHS_MAP.get(key)?.thresholds;
};