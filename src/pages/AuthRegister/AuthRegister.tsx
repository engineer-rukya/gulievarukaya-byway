import style from "./AuthRegister.module.scss"
import { registerImg } from "@/assets"
import { Header, Footer, InputField } from "@/widgets"
import { useState } from "react"
import { useAppDispatch, useAppSelector, ButtonDefualt, registerThunk } from "@/shared"
import { Navigate } from "react-router-dom"

export function AuthRgister() {
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.auth.user);

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [name, setName] = useState("");

    if (user) {
        return <Navigate to="/" replace />;
    }

    const handleRegister = async () => {
        try {
            await dispatch(registerThunk({ email, password, name })).unwrap();
        } catch (e) {
            console.error(e);
        }
    };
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
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                    />

                    <InputField
                        label="Email"
                        type="email"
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
                        onClick={handleRegister}
                        className={style.button}
                        label="Create account"
                    />
                </div>
            </section>
            <Footer />
        </>
    )
}
export default AuthRgister