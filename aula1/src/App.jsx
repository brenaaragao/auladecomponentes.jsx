import { useState } from 'react'
import './App.css'

import FirstComponent from './Componentes/FirstComponet'
import SecondComponent from './Componentes/SecondComponent';
import TemplateExpression from './Componentes/TemplateExpression';
import Events from './Componentes/Events';
import MyComponent from './Componentes/MyComponent';

function App() {
  const [count, setCount] = useState(0)

  return (
    <div className='App'>
     <FirstComponent/> 
     <SecondComponent/>
     <TemplateExpression/>
    <MyComponent/>
    <Events/>
</div>
  );
};

export default App
