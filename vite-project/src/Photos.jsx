import React, { useEffect, useState } from 'react'
import DriftWall from './DriftWall';
import axios from "axios"

function Photos() {

  let [items, setItems] = useState([]);

  useEffect(() => {
    axios.get("https://jsonplaceholder.typicode.com/photos?_limit=20")
      .then((data) => {
        console.log(data);
        let pics = data.data;
        setItems(pics);
      })
      .catch((err) => {
        console.log(err);

      })
  }, [])

  return (
    <>
      <h1>Photos</h1>

      <div style={{ height: 600 }}>
        {
          (items.length > 0) ?


            <DriftWall
              items={items}
              columns={6}
              tileWidth={200}
              tileHeight={132}
              gap={18}
              tilt={16}
              turn={-14}
              perspective={1200}
              depth={120}
              speed={42}
              direction="up"
              variance={0.45}
              parallax={0.6}
              lift={64}
              fade={0.6}
              dim={0.55}
              overlayColor="#060010"
              radius={14}
              roll={0}
              pauseOnHover={false}
              grayscale={false}
            />
            : <h2>Loading pics</h2>}
      </div>

    </>
  )
}

export default Photos