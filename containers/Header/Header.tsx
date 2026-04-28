import React from 'react';
import Button from "@/components/Button/Buttons";
import {css} from "@emotion/css";
import withLocation from "@/hoc/withLocation";
import useLocalStorage from "@/hooks/useLocalStorage";

const Header = ({children, location}) => {
    const localStorage = useLocalStorage();
    const [test,setTest] = useLocalStorage('test');
    const handleOnClick = () => {
        console.log('Click Here');
        setTest('Click !!!')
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