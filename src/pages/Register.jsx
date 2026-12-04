import { FormInput, SubmitBtn } from "../components";

import { Form, Link, redirect } from "react-router-dom";
import { customFetch } from "../utils";

export const action = async ({ request }) => {
  const formData = await request.formData();
  const data = Object.fromEntries(formData); //transforma datele din <Form></Form> intr-un obiect de tip {[cheie, valoare]} care va rezulta in: {username: "Stefan Daniel", email: "email@test.com", password: "secret" }

  try {
    const response = await customFetch.post("/auth/local/register", data);
    alert(`account created successfully`);
    return redirect("/login");
  } catch (error) {
    console.log("FULL ERROR:", error);
    const errorMessage =
      error?.response?.data?.error?.message ||
      `please double check your credentials`;
    console.log(errorMessage);

    alert(`${errorMessage}`);
    return null;
  }
};

const Register = () => {
  return (
    <section className="h-screen grid place-items-center ">
      <Form
        method="POST"
        className="card w-96 p-8 bg-base-100 shadow flex flex-col gap-y-4"
      >
        <h4 className="text-center text-3xl font-bold">Register</h4>
        <FormInput type="text" label="username" name="username" />
        <FormInput type="email" label="email" name="email" />
        <FormInput type="password" label="password" name="password" />
        <div className="mt-4">
          <SubmitBtn text="register" />
        </div>
        <p className="text-center">
          Already a member?
          <Link
            to="/login"
            className="ml-2 link link-hover link-primary capitalize"
          >
            login
          </Link>
        </p>
      </Form>
    </section>
  );
};

export default Register;
