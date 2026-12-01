import { cards, eq, faqSection, figure, note, p, section, steps, sub, table, terms, ul, type ToolContent } from "./blocks";

export const bmi: ToolContent = {
  intro:
    "Use this free, instant BMI Calculator (in both cm/kg and ft/in/lbs) to check your Body Mass Index, see your healthy weight range, and view advanced metrics like BMI Prime and Ponderal Index.",
  article: [
    steps(
      "how-to",
      "How to Use This BMI Calculator",
      "Follow these simple steps to check your BMI in seconds:",
      [
        ["Choose Your Units", "Select Imperial (feet, inches, pounds) or Metric (centimeters, kilograms)."],
        ["Enter Age and Gender", "Type in your age and select your gender. (If you enter ages 2–17, the calculator automatically uses CDC growth percentiles.)"],
        ["Enter Height and Weight", "Type your current height and weight into the boxes."],
        ["Click Calculate", "View your BMI score, weight category, healthy weight range, BMI Prime, and Ponderal Index right away."],
      ],
      "How to use",
    ),
    section(
      "what-is-bmi",
      "What Is Body Mass Index (BMI)?",
      [
        p("Body Mass Index (BMI) is a simple screening tool that compares your weight to your height. Health experts use it to place adults into general weight groups, such as underweight, healthy weight, overweight, or obesity."),
        p("Because BMI only uses height and weight, it is a starting point—not a medical diagnosis. It cannot tell the difference between body fat and muscle mass."),
      ],
      { nav: "What is BMI" },
    ),
    section(
      "bmi-categories",
      "Adult BMI Categories Chart",
      [
        p("For adults aged 18 and older, standard [World Health Organization (WHO)](https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html) and [Centers for Disease Control and Prevention (CDC)](https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html) categories are:"),
        figure(
          "/blog/adult-bmi-scale.webp",
          "Adult BMI scale showing underweight below 18.5, healthy weight 18.5 to 24.9, overweight 25.0 to 29.9, and obesity 30.0 and above.",
          1376,
          768,
        ),
        table(
          ["BMI Range", "Weight Category", "What It Means"],
          ["Below 18.5", "Underweight", "Weight is lower than the standard healthy range for your height."],
          ["18.5 – 24.9", "Healthy Weight", "Balanced weight-to-height ratio linked to lower health risks."],
          ["25.0 – 29.9", "Overweight", "Weight is above the standard healthy range; may reflect extra fat or muscle."],
          ["30.0 – 34.9", "Obesity (Class 1)", "Higher body weight that may increase metabolic and heart risks."],
          ["35.0 – 39.9", "Obesity (Class 2)", "Elevated weight range where medical guidance is often helpful."],
          ["40.0 or higher", "Obesity (Class 3)", "Severe obesity range with higher long-term health risks."],
        ),
      ],
      { nav: "Categories" },
    ),
    section(
      "bmi-children",
      "BMI for Children and Teens (Ages 2–17)",
      [
        p("Adult BMI charts do not apply to growing kids and teens. When you enter an age between 2 and 17, this calculator uses official CDC BMI-for-age growth percentiles based on age and sex:"),
        ul(
          "**Below the 5th percentile:** Underweight",
          "**5th to under the 85th percentile:** Healthy weight",
          "**85th to under the 95th percentile:** Overweight",
          "**95th percentile or higher:** Obesity",
        ),
        p("If you are checking BMI for a child or teen, always share the result with a pediatrician who can look at their full growth history."),
      ],
      { nav: "Children & teens" },
    ),
    section(
      "bmi-prime",
      "Understanding BMI Prime and Ponderal Index",
      [
        p("Unlike basic tools, this calculator also gives you two helpful extra numbers:"),
        terms(
          [
            "BMI Prime",
            "This compares your BMI to the upper limit of a healthy BMI (25.0). A BMI Prime under 1.00 means you are in the healthy or underweight range (for example, 0.92 means you are 8% below the overweight cutoff). A score over 1.00 means you are in the overweight or obese range.",
          ],
          [
            "Ponderal Index (PI)",
            "Standard BMI can sometimes seem too high for very tall people and too low for very short people. The Ponderal Index divides weight by height cubed (height³), making it fairer for people who are very tall or very short. A normal adult PI usually falls between 11 and 14.",
          ],
        ),
      ],
      { nav: "BMI Prime", tone: "brand" },
    ),
    section(
      "formula",
      "How Is BMI Calculated? (Formulas)",
      [
        p("You can calculate BMI yourself using either metric or imperial units:"),
        p("**Metric Formula:** Weight (kg) ÷ [Height (m)]²"),
        p("Example: If you weigh 70 kg and are 1.75 m tall:"),
        eq("70 ÷ (1.75 × 1.75) = 22.9"),
        p("**Imperial Formula:** [Weight (lbs) ÷ Height (in)²] × 703"),
      ],
      { nav: "Formula", half: true },
    ),
    section(
      "after-checking",
      "What to Do After Checking Your BMI",
      [
        p("Your BMI gives you a quick snapshot, and you can use our other free tools to get a fuller picture of your health:"),
        cards(
          sub(
            "Check Muscle vs. Fat",
            p("If you lift weights or exercise often, BMI may read high due to muscle. Use our [Free Body Fat Percentage Calculator](/body-fat-percentage-calculator) to separate fat mass from lean muscle."),
          ),
          sub(
            "Find Your Daily Calorie Needs",
            p("Want to lose, gain, or maintain weight? Enter your stats into our [TDEE Calculator](/tdee-calculator) to see how many calories you burn each day."),
          ),
          sub(
            "Plan Your Daily Meals",
            p("Use our [Macro Calculator](/macro-calculator) to set simple daily goals for protein, carbs, and healthy fats."),
          ),
        ),
      ],
      { nav: "Next steps", half: true },
    ),
    faqSection("Frequently Asked Questions (FAQs)"),
    section("disclaimer", "Medical Disclaimer", [
      note(
        "This BMI Calculator provides estimates for educational and informational purposes only and is not a substitute for professional medical advice, diagnosis, or treatment. Always talk to a doctor or qualified healthcare provider before making changes to your diet, weight, or exercise plan.",
      ),
    ]),
  ],
  faqs: [
    {
      question: "What is a healthy BMI for adults?",
      answer:
        "For most adults aged 18 and older, a healthy BMI falls between 18.5 and 24.9. Keeping your weight in this range helps lower your risk for heart issues and type 2 diabetes, as noted by the [National Heart, Lung, and Blood Institute (NHLBI)](https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm).",
    },
    {
      question: "Is BMI the same for men and women?",
      answer:
        "Yes. For adults, the exact same BMI chart applies to both men and women. However, women naturally carry more essential body fat than men, which is why checking your body fat percentage alongside BMI is helpful.",
    },
    {
      question: "Why is BMI not accurate for athletes or muscular people?",
      answer:
        "Muscle tissue weighs more than fat tissue by volume. Because BMI only looks at total weight and height, a fit athlete with heavy muscle mass can get an \"overweight\" BMI score even with very low body fat. [Read our full guide on BMI for muscular people](/blog/why-bmi-is-not-accurate-for-muscular-people).",
    },
    {
      question: "Does BMI show where body fat is stored?",
      answer:
        "No. BMI cannot tell if fat is stored around your waist or on your hips and thighs. Carrying extra fat around the belly carries higher health risks than fat stored in other areas.",
    },
    {
      question: "How often should I check my BMI?",
      answer:
        "Checking your BMI once every 2 to 4 weeks is enough to spot real weight trends. Daily checks are not helpful because normal water changes and meals make your weight go up and down each day.",
    },
  ],
  sources: [
    { label: "CDC - Adult BMI Categories", url: "https://www.cdc.gov/bmi/adult-calculator/bmi-categories.html" },
    { label: "CDC - BMI FAQs", url: "https://www.cdc.gov/bmi/faq/" },
    { label: "NHLBI - Body Mass Index Calculator", url: "https://www.nhlbi.nih.gov/health/educational/lose_wt/BMI/bmicalc.htm" },
  ],
};
