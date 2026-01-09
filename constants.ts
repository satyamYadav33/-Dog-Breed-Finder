
import { Question } from './types';

export const QUESTIONS: Question[] = [
  {
    id: 'living_space',
    text: 'Where do you live?',
    options: [
      { label: 'Apartment', value: 'apartment', icon: '🏢' },
      { label: 'House with Small Yard', value: 'house_small_yard', icon: '🏡' },
      { label: 'House with Large Yard', value: 'house_large_yard', icon: '🏰' },
      { label: 'Farm / Rural Area', value: 'rural', icon: '🚜' }
    ]
  },
  {
    id: 'activity_level',
    text: 'How active is your daily lifestyle?',
    options: [
      { label: 'Relaxed (Short walks)', value: 'low', icon: '🛋️' },
      { label: 'Moderate (Daily walk/play)', value: 'moderate', icon: '🚶' },
      { label: 'Active (Running/Hiking)', value: 'high', icon: '🏃' },
      { label: 'Very Active (Athlete level)', value: 'extreme', icon: '🏔️' }
    ]
  },
  {
    id: 'experience',
    text: 'What is your experience level with dogs?',
    options: [
      { label: 'First-time owner', value: 'novice', icon: '🌱' },
      { label: 'Had dogs before', value: 'intermediate', icon: '🐕' },
      { label: 'Highly experienced', value: 'expert', icon: '🎓' }
    ]
  },
  {
    id: 'time_commitment',
    text: 'How much time can you dedicate to grooming/training?',
    options: [
      { label: 'Minimal (Busy schedule)', value: 'low', icon: '⏰' },
      { label: 'Moderate (A few hours a week)', value: 'moderate', icon: '🧹' },
      { label: 'Plenty (Passionate hobby)', value: 'high', icon: '🏆' }
    ]
  },
  {
    id: 'household',
    text: 'Who else lives in your home?',
    options: [
      { label: 'Just me / Adults only', value: 'adults', icon: '👤' },
      { label: 'Small children', value: 'kids', icon: '👶' },
      { label: 'Other pets', value: 'pets', icon: '🐱' },
      { label: 'Both kids and pets', value: 'busy', icon: '🏘️' }
    ]
  },
  {
    id: 'allergies',
    text: 'Does anyone in your home have dog allergies?',
    options: [
      { label: 'Yes, need hypoallergenic', value: 'yes', icon: '🤧' },
      { label: 'No allergies here', value: 'no', icon: '✅' }
    ]
  }
];
