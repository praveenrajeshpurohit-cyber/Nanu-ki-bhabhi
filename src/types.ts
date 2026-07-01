export interface Butterfly {
  id: string;
  x: number; // Percentage from left (0 to 100)
  y: number; // Percentage from top (0 to 100)
  size: number; // Size in pixels
  color: string; // Tailwinds color or hex
  speedX: number; // Side drift speed
  speedY: number; // Vertical rise speed
  delay: number; // Animation start delay
  scale: number; // Base scale
  rotation: number; // Current rotation angle
  flapSpeed: number; // Duration of flap in seconds
}

export interface AppreciationNote {
  id: string;
  title: string;
  content: string;
  category: "friend" | "guide" | "joy" | "blessing" | "superstar";
  icon: string; // Lucide icon name
  bgColor: string; // Gradient bg class
  borderColor: string;
}

export interface InteractiveTrivia {
  id: string;
  question: string;
  options: string[];
  correctAnswer: number;
  funFact: string;
}
