import Layout from "@/components/Layouts/Layout";
import "./About.less"
import styles from './About.module.css'
export default function Page() {
    return (
        <Layout>
            <div className={styles.myClass}>
                This is from Module!
            </div>
            <div className={"about container"}>
                This is About page
            </div>
            <p>
                Paragraph!
            </p>
        </Layout>

    )
}