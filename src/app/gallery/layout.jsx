"use client";
import React from "react";

const layout = ({ children, modal }) => {
  return (
    <div>
      {children} {modal}
    </div>
  );
};

export default layout;
