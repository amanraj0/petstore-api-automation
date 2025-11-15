import { Test } from 'supertest';
import { logger } from './Logger';

export async function execute(requestSpecification: Test){

    const reqPayload = Object.freeze({
        httpMethod: requestSpecification.method,
        url: requestSpecification.url,
        header: requestSpecification['header'],
        payload: requestSpecification['_data'],
        queryParams: requestSpecification['_query']
    });
    
    logger.info(`Request: ${JSON.stringify(reqPayload, null, 2)}`);
    const response = await requestSpecification;

    const resPayload = Object.freeze({
        statusCode: response.status,
        headers: response.headers,
        body: response.body
    });

    logger.info(`Response: ${JSON.stringify(resPayload, null, 2)}`);
    return resPayload;
    
}