import {AuthServiceClient, IAuthServiceClient} from "../../../pb/auth/auth.client.ts";
import {GrpcWebFetchTransport} from "@protobuf-ts/grpcweb-transport";
import {authInterceptor} from "./auth-interceptor.ts";
import {IProductServiceClient, ProductServiceClient} from "../../../pb/product/product.client.ts";

let webTransport: GrpcWebFetchTransport | null = null;
let authClient: IAuthServiceClient | null = null;
let productClient: IProductServiceClient | null = null;

const getWebTransport = () => {
    if(webTransport === null) {
        webTransport = new GrpcWebFetchTransport({
            baseUrl: "http://localhost:8080/",
            interceptors: [authInterceptor],
        })
    }
    return webTransport;
}

export const getAuthClient = () => {
    if (authClient === null) {
        authClient = new AuthServiceClient(getWebTransport())
    }
    return authClient
}

export const getProductClient = () => {
    if (productClient === null) {
        productClient = new ProductServiceClient(getWebTransport())
    }
    return productClient
}