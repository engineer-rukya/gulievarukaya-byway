import style from "./AuthLogin.module.scss"
import { ButtonDefualt } from "@/shared"
import { loginImg } from "@/assets"
import {
    Header,
    Footer,
    InputField
} from "@/widgets"

export function AuthLogin() {
    return (
        <>
            <Header />
            <section className={style.loginSection}>
                <div className={style.content}>
                    <h1 className={style.title}>Log in to your account</h1>
                    <InputField
                        label="Email"
                        type="text"
                        placeholder="johndoe@example.com"
                    />
                    <InputField
                        label="Password"
                        type="password"
                        placeholder="password"
                    />
                    <ButtonDefualt herf="/auth/register" className={style.button}
                        label="Sign in"
                    />
                </div>
                <img className={style.loginImg} src={loginImg} alt="loginImg" />
            </section >
            <Footer />
        </>
    )
}

export default AuthLogin
