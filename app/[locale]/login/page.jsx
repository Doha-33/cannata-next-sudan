"use client";

import React from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Link from "next/link";
import { Button } from "react-bootstrap";
import Image from "next/image";
import { useRouter } from "next/navigation";
import ApiClient from "@/Services/APIs";
import "./Login.css";
import { useState } from "react";
const schema = yup.object().shape({
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "At least 6 characters")
    .required("Password is required"),
});

const Login = ({ params }) => {
  const router = useRouter();
  const [apiError, setApiError] = React.useState("");

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    try {
      const response = await ApiClient.post("merchant/login", data);
      localStorage.setItem("Auth_Token", response.data.token);
      router.push(`/${params.locale}`);
    } catch (error) {
      console.error("❌ API Error:", error.response?.data?.message);
      setApiError(error.response?.data?.message || "Something went wrong");
    }
  };

  return (
    <div className="login">
      <div className="wrapper">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="logo">
            <Image src="/cannata21.png" alt="Logo" width={120} height={70} />
          </div>
          <h2 style={{ color: "gray" }}>Login</h2>
          <p style={{ color: "gray" }}>
            Enter your email and password to login
          </p>

          <div className="input-field">
            <input type="text" {...register("email")} />
            <label>Enter your email</label>
            {errors.email && (
              <span className="error">{errors.email.message}</span>
            )}
          </div>

          <div className="input-field">
            <input type="password" {...register("password")} />
            <label>Enter your password</label>
            {errors.password && (
              <span className="error">{errors.password.message}</span>
            )}
          </div>

          {/* <div className="forget">
            <label className="remember" htmlFor="remember">
              <input type="checkbox" id="remember" />
              <p>Remember me</p>
            </label>
            <a href="#">Forgot password?</a>
          </div> */}

          <button className="button-log" type="submit">
            Login
          </button>
          {apiError && <p className="error-message">{apiError}</p>}

          <div className="register">
            <p>
              Don’t have an account?{" "}
              <Link className="Link" href={`/${params.locale}/signUp`}>
                Sign Up
              </Link>
              <br /> Or continue with
            </p>

            <Button variant="light" className="mt-2 mx-2">
              <Image
                className="p-2"
                src="/images/Socialicon.png"
                alt="Facebook"
                width={30}
                height={30}
              />
              <span>Login with Facebook</span>
            </Button>

            <Button variant="light" className="mt-2 mx-2">
              <Image
                className="p-2"
                src="/images/Socialicon(1).png"
                alt="Google"
                width={30}
                height={30}
              />
              <span>Login with Google</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default Login;
