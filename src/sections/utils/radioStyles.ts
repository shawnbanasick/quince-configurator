import clsx from "clsx";

// One set of classes per state, so no two utilities compete.
export const radioClassName = (checked: boolean, disabled = false) =>
  clsx(
    "block rounded-md px-4 py-2 select-none ring-blue-500 peer-focus-visible:ring-2 peer-focus-visible:ring-offset-2",
    disabled ? "cursor-not-allowed" : "cursor-pointer",
    checked && !disabled && "bg-blue-500 text-white",
    checked && disabled && "bg-blue-300 text-white",
    !checked && !disabled && "text-zinc-600 outline outline-1 outline-zinc-600 hover:bg-blue-100",
    !checked && disabled && "text-gray-300 outline outline-1 outline-gray-300",
  );
