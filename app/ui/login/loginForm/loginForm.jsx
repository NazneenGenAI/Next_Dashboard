"use client";

import { useActionState } from "react"; 
import { authenticate } from "@/app/lib/actions";
import styles from "./loginForm.module.css";

const LoginForm = () => {
  const [state, formAction] = useActionState(authenticate, undefined);

  return (
    <form action={formAction} className={styles.form}>
      <h1>Login</h1>
      <input type="text" name="username" placeholder="Username" required />
      <input type="password" name="password" placeholder="Password" required />
      <button type="submit">Login</button>

      {state && <p className={styles.error}>{state}</p>}
    </form>
  );
};

export default LoginForm;
