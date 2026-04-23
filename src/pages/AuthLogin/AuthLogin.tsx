import style from "./AuthLogin.module.scss"
import { ButtonDefualt } from "@/shared"
import { loginImg } from "@/assets"
import { Header, Footer, InputField } from "@/widgets"
import { useState } from "react"
import { useAppDispatch, useAppSelector } from "@/shared/hooks/hooks"
import { loginThunk } from "@/shared/store/auth/authThunks"
import { Navigate } from "react-router-dom"

export function AuthLogin() {
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.auth.user);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    if (user) {
        return <Navigate to="/" replace />;
    }
    const handleLogin = () => {
        dispatch(loginThunk({ email, password }));
    };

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
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <InputField
                        label="Password"
                        type="password"
                        placeholder="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <ButtonDefualt
                        herf="/auth/register"
                        onClick={handleLogin}
                        className={style.button}
                        label="Sign in"
                    />
                </div>

                <img className={style.loginImg} src={loginImg} alt="loginImg" />
            </section>

            <Footer />
        </>
    )
}

export default AuthLogin