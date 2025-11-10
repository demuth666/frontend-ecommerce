import {Link, useNavigate} from 'react-router-dom';
import {useForm} from 'react-hook-form';
import * as yup from 'yup';
import {yupResolver} from "@hookform/resolvers/yup";
import Swal from "sweetalert2";
import FormInput from "../../components/FormInput/FormInput.tsx";
import {getAuthClient} from "../../api/grpc/client.tsx";
import {useAuthStore} from "../../store/auth.ts";
import useGrpcApi from "../../hooks/useGrpcApi.tsx";

const loginSchema = yup.object().shape({
    email: yup.string().email('Email tidak valid').required('Email harus diisi!'),
    password: yup.string().required('Password harus diisi!').min(6, "Password minimal 6 karakter"),
})

interface LoginFormValues{
    email: string;
    password: string;
}


const Login = () => {
    const loginApi = useGrpcApi()
    const navigate = useNavigate()
    const loginUser = useAuthStore(state => state.login)
    const form = useForm<LoginFormValues>({
        resolver: yupResolver(loginSchema),
    });

    const submitHandler = async (values:LoginFormValues)=>{
        const res = await loginApi.callApi(getAuthClient().login({
            email: values.email,
            password: values.password,
        }), {
            useDefaultAuthError: false,
            defaultAuthError() {
                Swal.fire({
                    icon: "error",
                    title: "Login Gagal",
                    text: "Email atau password salah",
                    confirmButtonText: "Ok",
                })
            }
        })

        localStorage.setItem('access_token', res.response.accessToken)
        loginUser(res.response.accessToken)

        if(useAuthStore.getState().role === "admin"){
            navigate('/admin/dashboard')
        }else{
            navigate('/')
        }

        Swal.fire({
            icon: "success",
            title: "Login berhasil",
            confirmButtonText: "Ok",
        })
    }
    return (
        <div className="login-section">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <div className="login-wrap p-4">
                            <h2 className="section-title text-center mb-5">Masuk</h2>
                            <form onSubmit={form.handleSubmit(submitHandler)} className="login-form">
                                <FormInput<LoginFormValues>
                                    errors={form.formState.errors}
                                    name="email"
                                    register={form.register}
                                    type="email"
                                    placeholder="Alamat email"
                                />
                                <div className="form-group mb-4">
                                    <FormInput<LoginFormValues>
                                        errors={form.formState.errors}
                                        name="password"
                                        register={form.register}
                                        type="password"
                                        placeholder="Password"
                                    />
                                </div>
                                <div className="form-group">
                                    <button type="submit" className="btn btn-primary btn-block">Masuk</button>
                                </div>
                                <div className="text-center mt-4">
                                    <p>Belum punya akun? <Link to="/register" className="text-primary">Daftar di sini</Link>
                                    </p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;