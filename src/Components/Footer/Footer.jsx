import React, { useContext, useEffect, useState } from 'react'
import { ThemeContext } from '../../Contexts/ThemeContext/ThemeContext';

export default function Footer() {

  const { currentTheme, setCurrentTheme } = useContext(ThemeContext);

  return <>
    {/* <div className='container-fluid py-5 ' bg={currentTheme} data-bs-theme={currentTheme}>
      <h3>Footer</h3>
    </div> */}
  </>

}
