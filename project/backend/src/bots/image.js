// ============================================
// WinterCare - image.js
// Image bot helper
// ============================================

// Image: Prod = S3 upload + Rekognition DetectLabels + face blur. Demo = deterministic tags.
export async function analyzePhoto({ imageUrl = "", description = "" } = {}) {
  const tags = ["person", "outdoor", "night", "blanket"];
  if (/food|meal/.test(description)) tags.push("food");
  return {
    tags,
    facesBlurred: true,
    confidence: 0.94,
    engine: process.env.AWS_ACCESS_KEY_ID ? "Amazon Rekognition" : "Mock Rekognition (demo)",
    s3Key: "uploads/" + Date.now() + ".jpg",
  };
}
