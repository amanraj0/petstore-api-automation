import request,{Test}  from "supertest";
import { HttpMethod, Version, Service } from "@constants/ServiceConstant";



export default class RequestBuilder{

    private agent: ReturnType<typeof request>;
    private requestSpecification: Test; 


    constructor(baseUrl: string){
        this.agent = request(baseUrl);
    }

    setHttpMethodAndEndpoint(method: HttpMethod,version: Version, service: Service, endpoint: string): RequestBuilder {
        const serviceUrl: string = `${version}${service}${endpoint}`;
        this.requestSpecification = this.agent[method](serviceUrl)
        return this;
    }

    addQueryParams(params: Record<string, string>): RequestBuilder {
        this.requestSpecification = this.requestSpecification.query(params);
        return this;
    }

    addPayload(payload: {}): RequestBuilder{
        this.requestSpecification = this.requestSpecification.send(payload);
        return this;
    }

    getInstance(): Test{
        return this.requestSpecification
    }

}