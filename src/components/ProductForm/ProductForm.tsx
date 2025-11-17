import {useForm} from 'react-hook-form';
import FormInput from "../FormInput/FormInput.tsx";
import * as yup from "yup";
import {yupResolver} from "@hookform/resolvers/yup";
import CurrencyInput from "../CurrencyInput/CurrencyInput.tsx";
import {type ProductFormValues} from "../../types/product.ts";

const createProductSchema = yup.object().shape({
    name: yup.string().required("Nama produk wajib diisi!"),
    price: yup.number().required("Harga produk wajib diisi!").typeError("Harga tidak valid").moreThan(0, "Harga produk harus lebih dari 0"),
    description: yup.string(),
    image: yup.mixed<FileList>().required("Gambar produk wajib diisi!").test("FileLength", "Gambar produk wajib diisi!",(fileList) => {
        return fileList.length > 0
    }).test("fileType", "Format gambar tidak valid", (fileList) => {
        return fileList &&  fileList.length > 0 ? ["image/jpeg", "image/png"].includes(fileList[0].type) : true
    })
})

interface ProductFormProps {
    onSubmit: (values: ProductFormValues) => void;
    disabled?: boolean;
}

function ProductForm(props: ProductFormProps) {
    const form = useForm<ProductFormValues>({
        resolver: yupResolver(createProductSchema),
    })

    const submitHandler = (values: ProductFormValues) => {
        props.onSubmit(values)
    }
    return (
        <div className="p-4 p-lg-5 border bg-white">
            <form onSubmit={form.handleSubmit(submitHandler)}>
                <FormInput<ProductFormValues>
                    errors={form.formState.errors}
                    name="name"
                    register={form.register}
                    type="text"
                    label="Nama Produk"
                    placeholder="Nama Produk"
                    labelRequired
                    disabled={props.disabled}
                />

                <CurrencyInput<ProductFormValues>
                    errors={form.formState.errors}
                    name="price"
                    control={form.control}
                    label="Harga Produk"
                    placeholder="Harga Produk"
                    labelRequired
                    disabled={props.disabled}
                />

                <FormInput<ProductFormValues>
                    errors={form.formState.errors}
                    name="image"
                    register={form.register}
                    type="image"
                    label="Gambar Produk"
                    placeholder="Gambar Produk"
                    labelRequired
                    disabled={props.disabled}
                />

                <FormInput<ProductFormValues>
                    errors={form.formState.errors}
                    name="description"
                    register={form.register}
                    type="textarea"
                    label="Deskripsi"
                    placeholder="Deskripsi"
                    disabled={props.disabled}
                />

                <div className="form-group">
                    <button className="btn btn-primary" type="submit" disabled={props.disabled}>Simpan Produk</button>
                </div>
            </form>
        </div>
    )
}

export default ProductForm;
