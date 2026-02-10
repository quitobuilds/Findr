import { ListTokenForm } from "@/components/token/ListTokenForm";

export const metadata = {
  title: "List a Token - Findr",
  description: "List any token on any chain for free with X verification",
};

export default function ListTokenPage() {
  return (
    <div className="max-w-[1400px] mx-auto px-4 py-10">
      <ListTokenForm />
    </div>
  );
}
