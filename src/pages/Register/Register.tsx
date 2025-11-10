import {Link, useNavigate} from 'react-router-dom';
import {useForm} from "react-hook-form";
import FormInput from "../../components/FormInput/FormInput.tsx";
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup";
import {getAuthClient} from "../../api/grpc/client.tsx";
import Swal from "sweetalert2";
import useGrpcApi from "../../hooks/useGrpcApi.tsx";

const registerSchema = yup.object().shape({
    fullName: yup.string().required('Nama lengkap harus diisi!'),
    email: yup.string().email('Email tidak valid').required('Email harus diisi!'),
    password: yup.string().required('Password harus diisi!').min(6, "Password minimal 6 karakter"),
    password_confirmation: yup.string()
        .oneOf([yup.ref('password')], 'Konfirmasi password tidak sesuai')
        .required('Konfirmasi password harus diisi!'),
})

interface RegisterFormValues{
    fullName: string;
    email: string;
    password: string;
    password_confirmation: string;
}

const Register = () => {
    const registerApi = useGrpcApi()
    const navigate = useNavigate()
    const form = useForm<RegisterFormValues>({
        resolver: yupResolver(registerSchema),
    });
    const submitHandler = async (values: RegisterFormValues) => {
        await registerApi.callApi(getAuthClient().register({
            fullName: values.fullName,
            email: values.email,
            password: values.password,
            passwordConfirmation: values.password_confirmation,
        }), {
            useDefaultError: false,
            defaultError(res) {
                if (res.response.base?.message === 'User already exists') {
                    Swal.fire({
                        icon: "error",
                        title: "Registrasi Gagal",
                        text: "Email sudah terdaftar",
                        confirmButtonText: "Ok",
                    })
                }
            }
        })
        Swal.fire({
            icon: "success",
            title: "Registrasi berhasil",
            confirmButtonText: "Ok",
        })
        navigate('/login')
    }
    return (
        <div className="login-section">
            <div className="container">
                <div className="row justify-content-center">
                    <div className="col-md-6 col-lg-5">
                        <div className="login-wrap p-4">
                            <h2 className="section-title text-center mb-5">Daftar</h2>
                            <form onSubmit={form.handleSubmit(submitHandler)} className="login-form">
                                <FormInput<RegisterFormValues>
                                errors={form.formState.errors}
                                name="fullName"
                                register={form.register}
                                type="text"
                                placeholder="Nama Lengkap"
                                disabled={registerApi.isLoading}
                                />
                                <FormInput<RegisterFormValues>
                                    errors={form.formState.errors}
                                    name="email"
                                    register={form.register}
                                    type="email"
                                    placeholder="Email"
                                    disabled={registerApi.isLoading}
                                />
                                <FormInput<RegisterFormValues>
                                    errors={form.formState.errors}
                                    name="password"
                                    register={form.register}
                                    type="password"
                                    placeholder="Password"
                                    disabled={registerApi.isLoading}
                                />
                                <FormInput<RegisterFormValues>
                                    errors={form.formState.errors}
                                    name="password_confirmation"
                                    register={form.register}
                                    type="password"
                                    placeholder="Konfirmasi Password"
                                    disabled={registerApi.isLoading}
                                />
                                <div className="form-group">
                                    <button type="submit" className="btn btn-primary btn-block" disabled={registerApi.isLoading}>Buat Akun</button>
                                </div>
                                <div className="text-center mt-4">
                                    <p>Sudah punya akun? <Link to="/login" className="text-primary">Masuk di sini</Link></p>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Register;
