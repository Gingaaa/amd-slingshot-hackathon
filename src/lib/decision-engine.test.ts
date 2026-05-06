import { evaluateMeal, PatientCondition, MealMacros } from "./decision-engine";

describe("Decision Engine", () => {
  const healthyMeal: MealMacros = { calories: 500, protein: 30, carbs: 40, fat: 15, sugar: 10, sodium: 300 };
  const highSugarMeal: MealMacros = { calories: 800, protein: 10, carbs: 120, fat: 20, sugar: 60, sodium: 400 };
  const highSodiumMeal: MealMacros = { calories: 600, protein: 20, carbs: 50, fat: 25, sugar: 15, sodium: 1000 };

  test("approves a healthy meal for a normal profile", () => {
    const result = evaluateMeal("None", healthyMeal);
    expect(result.isApproved).toBe(true);
    expect(result.alertLevel).toBe("None");
  });

  test("flags a critical alert for high sugar if patient has Type 2 Diabetes", () => {
    const result = evaluateMeal("Type 2 Diabetes", highSugarMeal);
    expect(result.isApproved).toBe(false);
    expect(result.alertLevel).toBe("Critical");
    expect(result.feedback).toContain("safe sugar limits");
  });

  test("flags a critical alert for high sodium if patient has Hypertension", () => {
    const result = evaluateMeal("Hypertension", highSodiumMeal);
    expect(result.isApproved).toBe(false);
    expect(result.alertLevel).toBe("Critical");
    expect(result.feedback).toContain("Sodium level is dangerously high");
  });

  test("does not flag high sugar critically for Hypertension profile", () => {
    const result = evaluateMeal("Hypertension", highSugarMeal);
    // It's not critically flagged for sodium, and not diabetic.
    // However, it might hit warning if calories > 1200, but here calories is 800.
    expect(result.isApproved).toBe(true);
    expect(result.alertLevel).toBe("None");
  });
});
