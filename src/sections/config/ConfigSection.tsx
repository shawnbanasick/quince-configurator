import React from "react";

interface ConfigSectionProps {
  title: string;
  children: React.ReactNode;
}

const ConfigSection: React.FC<ConfigSectionProps> = ({ title, children }) => (
  <div className="flex flex-col pt-6 pb-2 p-2 outline-2 outline-zinc-600 hover:bg-gray-100 hover:outline hover:rounded-md">
    <h3 className="text-lg font-title font-semibold mt-0">{title}</h3>
    {children}
  </div>
);

export { ConfigSection };
