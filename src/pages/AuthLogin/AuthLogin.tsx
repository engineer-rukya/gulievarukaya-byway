import style from "./AuthLogin.module.scss"
import { loginImg } from "@/assets"
import { InputField } from "@/widgets"
import { useState } from "react"
import { useAppDispatch, useAppSelector, ButtonDefualt, loginThunk } from "@/shared"
import { useNavigate } from "react-router-dom";
import { authAPI } from "@/shared";

export function AuthLogin() {
    const navigate = useNavigate();
    const dispatch = useAppDispatch();
    const user = useAppSelector((state) => state.auth.user);
    console.log("USER:", user);
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const handleLogin = async () => {
        const result = await dispatch(loginThunk({ email, password }));

        if (loginThunk.fulfilled.match(result)) {
            const waitForAuth = () =>
                new Promise<void>((resolve) => {
                    const unsub = authAPI.subscribeAuth((user) => {
                        if (user) {
                            unsub();
                            resolve();
                        }
                    });
                });

            await waitForAuth();

            navigate("/");
        }
    };
    return (
        <>
            <section className={style.loginSection}>
                <div className={style.content}>
                    <h1 className={style.title}>Log in to your account</h1>

                    <InputField
                        id="email"
                        label="Email"
                        type="email"
                        placeholder="johndoe@example.com"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                    />

                    <InputField
                        id="password"
                        label="Password"
                        type="password"
                        placeholder="password"
                        value={password}
                        onChange={(e) => setPassword(e.target.value)}
                    />

                    <ButtonDefualt
                        onClick={handleLogin}
                        className={style.button}
                        label="Sign in"
                    />
                </div>

                <img className={style.loginImg} src={loginImg} alt="loginImg" />
            </section>
        </>
    )
}

export default AuthLogin