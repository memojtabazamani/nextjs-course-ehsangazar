import React from 'react';
import {css} from '@emotion/css'

const Button = ({children, type, className, onClick, ...rest}) => (
    <button onClick={onClick} className={css`
        padding: 20px;
        background-color: ${type === "primary" ? 'blue' : 'green'} ;
    &:hover {
        color:red
    }
        cursor: pointer;
    `}>
        {children}
    </button>
)
export default Button;