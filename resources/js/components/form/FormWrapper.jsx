import React from "react";

function FormWrapper({ children, onSubmit, formCss }) {
  return (
    <form
      onSubmit={onSubmit}
      className={formCss}
    >
      {children}
    </form>
  );
}

export default FormWrapper;
