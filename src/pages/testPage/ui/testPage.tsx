import { useAppDispatch } from "@/shared/hooks/hooks";
import { loginThunk, logoutThunk, registerThunk } from "@/shared/store/auth/authThunks";
import style from "./testPage.module.scss";

export function TestPage() {
    const dispatch = useAppDispatch();

    const register = () => {
        dispatch(registerThunk({
            email: "new@test.com",
            password: "123456"
        }));
    };

    const loginTestUser = () => {
        dispatch(loginThunk({
            email: "new@test.com",
            password: "123456"
        }));
    };

    const logout = () => {
        dispatch(logoutThunk());
    };

    const logUser = () => {
        console.log("CURRENT USER FROM STORE");
    };

    return (
        <div className={style.testPage}>
            <h1>Playground</h1>

            <button onClick={loginTestUser}>Login test</button>
            <button onClick={logout}>Logout</button>
            <button onClick={logUser}>Log user</button>
            <button onClick={register}>Register</button>
        </div>
    );
}