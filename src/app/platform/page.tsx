import { redirect } from "next/navigation";
export const metadata = { title: "Tecnologias" };
export default function Page() {
  redirect("/#what-we-do");
}
