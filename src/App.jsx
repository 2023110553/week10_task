import './App.css'
import styled from 'styled-components';

import { Outlet } from 'react-router-dom';

const AppWrapper = styled.div`
  height: fit-content;
  margin-left: auto;
  margin-right: auto;
  
  width: 1728px;
  @media (max-width: 1919px) { width: 1376px; }
  @media (max-width: 1440px) { width: 1024px; }
  @media (max-width: 1056px) {  width: 100%;; }
`;

function App() {
  return (
    <AppWrapper>
      <Outlet />
    </AppWrapper>
  )
}

export default App