import React from "react";

function FormSubmitButton({ btnCss, btnLabel }) {
  return (
    <button
      type="submit"
      className={btnCss}
    >
      {btnLabel}
    </button>
  );
}

export default FormSubmitButton;
