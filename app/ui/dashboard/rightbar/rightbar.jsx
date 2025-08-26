import React from 'react'
import Image from "next/image"
import styles from "./rightbar.module.css"
import { MdPlayCircleFilled } from 'react-icons/md'

const Rightbar = () => {
  return (
    <div className={styles.container}>
      <div className={styles.item}>
        <div className={styles.bgContainer}>
          <Image src="/astronaut.png" alt="" fill className={styles.bg}/> 
        </div>

        <div className={styles.text}>
          <span className={styles.notification}>Available Now</span>
          <h3 className={styles.title}>How to use new version of admin dashboard?</h3>
          <span className={styles.subtitle}>Takes 4 minutes to learn</span>
          <p className={styles.desc}>Cupidatat et excepteur et esse aute officia proident 
            do qui laboris. Minim duis cupidatat enim labore tempor 
            deserunt dolor veniam nulla sint laborum ullamco
            excepteur aliqua. In labore et culpa minim. 
            </p>
          <button className={styles.button}>
            <MdPlayCircleFilled/>
            watch
          </button>
        </div>

      </div>

      <div className={styles.item}>
        

        <div className={styles.text}>
          <span className={styles.notification}>Coming Soon</span>
          <h3 className={styles.title}>
            New server actions are availabe, partial prerendering is coming up!
          </h3>
          <span className={styles.subtitle}>Takes 4 minutes to learn</span>
          <p className={styles.desc}>Cupidatat et excepteur et esse aute officia proident 
            do qui laboris. Minim duis cupidatat enim labore tempor 
            deserunt dolor veniam nulla sint laborum ullamco
            excepteur aliqua. In labore et culpa minim. 
            </p>
          <button className={styles.button}>
            <MdPlayCircleFilled/>
            learn 
          </button>
        </div>

      </div>
    </div>
  )
}

export default Rightbar