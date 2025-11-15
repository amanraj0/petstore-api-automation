import { BaseUrl } from "@constants/ServiceConstant";
import RequestBuilder from "@helper/RequestBuilder";
import dotenv from "dotenv";

export class PetStoreService {
    private baseUrl: string;
    private env: string;
    protected requestBuilder: RequestBuilder;

    constructor() {
        dotenv.config();
        this.env = process.env.ENV || "dev";

        switch (this.env) {
            case "dev":
                this.baseUrl = BaseUrl.dev;
                break;
            default:
                this.baseUrl = BaseUrl.dev;
        }

        this.requestBuilder = new RequestBuilder(this.baseUrl);
    }
}