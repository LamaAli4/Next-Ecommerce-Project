import { Button } from "@/components/ui/button";

export default function Home() {
  return (
    <div>
      <h1 className="m-2 font-serif font-bold">Welcome to My Next.js App!</h1> 
      <Button variant={"destructive"}>CLick me</Button>
    </div>
  );
}
