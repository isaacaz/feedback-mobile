export interface OnboardingPages {
  id: number;
  image: string;
  text: string;
  textColor: string;
  backgroundColor: string;
}

const pages: OnboardingPages[] = [
  {
    id: 1,
    image: require("../assets/animations/Lottie1.json"),
    text: "Lorem Ipsum dolor sit amet",
    textColor: "#005b4f",
    backgroundColor: "#ffa3ce",
  },
  {
    id: 2,
    image: require("../assets//animations/Lottie2.json"),
    text: "Lorem Ipsum dolor sit amet",
    textColor: "#1e2169",
    backgroundColor: "#bae4fd",
  },
  {
    id: 3,
    image: require("../assets//animations/Lottie3.json"),
    text: "Lorem Ipsum dolor sit amet",
    textColor: "#F15937",
    backgroundColor: "#faeb8a",
  },
];

export default pages;
