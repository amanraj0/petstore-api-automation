import UserControllerService  from "@service/UserControllerService";
import { createNewUser } from "@testData/userFactory";
import Assertion from "@helper/Assertion";

let userControllerService: UserControllerService;

before(function () {
    userControllerService = new UserControllerService();
})

describe("@somke Create User API validation", function () {

    it("@smoke Verify that a new user is created successfully", async function () {
        const newUserPayload = createNewUser();
        const response = await userControllerService.createUser(newUserPayload);
        
       Assertion.assertEqual(this,response.statusCode, 200, "Status code on successful user creation should be 200",response);
    })
})