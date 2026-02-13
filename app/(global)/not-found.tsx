"use client";

import React from "react";

export default function NotFound() {
  return (
    <div className="min-h-[85vh] flex items-center justify-center">
      <div className="text-center px-6">
        <h1 className="text-6xl font-semibold text-theme mb-4">404</h1>

        <h2 className="text-4xl font-medium text-theme/80 mb-2">
          Page not found
        </h2>

        <p className="text-lg text-theme/60">
          The page you’re looking for doesn’t exist or has been moved.
        </p>
      </div>
    </div>
  );
}
