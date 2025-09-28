import React from "react";

const FormInput = ({ label, name, type = 'text', placeholder, value, defaultValue, required, onMutate, disabled, maxLength, minLength, max, min, divCss = '', labelCss = '', inputCss = '', error }) => {
    return (
        <div className={divCss}>
            {label && (
                <label htmlFor={name} className={`block capitalize font-semibold mb-1 ${labelCss}`}>
                    {label}:
                </label>
            )}

            <input
                id={name}
                name={name}
                type={type}
                placeholder={placeholder}
                value={value}
                defaultValue={defaultValue}
                maxLength={maxLength}
                minLength={minLength}
                max={max}
                min={min}
                onChange={onMutate}
                disabled={disabled}
                required={required}
                className={`w-full border text-sm bg-white text-gray-800 rounded-md px-3 py-2 focus:outline-none focus:shadow-md ${inputCss}`}
            />

            {error && (
                <p className="text-red-500 text-sm mt-1">
                    {error}
                </p>
            )}
        </div>
    )
}

export default FormInput