import { useState } from 'react'
import './App.css'
import Header from './components/header'
import Footer from './components/footer'
import Container from './components/container'


function App() {
  const [theme, setTheme] = useState('light')
  function changTheme(){
    if(theme === 'light'){
      setTheme("dark")
    }else{
      setTheme("light")
    }
  }

  return (
    <>
      <main className={`w-full min-h-screen ${theme}`}>
        <button onClick={changTheme}>
          swith to {theme === 'light' ? "light" : "dark"} mood
        </button>
        <Header />
        <Container />
        <Footer />
      </main>
    </>
  )
}

export default App
