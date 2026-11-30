import React from 'react'
import DitherVeil from './DitherVeil'; 

function Home() {
  return (
    <>
      
      <h1>Welcome to the Page</h1>
      <div style={{ width: '100%', height: '600px', position: 'relative' }}>
        <DitherVeil
          src="https://images.unsplash.com/photo-1737071371043-761e02b1ef95?q=80&w=1400&auto=format&fit=crop"
          pattern="floyd"
          pixelSize={2}
          inkColor="#020024"
          paperColor="#e6f0ff"
          revealRadius={200}
          softness={0.6}
          linger={1}
          fit="contain"
          rimColor="#38bdf8"
          palette="duotone"
          levels={2}
          contrast={1.15}
          brightness={0}
          rim={0}
          reverse={false}
          wander={false}
          clickBurst
        />
      </div>
    </>
  )
}

export default Home