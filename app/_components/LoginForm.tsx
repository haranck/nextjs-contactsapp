"use client";
import React from "react";
import { loginAction } from "../actions/auth";

const LoginForm = () => {
  return (
    <form
      action={loginAction}
      className="w-full max-w-md space-y-5 rounded-2xl border border-gray-200 bg-white px-6 py-8 shadow-xl sm:px-8"
    >
      <div>
        <label
          className="mb-2 block text-sm font-medium text-gray-700"
          htmlFor="email"
        >
          Email
        </label>
        <input
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          id="email"
          name="email"
          type="email"
          placeholder="you@example.com"
        />
      </div>
      <div>
        <label
          className="mb-2 block text-sm font-medium text-gray-700"
          htmlFor="password"
        >
          Password
        </label>
        <input
          className="w-full rounded-lg border border-gray-300 px-4 py-3 text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20"
          id="password"
          name="password"
          type="password"
          placeholder="******************"
        />
      </div>
      <button
        className="w-full rounded-lg bg-blue-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
        type="submit"
      >
        Sign In
      </button>
    </form>
  );
};

export default LoginForm;
