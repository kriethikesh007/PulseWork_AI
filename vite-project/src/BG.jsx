import React from 'react'
import LetterGlitch from './LetterGlitch';
function BG() {
    return (
        <div style={{ position: 'fixed', inset: 0, width: '100%', height: '100%', zIndex: -1, pointerEvents: 'none' }}>
            <LetterGlitch
                glitchColors={["#38bdf8", "#93c5fd", "#0055ff"]}
                glitchAmount={0.5}
                speed={1}
                flow={0.5}
                clickEffect="tear"
                baseColor="#60a5fa"
                fontSize={14}
                spacing={0.6}
                density={0.9}
                baseOpacity={0.16}
                smooth
                edgeFade={0}
                centerFade={0}
                interactive
                cursorRadius={140}
                intro
                lightMode={false}
            />
        </div>
    )
}

export default BG