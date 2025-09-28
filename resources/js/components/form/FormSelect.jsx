import React from "react";

function FormSelect({
  name,
  label = null,
  value = "",
  options = [],
  disabledOptionLabel = null,
  required = false,
  divCss = "",
  labelCss = "",
  selectCss = "",
  error = null,
  onChange,
}) {
  const isObjectOptions = !Array.isArray(options) && typeof options === "object";
  
  return (
    <div className={divCss}>
      {label && (
        <label
          htmlFor={name}
          className={`block capitalize font-semibold mb-1 ${labelCss}`}
        >
          {label}
        </label>
      )}

      <select
        id={name}
        name={name}
        value={value}
        required={required}
        onChange={onChange}
        className={`w-full border text-sm bg-white text-gray-800 rounded-md px-3 py-2 focus:outline-none focus:shadow-md ${selectCss}`}
      >
        {disabledOptionLabel && (
          <option
            value=""
            disabled
          >
            {disabledOptionLabel}
          </option>
        )}

        {/* array or object options */}
        {isObjectOptions
          ? Object.entries(options).map(([optionValue, optionLabel]) => (
              <option
                key={optionValue}
                value={optionValue}
              >
                {optionLabel}
              </option>
            ))
          : options.map((optionLabel, idx) => (
              <option
                key={idx}
                value={optionLabel}
              >
                {optionLabel}
              </option>
            ))}
      </select>

      {error && <p className="text-red-500 text-sm mt-1">{error}</p>}
    </div>
  );
}

export default FormSelect;
