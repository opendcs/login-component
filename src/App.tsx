import { useEffect, useState } from 'react';
import './App.css'
import LoginDialog from './components/LoginDialog'
import { fromOpenApiUrl, type Scheme } from './lib/schemes/Scheme.types'

function App() {
  const [schemes, setSchemes] = useState<Scheme[]>([]);

  useEffect(()=> {
    async function fetchSpec() {
      const tmp: Array<Scheme> = await fromOpenApiUrl(new URL("/openapi.json", new URL(window.location.toString())));
      setSchemes(tmp);
    }

    fetchSpec();
  }, []);
  if (schemes === null || schemes === undefined || schemes.length == 0)
  {
    return <div>Loading ...</div>
  }

  return (
    <>
      <div>
        <LoginDialog schemes={schemes} />
      </div>
    </>
  )
}

export default App
