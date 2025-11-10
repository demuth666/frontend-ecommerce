import {useForm} from "react-hook-form";
import {getAuthClient} from "../../api/grpc/client.tsx";
import Swal from "sweetalert2";
import FormInput from "../FormInput/FormInput.tsx";
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup";
import useGrpcApi from "../../hooks/useGrpcApi.tsx";

const changePasswordSchema = yup.object().shape({
    current_password: yup.string().required('Kata sandi saat ini harus diisi!'),
    new_password: yup.string().required('Kata sandi baru harus diisi!').min(6, "Kata sandi baru minimal 6 karakter"),
    confirm_password: yup.string()
        .oneOf([yup.ref('new_password')], 'Konfirmasi kata sandi tidak sesuai')
        .required('Konfirmasi kata sandi harus diisi!'),
})

interface ChangePasswordFormValues {
    current_password: string;
    new_password: string;
    confirm_password: string;
}

function ChangePasswordSection() {
    const submitApi = useGrpcApi()
    const form = useForm<ChangePasswordFormValues>({
        resolver: yupResolver(changePasswordSchema),
    });
    const submitHandler = async (values: ChangePasswordFormValues) => {
        await submitApi.callApi(getAuthClient().changePassword({
            oldPassword: values.current_password,
            newPassword: values.new_password,
            newPasswordConfirmation: values.confirm_password,
        }), {
            defaultError: (res) => {
                if (res.response.base?.message === 'Old password is not match') {
                     Swal.fire({
                        icon: "error",
                        title: "Ubah password gagal",
                        text: "Kata sandi saat ini tidak sesuai",
                        confirmButtonText: "Ok",
                    })
                }
            },
            useDefaultError: false
        })

        Swal.fire({
            icon: "success",
            title: "Ubah password berhasil",
            confirmButtonText: "Ok",
        })
        form.reset()
    }
    return (
        <div className="p-4 p-lg-5 border bg-white">
            <h2 className="h3 mb-3 text-black">Ubah Kata Sandi</h2>
            <form onSubmit={form.handleSubmit(submitHandler)}>
                <FormInput<ChangePasswordFormValues>
                    errors={form.formState.errors}
                    name="current_password"
                    register={form.register}
                    type="password"
                    label="Kata sandi saat ini "
                    disabled={submitApi.isLoading}
                />
                <FormInput<ChangePasswordFormValues>
                    errors={form.formState.errors}
                    name="new_password"
                    register={form.register}
                    type="password"
                    label="Kata sandi baru"
                    disabled={submitApi.isLoading}
                />
                <FormInput<ChangePasswordFormValues>
                    errors={form.formState.errors}
                    name="confirm_password"
                    register={form.register}
                    type="password"
                    label="Konfirmasi kata sandi baru"
                    disabled={submitApi.isLoading}
                />
                <button className="btn btn-primary" disabled={submitApi.isLoading}>Perbarui Kata Sandi</button>
            </form>

        </div>
    )
}

export default ChangePasswordSection;
