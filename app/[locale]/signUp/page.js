"use client";

import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { yupResolver } from "@hookform/resolvers/yup";
import * as yup from "yup";
import Link from "next/link";
import { Button } from "react-bootstrap";
import Image from "next/image";
import "./SignUp.css";
import ApiClient from "@/Services/APIs";
import { useRouter } from "next/navigation";

const schema = yup.object().shape({
  name: yup
    .string()
    .required("Name is required")
    .min(3, "At least 3 characters"),
  email: yup.string().email("Invalid email").required("Email is required"),
  password: yup
    .string()
    .min(6, "At least 6 characters")
    .required("Password is required"),
  password_confirmation: yup
    .string()
    .oneOf([yup.ref("password"), null], "Passwords must match")
    .required("Confirm password is required"),
});

const SignUp = ({ params }) => {
  const [backendError, setBackendError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const  locale  = params.locale;
  const router = useRouter();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm({
    resolver: yupResolver(schema),
  });

  const onSubmit = async (data) => {
    setBackendError("");
    setIsLoading(true); // Start spinner
    try {
      const response = await ApiClient.post("merchant/register", data);
      console.log("✅ API Response:", response);

      router.push(`/${locale}/login`);
    } catch (error) {
      const message =
        error?.response?.data?.message ||
        "An error occurred during registration.";
      setBackendError(message);
      console.error("❌ API Error:", message);
    } finally {
      setIsLoading(false); // Stop spinner regardless of success or error
    }
  };

  return (
    <div className="login">
      <div className="wrapper">
        <form onSubmit={handleSubmit(onSubmit)}>
          <div className="logo">
            <Image src="/cannata21.png" alt="Logo" width={120} height={70} />
          </div>

          <h2 style={{ color: "gray" }}>Sign Up</h2>
          <p style={{ color: "gray" }}>Enter your details to sign up</p>

          <div className="input-field">
            <input type="text" {...register("name")} />
            <label>Enter your name</label>
            {errors.name && (
              <span className="error">{errors.name.message}</span>
            )}
          </div>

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

          <div className="input-field">
            <input type="password" {...register("password_confirmation")} />
            <label>Confirm your password</label>
            {errors.password_confirmation && (
              <span className="error">
                {errors.password_confirmation.message}
              </span>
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
            Sign Up 
            {isLoading && (
              <div className="spinner-container">
                <div className="sk-fading-circle">
                  <div className="sk-circle1 sk-circle"></div>
                  <div className="sk-circle2 sk-circle"></div>
                  <div className="sk-circle3 sk-circle"></div>
                  <div className="sk-circle4 sk-circle"></div>
                  <div className="sk-circle5 sk-circle"></div>
                  <div className="sk-circle6 sk-circle"></div>
                  <div className="sk-circle7 sk-circle"></div>
                  <div className="sk-circle8 sk-circle"></div>
                  <div className="sk-circle9 sk-circle"></div>
                  <div className="sk-circle10 sk-circle"></div>
                  <div className="sk-circle11 sk-circle"></div>
                  <div className="sk-circle12 sk-circle"></div>
                </div>
              </div>
            )}
          </button>
          {backendError && <div className="error-message">{backendError}</div>}

          <div className="register">
            <p>
              Have an account?{" "}
              <Link className="Link" href={`/${locale}/login`}>
                Sign In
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
              <span>Sign up with Facebook</span>
            </Button>

            <Button variant="light" className="mt-2 mx-2">
              <Image
                className="p-2"
                src="/images/Socialicon(1).png"
                alt="Google"
                width={30}
                height={30}
              />
              <span>Sign up with Google</span>
            </Button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default SignUp;
