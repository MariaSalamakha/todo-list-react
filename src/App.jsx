
import './App.css'
import { Heart } from './Heart'
import image from './light-bulb-image.jpg'

function App() {


  return (
    <div className='app'>
      <div className='container'>
         <img src={image} alt="lightBulb" width="250px"/>
      </div>
      <div className='container'>
        <h1>MY TO LIST</h1>
      </div>
      <Heart />

    </div>
  )
}

export default App
