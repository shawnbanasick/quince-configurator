import type { ReactNode } from "react";

type LanguageConfigSectionProps = {
  title: string;
  description: string;
  icon: ReactNode;
  children: ReactNode;
};

// Keep this component at module scope so parent renders do not remount inputs.
const LanguageConfigSection = ({
  title,
  description,
  icon,
  children,
}: LanguageConfigSectionProps) => (
  <div
    className="bg-white rounded-2xl shadow-xl border border-gray-100 overflow-hidden w-[83vw] max-w-[1500px] mb-8"
  >
    <div
      className="bg-gradient-to-r from-blue-600 to-blue-700 text-white p-6"
    >
      <div className="flex items-center space-x-4">
        <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
          <div className="w-6 h-6 text-white" aria-hidden="true">{icon}</div>
        </div>
        <div>
          <h2 className="text-2xl font-semibold mb-1">{title}</h2>
          <p className="text-white text-opacity-90 text-sm">
            {description}
          </p>
        </div>
      </div>
    </div>
    <div className="p-8">{children}</div>
  </div>
);

export { LanguageConfigSection };
