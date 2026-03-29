import style from "./AuthLogin.module.scss"
import { Button } from "@/shared"
import { loginImg } from "@/assets"
import {
    Header,
    Footer,
} from "@/widgets"

export function AuthLogin() {
    return (
        <>
            <Header />
            <section className={style.loginSection}>
                <div className={style.content}>
                    <h1 className={style.title}>Log in to your account</h1>
                    <div className={style.form}>
                        <label className={style.textLabel}>Email</label>
                        <input className={style.textInput} type="text" placeholder="johndoe@example.com" />
                    </div>
                    <div className={style.form}>
                        <label className={style.textLabel}>Password</label>
                        <input className={style.textInput} type="password" placeholder="password" />
                    </div>
                    <Button herf="/auth/register" className={style.button}
                        label="Sign in"
                    />
                </div>
                <img className={style.loginImg} src={loginImg} alt="loginImg" />
            </section >
            <Footer />
        </>
    )
}

