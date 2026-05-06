export type PatientCondition = "Type 2 Diabetes" | "Hypertension" | "None";

export interface MealMacros {
  calories: number;
  protein: number;
  carbs: number;
  fat: number;
  sugar: number;
  sodium: number; // in mg
}

export interface DecisionResult {
  isApproved: boolean;
  alertLevel: "None" | "Warning" | "Critical";
  feedback: string;
}

export function evaluateMeal(condition: PatientCondition, meal: MealMacros): DecisionResult {
  if (condition === "Type 2 Diabetes") {
    if (meal.sugar > 50) {
      return {
        isApproved: false,
        alertLevel: "Critical",
        feedback: "This meal exceeds safe sugar limits for your diabetic profile."
      };
    } else if (meal.carbs > 80) {
      return {
        isApproved: false,
        alertLevel: "Warning",
        feedback: "High carbohydrate content detected. Monitor your blood glucose."
      };
    }
  }

  if (condition === "Hypertension") {
    if (meal.sodium > 800) {
      return {
        isApproved: false,
        alertLevel: "Critical",
        feedback: "Sodium level is dangerously high for hypertension management."
      };
    }
  }

  // General healthy logic
  if (meal.calories > 1200) {
    return {
      isApproved: false,
      alertLevel: "Warning",
      feedback: "This is a very high-calorie meal. Ensure you balance the rest of your day."
    };
  }

  return {
    isApproved: true,
    alertLevel: "None",
    feedback: "This meal aligns well with your health profile."
  };
}
