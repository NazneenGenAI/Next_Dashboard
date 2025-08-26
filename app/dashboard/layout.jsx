import Sidebar from "../ui/dashboard/sidebar/sidebar";
import Navbar  from "../ui/dashboard/navbar/navbar";
import Styles from "../ui/dashboard/dashboard.module.css"
import Footer from "../ui/dashboard/footer/footer";

export default function Layout({children}){
    return(
        <div>
            <div className={Styles.container}>
            <div className={Styles.menu}><Sidebar/></div>
            <div className={Styles.content}><Navbar/> { children }
            
            <Footer/>
            </div>

        </div>

        </div>
    )
}