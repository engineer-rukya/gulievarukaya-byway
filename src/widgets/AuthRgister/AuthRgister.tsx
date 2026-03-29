import style from "./AuthRgister.module.scss"
import { Button } from "@/shared"
import { registerImg } from "@/assets"
import { Header, Footer } from "@/widgets"

export function AuthRgister() {
    return (
        <>
            <Header />
            <section className={style.rgisterSection}>
                <img className={style.registerImg} src={registerImg} alt="registerImg" />
                <div className={style.content}>
                    <h1 className={style.title}>Create Your Account</h1>
                    <div className={style.form}>
                        <label className={style.textLabel}>Name</label>
                        <input className={style.textInput} type="text" placeholder="John Doe" />
                    </div>
                    <div className={style.form}>
                        <label className={style.textLabel}>Email</label>
                        <input className={style.textInput} type="text" placeholder="johndoe@example.com" />
                    </div>
                    <div className={style.form}>
                        <label className={style.textLabel}>Password</label>
                        <input className={style.textInput} type="password" placeholder="password" />
                    </div>
                    <Button herf="/auth/login" className={style.button}
                        label="Create account"
                    />
                </div>
            </section >
            <Footer />
        </>
    )
}

export default AuthRgister