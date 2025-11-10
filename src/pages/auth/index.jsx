import React, { useRef, useState } from 'react';
import ReCAPTCHA from "react-google-recaptcha";
import { useLogin } from '../../services/auth';
import { isLoggedIn } from '../../services/auth/validation';

export default function Login() {
    const [username, setUsername] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false); // State untuk kontrol visibilitas password
    const [captcha, setCaptcha] = useState("");

    const recaptchaRef = useRef(null);

    const { login, loading } = useLogin();

    const handleRecaptcha = (value) => {
        setCaptcha(value);
    };

    const togglePasswordVisibility = () => {
        setShowPassword((prev) => !prev);
    };

    const submitLogin = async (e) => {
        e.preventDefault();
        let payload = {
            username,
            password,
            "g-recaptcha-response": captcha
        };
        await login(payload, recaptchaRef);
    };

    if (!isLoggedIn()) {
        return (
            <div className="container" style={{ display: 'grid', placeItems: 'center', height: '100vh' }}>
                <div className="row">
                    <div className="col-lg-7 d-none d-lg-block">
                        <div>
                            <h1>
                                <b>Selamat Datang,<br />
                                    Pintas Institut Asia.</b>
                            </h1>
                            <p>
                                Aplikasi sistem informasi penelitian dan pengabdian kepada masyarakat
                                yang dikelola oleh Institut Asia Malang.
                            </p>
                            <img className="img-login" src="/imgs/login.png" alt="hanya pemanis" />
                        </div>
                    </div>
                    <div className="col-lg-5">
                        <div className='mt-2'>
                            <h2><b>Form Masuk</b></h2>
                            <form className="mt-4" onSubmit={submitLogin}>
                                <div className="form-group">
                                    <label>Username</label>
                                    <input
                                        type="text"
                                        className="form-control"
                                        placeholder="Ketikan NIDN/NUPTK/NIDK anda"
                                        required
                                        onChange={(e) => setUsername(e.target.value)}
                                    />
                                </div>
                                <div className="form-group position-relative">
                                    <label className="d-block">Kata Sandi</label>
                                    <div className="input-group">
                                        <input
                                            type={showPassword ? "text" : "password"}
                                            className="form-control"
                                            placeholder="Ketikkan kata sandi anda"
                                            required
                                            onChange={(e) => setPassword(e.target.value)}
                                        />
                                        <div className="input-group-append">
                                            <span
                                                className="input-group-text"
                                                onClick={togglePasswordVisibility}
                                                style={{
                                                    cursor: 'pointer'
                                                }}
                                            >
                                                {showPassword ? <i className="typcn typcn-eye" /> : <i className="typcn typcn-eye-outline" />} {/* Ganti dengan icon sesuai kebutuhan */}
                                            </span>
                                        </div>
                                    </div>
                                </div>
                                <ReCAPTCHA
                                    sitekey="6Ld17zApAAAAACjQRGoaCgBG0QxDZs6qjtPOhH45"
                                    onChange={handleRecaptcha}
                                    ref={recaptchaRef}
                                />
                                <button
                                    className="btn btn-az-primary btn-block mt-4"
                                    type='submit'
                                    disabled={loading}
                                >
                                    {loading ? "Loading..." : "Masuk"}
                                </button>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        );
    }
}
