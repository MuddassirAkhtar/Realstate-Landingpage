import React from 'react'
import styles from "./intro.module.css"

const Intro = () => {
  return (
    <div className={styles.container}>
          <div className={styles.heading}>
                    <h1>MY INTRO</h1>
          </div>
          <div className={styles.headingCont}>
                   <p> With over 25 years in the corporate world, I’ve come to believe that real estate is more than just bricks and mortar—it’s about building lives, shaping communities, and creating legacies. While my title says CEO, I see myself more as someone who crafts spaces that people love to live in.</p>
          </div>
    </div>
  )
}

export default Intro