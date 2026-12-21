import { redirect } from "next/navigation";

// Old template address, kept so existing links still work.
export default function Page() {
  redirect("/blog");
}
