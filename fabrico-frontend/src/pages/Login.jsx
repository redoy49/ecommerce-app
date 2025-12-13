import React, { useState } from "react";

const Login = () => {
  const [currentState, setCurrentState] = useState("Sign UP");

  const onSubmitHandler = (e) => {
    e.preventDefault();
    console.log(e.target.value);
  };

  return (
    <form
      onSubmit={onSubmitHandler}
      className="flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800"
    >
      <div className="inline-flex items-center gap-2 mb-2 mt-10">
        <p className="text-3xl">{currentState}</p>
        <hr className="border-none h-[1.5px] w-8 bg-gray-800" />
      </div>

      {currentState == "Login" ? (
        ""
      ) : (
        <input
          type="text"
          className="w-full px-3 border border-black/6 py-2 outline-0"
          placeholder="Name"
          required
        />
      )}
      <input
        type="email"
        className="w-full px-3 border border-black/6 py-2 outline-0"
        placeholder="Email"
        required
      />
      <input
        type="password"
        className="w-full px-3 border border-black/6 py-2 outline-0"
        placeholder="Password"
        required
      />

      <div className="w-full flex justify-between text-sm mt-[-8px]">
        <p>Forgot your password</p>
        {currentState === "Login" ? (
          <p
            onClick={() => setCurrentState("Sign Up")}
            className="cursor-pointer"
          >
            Create an account
          </p>
        ) : (
          <p
            onClick={() => setCurrentState("Login")}
            className="cursor-pointer"
          >
            Login here
          </p>
        )}
      </div>

      <button className="bg-black text-white  font-light px-8 py-2 rounded-sm mt-4">
        {currentState === "Login" ? "Sign In" : "Sign Up"}
      </button>
    </form>
  );
};

export default Login;
