
export interface QuizAnswer {
  questionId: string;
  value: string;
}

export interface Question {
  id: string;
  text: string;
  options: {
    label: string;
    value: string;
    icon?: string;
  }[];
}

export interface BreedRecommendation {
  name: string;
  explanation: string;
  traits: string[];
  energyLevel: 'Low' | 'Moderate' | 'High';
  size: 'Small' | 'Medium' | 'Large';
}

export interface QuizResult {
  breeds: BreedRecommendation[];
  summary: string;
}
