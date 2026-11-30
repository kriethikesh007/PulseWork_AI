import React, { useEffect, useState } from 'react'
import axios from 'axios';
import ChromaGrid from './ChromaGrid'

function Card() {
    let [items, SetItems] = useState([]);
    useEffect(() => {
        axios.get("https://dummyjson.com/users?limit=15")
            .then((data) => {
                let val = data.data.users.map((user) => {
                    return {
                        image: user.image,
                        title: `${user.firstName} ${user.lastName}`,
                        subtitle: user.company.title    ,
                        accent: '#ff0d00'
                    };
                });
                console.log(val);
                SetItems(val);
            })
            .catch((err) => {
                console.log(err);
            })
    }, [])
    // const items = [
    //     {
    //         image: '/photos/field.jpg',
    //         title: 'Canola Field',
    //         subtitle: 'Midday',
    //         accent: '#ffd23f'
    //     },
    //     {
    //         image: '/photos/pier.jpg',
    //         title: 'The Pier',
    //         subtitle: 'Clear sky',
    //         accent: '#3fb8ff',
    //         url: 'https://example.com'
    //     }
    // ];
    return (
        <>
            <ChromaGrid items={items} columns={3} radius={260}
                reveal="spotlight"
    
                minCardWidth={180}
                gap={12}

                aspectRatio="3 / 2"
                cardRadius={22}
                showInfo
                frame={false}
                softness={0.6}
                damping={0.45}
                fadeOut={0.6}
                grayscale={1}
                dim={0.12}
                glow={0.5}
                borderGlow={1}
            />
        </>
    )
}

export default Card