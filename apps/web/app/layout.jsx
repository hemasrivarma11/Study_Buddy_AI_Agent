import "./globals.css";

export const metadata = {
  title: "Study Buddy | Learn one step at a time",
  description: "A patient AI study partner that explains ideas simply and quizzes you one question at a time.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
