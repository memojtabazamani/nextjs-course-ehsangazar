import React from 'react'

const withLocation = (MyComponent) => (props) => {
    return <MyComponent location='This is the location' {...props} />
}

export default withLocation;