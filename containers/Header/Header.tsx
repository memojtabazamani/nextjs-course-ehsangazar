import React from 'react';
import Button from "@/components/Button/Buttons";
import {css} from "@emotion/css";
import withLocation from "@/hoc/withLocation";

const Header = ({children, location}) => {
    console.log(location); // Will log: 'This is the location'
    const handleOnClick = () => {
        console.log('Click Here');
    }
    return (
        <div
            className={css`
                display: flex;
                width: 100%;
                justify-content: space-between;
                align-items: center;`}
        >
            <h1>
                {children}
            </h1>
            <div>
                <Button>
                    Login
                </Button>
                <Button onClick={handleOnClick}>
                    Signup
                </Button>
            </div>
        </div>
    )
}
export default withLocation(Header);