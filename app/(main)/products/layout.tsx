import React from 'react'

const layout = ({
  children,
  modal
}: Readonly<{
  children: React.ReactNode;
  modal : React.ReactNode
}>) => {
  return (
    <>
        {children}
        {modal}
    </>
  )
}

export default layout