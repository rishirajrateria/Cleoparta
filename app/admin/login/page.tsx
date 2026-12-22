import { redirect } from "next/navigation";
import { Cat } from "@/components/cats";
import { adminReady, isAdmin } from "@/lib/auth";
import { LoginForm } from "../forms";
export default async function Login() {
  if (await isAdmin()) redirect("/admin");
  return (
    <main className="login">
      <div className="login-card"><Cat pose="peek" coat="cream" queen className="login-cat" />
        <h1>Hello, Your Highness</h1>
        {adminReady() ? <LoginForm /> : <p>Set <code>ADMIN_PASSWORD</code> (10 characters or more) in the hosting settings, then redeploy.</p>}
      </div>
    </main>
  );
}
