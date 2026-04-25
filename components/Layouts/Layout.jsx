import React from 'react';

export default function Layout({
    children,
                               }) {
    return (
        <div>
            <div>
                Header
            </div>
            {children}
        </div>
    )
}