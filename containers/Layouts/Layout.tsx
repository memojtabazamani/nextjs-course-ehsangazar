import React from 'react';
import Header from "@/containers/Header/Header";

export default function Layout({
                                   children,
                               }) {
    return (
        <div>
            <Header>
                Header is Here!
            </Header>
            {children}
        </div>
    )
}