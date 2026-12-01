import { cards, faqSection, figure, note, p, section, sub, table, ul, type ToolContent } from "./blocks";

export const bodyFat: ToolContent = {
  intro:
    "Use this free, instant Body Fat Percentage Calculator (in both cm/kg and inches/lbs) to calculate your body fat without calipers, check your lean muscle mass, and see exactly how much fat you need to lose to reach your target fitness level.",
  article: [
    section(
      "how-to-measure",
      "How to Measure Yourself Accurately at Home (Visual Tape Guide)",
      [
        p("Using a flexible measuring tape gives reliable results only if you measure the exact right spots. Follow this step-by-step measurement guide before entering your numbers:"),
        figure(
          "/blog/body-fat-tape-measurement-guide.webp",
          "Diagram of tape placement for body fat: neck on both figures, waist at the navel for men, natural waist and widest hip point for women.",
          1408,
          768,
        ),
        ul(
          "**Neck Circumference:** Measure just below your larynx (Adam's apple), keeping the tape level and slightly angled downward toward the front. Do not flare out your neck muscles.",
          "**Waist Circumference (Men):** Measure horizontally around your abdomen directly at the navel (belly button) level. Stand relaxed and measure after a normal exhale—do not suck in your stomach.",
          "**Waist Circumference (Women):** Measure horizontally at the narrowest point of your natural waist, usually just above the belly button.",
          "**Hip Circumference (Women Only):** Stand with your feet together and measure around the widest part of your hips and buttocks, keeping the tape parallel to the floor.",
        ),
        note("**Pro Tip:** Take your measurements first thing in the morning before eating or drinking, and make sure the tape sits flat against your skin without compressing it."),
      ],
      { nav: "How to measure" },
    ),
    section(
      "body-fat-chart",
      "Body Fat Percentage Categories (ACE Chart)",
      [
        p("Unlike standard weight scales, body fat ranges vary significantly between men and women because women naturally carry higher levels of essential fat for hormonal and reproductive health. According to the American Council on Exercise (ACE), standard body fat categories are:"),
        table(
          ["Category", "Women", "Men", "What It Means"],
          ["Essential Fat", "10% – 13%", "2% – 5%", "Minimum fat required for basic physical and hormonal function."],
          ["Athletes", "14% – 20%", "6% – 13%", "Typical range for competitive athletes and high-intensity trainers."],
          ["Fitness", "21% – 24%", "14% – 17%", "Lean, toned appearance with visible muscle definition."],
          ["Average / Acceptable", "25% – 31%", "18% – 24%", "General healthy range, though carrying slightly higher fat reserves."],
          ["Obesity", "32% or higher", "25% or higher", "Higher risk for metabolic and cardiovascular health issues."],
        ),
      ],
      { nav: "ACE chart" },
    ),
    section(
      "navy-method",
      "How This Calculator Works (U.S. Navy Method)",
      [
        p("This tool uses the **U.S. Navy Body Fat Formula**, a science-backed anthropometric equation developed by researchers at the Naval Health Research Center to estimate body density without expensive lab equipment:"),
        ul(
          "**For Men:** Compares waist and neck measurements against overall height.",
          "**For Women:** Compares waist, hip, and neck measurements against overall height.",
        ),
        p("Because excess body fat primarily accumulates around the midsection and hips—while neck circumference stays relatively proportional to lean frame size—this ratio accurately estimates your overall body composition. For broader health context, health authorities like the [Centers for Disease Control and Prevention (CDC)](https://www.cdc.gov/healthy-weight-growth/about/index.html) recommend looking at body composition alongside waist circumference and daily physical activity rather than relying on body weight alone."),
      ],
      { nav: "Navy method", tone: "brand" },
    ),
    section(
      "pediatric-rfmp",
      "Body Fat Estimates for Ages 8–17 (RFMp / RFM Method)",
      [
        p("For children and teens aged 8 to 17, this calculator automatically switches from the U.S. Navy formula to the Relative Fat Mass (RFMp and RFM) equations validated by NHANES research:"),
        ul(
          "**Ages 8–14 (RFMp):** Uses your height-to-waist ratio and sex to provide a general pediatric body fat range.",
          "**Ages 15–17 (RFM):** Uses the adolescent height-to-waist equation to display an estimated range (±2%).",
        ),
        p("Because neck and hip measurements are not required for youth screening, simply enter height and waist circumference to view the result. Automated estimates are not provided for children under age 8 or heavily active competitive youth athletes."),
      ],
      { nav: "Ages 8–17" },
    ),
    section(
      "after-checking",
      "What to Do After Finding Your Body Fat Percentage",
      [
        p("Knowing your current body fat and lean mass makes it easy to plan your next fitness steps:"),
        cards(
          sub(
            "If Your Goal Is Fat Loss",
            p("Enter your weight and activity level into our [TDEE Calculator](/tdee-calculator) to find your maintenance calories, then reduce your daily intake by 300 to 500 calories for steady, sustainable fat loss."),
          ),
          sub(
            "If You Want to Protect Lean Muscle",
            p("Use our [Macro Calculator](/macro-calculator) to calculate your daily protein target so you lose fat—not muscle—during a calorie deficit."),
          ),
          sub(
            "If You Want to Compare Standard Ratios",
            p("Check how your height-to-weight ratio compares using our [BMI Calculator](/bmi-calculator)."),
          ),
        ),
      ],
      { nav: "Next steps" },
    ),
    faqSection("Frequently Asked Questions (FAQs)"),
    section("disclaimer", "Medical Disclaimer", [
      note(
        "This Body Fat Percentage Calculator provides estimates for educational and informational purposes only and is not a substitute for professional medical advice, diagnosis, or clinical testing. Always consult a qualified healthcare provider before making significant changes to your diet or exercise routine.",
      ),
    ]),
  ],
  faqs: [
    {
      question: "How can I calculate my body fat percentage without calipers?",
      answer:
        "You can calculate your body fat at home using just a soft measuring tape and the U.S. Navy method used in this calculator. By entering your height, neck, waist, and hip (for women) measurements in either centimeters or inches, you get an immediate estimate without needing skinfold calipers or a smart scale.",
    },
    {
      question: "How accurate is the U.S. Navy body fat calculator?",
      answer:
        "When measurements are taken properly, the U.S. Navy formula is accurate within 3% to 4% of clinical methods like DEXA scans or hydrostatic weighing. Its biggest advantage is tracking trends over time—if your waist measurement drops while your weight stays steady, you are losing fat and gaining muscle.",
    },
    {
      question: "How is body fat percentage different from BMI?",
      answer:
        "Standard BMI is a quick screening tool that divides your weight by your height, making it useful for general health checks (you can check yours with our [Free BMI Calculator](/bmi-calculator)). However, because BMI cannot distinguish between muscle and fat, it may overestimate body fat in muscular individuals. Body fat percentage separates lean tissue from fat mass, giving you a more detailed breakdown of your body composition.",
    },
    {
      question: "What is a healthy body fat percentage for women over 40?",
      answer:
        "As hormone levels shift with age, a healthy and realistic body fat range for women over 40 typically falls between 23% and 33%, depending on activity level and muscle mass. Focusing on strength training and adequate protein helps preserve lean mass at any age.",
    },
    {
      question: "How often should I measure my body fat?",
      answer:
        "Check your body fat every 2 to 4 weeks under identical conditions (morning, fasted, same tape placement). Measuring daily is not recommended because temporary water retention and digestion can slightly change waist measurements.",
    },
  ],
  sources: [
    { label: "CDC - About Healthy Weight and Growth", url: "https://www.cdc.gov/healthy-weight-growth/about/index.html" },
    { label: "American Council on Exercise - Body Fat Percentage", url: "https://www.acefitness.org/resources/everyone/blog/112/what-are-the-guidelines-for-percentage-of-body-fat-loss/" },
  ],
};
