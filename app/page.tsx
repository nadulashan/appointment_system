import "dotenv/config"
import SignUpForm from "@/components/signUp";

export default function Home() {
  return (
    <div className="flex flex-col">
      <SignUpForm/>
    </div>
  );
}
