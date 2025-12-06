import { useEffect, useState } from 'react';
import './App.css'
import LoginDialog from './components/LoginDialog'
import { type Scheme } from './lib/schemes/Scheme.types'
import { fromOpenApiUrl } from './lib/schemes';

function App() {
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  // TODO this "App" is for test and demo so we should just manually create
  // a scheme list will all the possible options
  useEffect(()=> {
    async function fetchSpec() {
      console.log("Getting Spec.");
      const tmp: Array<Scheme> = await fromOpenApiUrl(new URL("/openapi.json", new URL(window.location.toString())));
      setSchemes(tmp);
    }

    fetchSpec();
  }, []);

  return (
      <div>
        <LoginDialog schemes={schemes} />
      </div>
  )
}

export default App
