import React from 'react';
import {css} from '@emotion/css'
import withLocation from "@/hoc/withLocation";

const Button = ({children, type, className, onClick, location,...rest}) => {
    console.log("btn location", location);
    return (
        <button onClick={onClick} className={css`
            padding: 20px;
            background-color: ${type === "primary" ? 'blue' : 'green'};

            &:hover {
                color: red
            }

            cursor: pointer;
        `}>
            {children}
        </button>
    )
}
export default withLocation(Button);