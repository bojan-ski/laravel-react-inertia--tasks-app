import React from 'react';

function PageHeader({ label, headerCss }) {
    return (
        <h2 className={headerCss}>
            {label}
        </h2>
    )
}

export default PageHeader