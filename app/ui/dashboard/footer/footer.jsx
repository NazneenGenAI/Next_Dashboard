import React from 'react'
import styles from "./footer.module.css"

const Footer = () => {
  return (
    <div className={styles.container}>
        <div className={styles.logo}>Admin</div>
        <div className={styles.text}>©All rights preserved.</div>
    </div>
  )
}

export default Footer