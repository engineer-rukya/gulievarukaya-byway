import { useAppDispatch } from "@/shared/hooks/hooks";
import { loginThunk, logoutThunk, registerThunk } from "@/shared/store/auth/authThunks";
import style from "./testPage.module.scss";
import { NavMenu } from "@/widgets/NavMenu/NavMenu";
import { Input } from "@/widgets/Input/Input";
import { FileInput } from "@/widgets/FileInput/FileInput"
import { Select } from "@/widgets/Select/Select";
import { SearchInput } from "@/widgets/SearchInput/SearchInput"
import { useState } from "react";

export function TestPage() {
    const [value, setValue] = useState("");
    const [country, setCountry] = useState<string>("");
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
        <>

            <NavMenu defaultActive={1}>
                <NavMenu.List>
                    <NavMenu.Item index={0}>Item 1</NavMenu.Item>
                    <NavMenu.Item index={1}>Item 2</NavMenu.Item>
                    <NavMenu.Item index={2}>Item 3</NavMenu.Item>
                </NavMenu.List>
            </NavMenu>
            <div className={style.testPage}>
                <SearchInput
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                />
                <Select
                    placeholder="Выбери страну"
                    value={country}
                    onChange={setCountry}
                    options={[
                        { label: "Россия", value: "ru" },
                        { label: "Нидерланды", value: "nl" },
                    ]}
                />

                <FileInput onFileSelect={(file) => console.log(file)} />
                <Input placeholder="placeholder" />
                <h1>Playground</h1>
                <button onClick={loginTestUser}>Login test</button>
                <button onClick={logout}>Logout</button>
                <button onClick={logUser}>Log user</button>
                <button onClick={register}>Register</button>
            </div>
        </>
    );
}
