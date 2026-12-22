import { redirect } from "next/navigation";

// A proposta passou para /servicos. Esta pasta (servicos-novo) pode ser apagada.
export default function Page() {
  redirect("/servicos");
}
