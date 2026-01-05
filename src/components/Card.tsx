import React from "react";

export type CardProps = {
  title: string;
  children: React.ReactNode;
  className?: string;
};

export const Card: React.FC<CardProps> = ({ title, children, className = "" }) => (
  <div className={`bg-white rounded-xl shadow-md p-6 flex flex-col gap-2 ${className}`}>
    <h3 className="text-lg font-bold mb-2 text-gray-800">{title}</h3>
    {children}
  </div>
);
