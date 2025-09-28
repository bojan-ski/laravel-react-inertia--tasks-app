import React from 'react';

function FormTextarea({ name, label, value, placeholder, rows, cols, minLength, maxLength, required, onMutate, disabled, divCss, labelCss, textareaCss, error }) {
    return (
        <div className={divCss}>
            {label && (
                <label htmlFor={name} className={`block capitalize font-semibold mb-1 ${labelCss}`}>
                    {label}:
                </label>
            )}
            <textarea
                id={name}
                name={name}
                value={value ?? ''}
                placeholder={placeholder}
                rows={rows}
                cols={cols}
                minLength={minLength}
                maxLength={maxLength}
                onChange={onMutate}
                disabled={disabled}
                required={required}
                className={`resize-none border text-sm bg-white text-gray-800 rounded-md px-3 py-2 focus:outline-none focus:shadow-md ${textareaCss}`}
            />

            {error && (
                <p className="text-red-500 text-sm mt-1">
                    {error}
                </p>
            )}
        </div>
    )
}

export default FormTextarea