import style from "./AuthRegister.module.scss"
import { ButtonDefualt } from "@/shared"
import { registerImg } from "@/assets"
import { Header, Footer, InputField } from "@/widgets"

export function AuthRgister() {
    return (
        <>
            <Header />
            <section className={style.rgisterSection}>
                <img className={style.registerImg} src={registerImg} alt="registerImg" />
                <div className={style.content}>
                    <h1 className={style.title}>Create Your Account</h1>
                    <InputField
                        label="Name"
                        type="text"
                        placeholder="John Doe"
                    />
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
                    <ButtonDefualt herf="/auth/login" className={style.button}
                        label="Create account"
                    />
                </div>
            </section >
            <Footer />
        </>
    )
}

export default AuthRgister