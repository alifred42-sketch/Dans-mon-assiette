export type RecipeSection = {
  title: string;
  lines: string[];
};

export type RobotDevice = "monsieur_cuisine" | "thermomix" | "cookeo";

export type RobotInstructionStep = {
  title?: string;
  action: string;
  duration?: string;
  temperature?: string;
  speed?: string;
  direction?: "normal" | "inverse" | "not_applicable";
  note?: string;
};

export type RobotInstructionBlock = {
  compatible: boolean;
  steps: RobotInstructionStep[];
  compatibilityNote?: string;
};

export type RobotInstructions = Partial<Record<RobotDevice, RobotInstructionBlock>>;

export type Recipe = {
  id: string;
  name: string;
  ingredients: string[];
  steps: string[];
  /** Anciennes notes robot conservées pour migration contrôlée. */
  robot: string[];
  /** Réglages séparés par appareil ; seuls les blocs vérifiés sont renseignés. */
  robot_instructions?: RobotInstructions;
  notes: string[];
  sections?: RecipeSection[];
  blurb?: string;
  source: string;
  timePrep?: string;
  timeCook?: string;
  /** Paramètres de cuisson au four lorsqu'ils sont explicitement fournis dans la fiche. */
  ovenTemperature?: number | null;
  ovenTime?: string;
  servings?: string;
  image?: string;
  imageAlt?: string;
  imageSourceUrl?: string;
  imageCredit?: string;
  /** Airfryer conversion derived from explicit oven instructions; null means review needed. */
  airfryer_compatible?: boolean;
  airfryer_temps?: number | null;
  airfryer_temperature?: number | null;
  /** Précision sur les seuls éléments à cuire à l’Airfryer. */
  airfryer_note?: string;
  fete?: string;
  sous_fete?: string;
  regime?: string;
  sous_regime?: string;
  numero?: number;
};

export type PlanSlot = {
  week: number;
  day: string;
  meal: string;
  name: string;
  recipeId: string | null;
};

export type BatchItem = {
  week: number;
  text: string;
  type: string;
};

export type CourseRow = {
  week: number;
  dish: string;
  ingredient: string;
  aisle: string;
};

export type Collection = {
  slug: string;
  name: string;
  blurb: string;
  recipeIds: string[];
};

export type Breakfast = {
  week: number;
  title: string;
  lines: string[];
};

export type Carnet = {
  title: string;
  subtitle: string;
  recipes: Recipe[];
  plan: PlanSlot[];
  batch: BatchItem[];
  courses: CourseRow[];
  collections: Collection[];
  breakfasts: Breakfast[];
};
