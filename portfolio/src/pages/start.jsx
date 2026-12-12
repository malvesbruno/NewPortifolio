
import '../App.css'
import profile from '../assets/profile.jpg'
import { useState } from 'react';

function Inicio(){
    const [showInfo, setShowinfo] = useState(false);


    return (<div className="screenSize">
        <div className={`profilePic ${showInfo ? 'ativo' : ''}`}  onMouseEnter={() => setShowinfo(true)} 
                onMouseLeave={() => setShowinfo(false)}>
                <img src={profile} alt="Bruno Massuete picture"/>
            </div>
        <div className={`card cardSide cardInfo ${!showInfo ? "infoSmall" : ""}`} onMouseEnter={() => setShowinfo(true)} 
                onMouseLeave={() => setShowinfo(false)}>
                    Bruno
            </div> 
            
        <div className='card cardSide'>
            <h1>bruno</h1>
        </div>
    </div>
    )
}

export default Inicio;