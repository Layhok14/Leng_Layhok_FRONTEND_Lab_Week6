import { useState } from 'react'
import duck_img from './assets/duck_pic.jpg'
import pig_img from './assets/pig.jpg'
import dog_img from './assets/dog_pic.jpg'
import './App.css'

function App() {
  const [src, setSrc] = useState("");
  const SmartImage = ({ src }) => {
    return (
      <div className="w-full h-40 bg-gray-200">
        {!src ? (
          <div className="bg-yellow-500 w-full h-full flex items-center justify-center">
            No image
          </div>
        ) : (
          <img src={src} alt="selected" className="h-full object-contain" />
        )}
      </div>
    );
  };

  return (
    <div>
      <div>Your source of image is now {src ? "selected" : "empty"}.</div>
      <label>Choose an image to view</label>
      <select onChange={(e) => setSrc(e.target.value)}>
        <option value={null}>empty</option>
        <option value={duck_img}>duck</option>
        <option value={pig_img}>pig</option>
        <option value={dog_img}>dog</option>
      </select>
      <p>The image is:</p>
      <SmartImage src={src}/>
    </div>
  );
}

export default App;