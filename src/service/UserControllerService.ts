import { HttpMethod, Service, Version } from "@constants/ServiceConstant";
import { PetStoreService } from "./PetStoreService";
import { UserEndpoint } from "@endpoints/UserEndpoint";
import { execute } from "@helper/HttpClientLogger";

export default class UserControllerService extends PetStoreService{

    public async createUser(payload:{}){
        const requestSpecification = this.requestBuilder
            .setHttpMethodAndEndpoint(HttpMethod.POST,Version.V2,Service.USER,UserEndpoint.CREATE_USER)
            .addPayload(payload)
            .getInstance();

       const response = await execute(requestSpecification);        
       return response;
    }

}