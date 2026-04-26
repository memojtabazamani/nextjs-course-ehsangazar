import React from 'react';
import {css} from '@emotion/css'

const Button = ({children, type, className, ...rest}) => (
    <button className={css`
        padding: 20;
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