import React from "react";

const NewsLetter = () => {
  const onSubmitHandler = (event) => {
    event.preventDefault();
    console.log(event.target.email.value);
  };

  return (
    <div className="flex flex-col items-center text-center">
      <h2 className="text-2xl font-medium text-gray-700">
        Subscribe now & get 20% off
      </h2>
      <p className="text-gray-400 mt-3">
        Lorem Ipsum is simply dummy text of the printing and typesetting
        industry.
      </p>
      <form
        onSubmit={onSubmitHandler}
        className="w-full sm:w-3/4 xl:w-1/2 flex mx-auto my-6 pl-4"
      >
        <input
          className="w-full sm:flex-1 outline-none p-3 border pl-6 border-slate-200 rounded-l-full"
          type="email"
          name="email"
          placeholder="Enter your email"
          required
        />
        <button
          className="bg-black text-white text-xs sm:text-base px-8 py-3 rounded-r-full"
          type="submit"
        >
          Subscribe
        </button>
      </form>
    </div>
  );
};

export default NewsLetter;
