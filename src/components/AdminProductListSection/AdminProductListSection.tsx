import React, {useEffect, useState} from 'react'
import useSortableHeader from '../../hooks/useSortableHeader';
import SortableHeader from '../SortableHeader/SortableHeader';
import Pagination from '../Pagination/Pagination';
import { Link } from 'react-router-dom';
import useGrpcApi from "../../hooks/useGrpcApi.tsx";
import {getProductClient} from "../../api/grpc/client.ts";
import {formatToIDR} from "../../utils/number.ts";

interface Product {
    id: string;
    name: string;
    description: string;
    price: number;
    imageUrl: string;
}

function AdminProductListSection() {
    const listApi = useGrpcApi()
    const { handleSort, sortConfig } = useSortableHeader();
    const [items, setItems] = useState<Product[]>([]);
    const [currentPage, setCurrentPage] = useState(1);
    const [totalPages, setTotalPages] = useState(0);

    const handlePageChange = (page: number) => {
        setCurrentPage(page);
    };

    useEffect(() => {
        const fetchData = async () => {
            const res = await listApi.callApi(getProductClient().listProductsAdmin({
                pagination: {
                    currentPage: currentPage,
                    itemPerPage: 2,
                    sort: sortConfig.direction ?{
                        direction: sortConfig.direction,
                        field: sortConfig.key,
                    } : undefined
                }
            }))

            setItems(res.response.data.map(d => ({
                description: d.description,
                id: d.id,
                name: d.name,
                imageUrl: d.imageUrl,
                price: d.price,
            })))

            setTotalPages(res.response.pagination?.totalPageCount ?? 0)
        }

        fetchData();
    }, [currentPage, sortConfig.direction, sortConfig.key]);

    return (
        <div>
            <div className="d-flex justify-content-between align-items-center mb-4">
                <h2 className="section-title">Produk</h2>
                <Link to="/admin/products/create">
                    <button className="btn btn-primary">Tambah Produk</button>
                </Link>
            </div>
            <div className="table-responsive">
                <table className="table site-blocks-table">
                    <thead>
                        <tr>
                            <th>Gambar</th>
                            <SortableHeader
                                label="Nama Produk"
                                sortKey="name"
                                currentSort={sortConfig}
                                onSort={handleSort}
                            />
                            <SortableHeader
                                label="Harga"
                                sortKey="price"
                                currentSort={sortConfig}
                                onSort={handleSort}
                            />
                            <SortableHeader
                                label="Deskripsi"
                                sortKey="description"
                                currentSort={sortConfig}
                                onSort={handleSort}
                            />
                            <th>Aksi</th>
                        </tr>
                    </thead>
                    <tbody>
                    {items.map((item) => (
                        <tr key={item.id}>
                            <td>
                                <img src={item.imageUrl} width="50" alt="Produk"/>
                            </td>
                            <td>{item.name}</td>
                            <td>{formatToIDR(item.price)}</td>
                            <td>{item.description}</td>
                            <td>
                                <button className="btn btn-secondary me-2">Edit</button>
                                <button className="btn">Hapus</button>
                            </td>
                        </tr>
                    ))}
                    </tbody>
                </table>
            </div>

            <Pagination
                currentPage={currentPage}
                totalPages={totalPages}
                onPageChange={handlePageChange}
            />

        </div>
    );
}

export default AdminProductListSection;
