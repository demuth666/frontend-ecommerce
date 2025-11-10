import {Timestamp} from "../../pb/google/protobuf/timestamp.ts";

export const convertTimeStampToDate = (timestamp: Timestamp | undefined): string => {
    if (!timestamp) {
        return "";
    }
    const date = new Date(Number(timestamp?.seconds) * 1000)
    return date.toLocaleDateString('id-ID', {
        day: 'numeric',
        month: 'long',
        year: 'numeric'
    })
}