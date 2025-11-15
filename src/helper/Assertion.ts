import { expect } from "chai";
import { logger } from "./Logger";
import addContext from "mochawesome/addContext";



export default class Assertion {

    static assertEqual<T>(
        testContext: Mocha.Context,
        actualValue: T,
        expectedValue: T,
        message?: string,
        response?: any
    ): void {
        const defaultMessage = `Expected "${actualValue}" to equal "${expectedValue}"`;
        const assertionMessage = message || defaultMessage;

        try {
            expect(actualValue).to.equal(expectedValue, assertionMessage);
            logger.info("Assertion Passed!!");

        } catch (error) {
            
            logger.error("Assertion Failed!!");

            this.attachToReport(
                error,
                testContext,
                assertionMessage,
                actualValue,
                expectedValue,
                response
            );

            throw error;
        }
    }


    static attachToReport<T>(
        error: any,
        testContext: Mocha.Context,
        assertionMessage: string,
        actualValue: T,
        expectedValue: T,
        response: any
    ): void {
        const errorDetails = Object.freeze({
            expectedValue,
            actualValue,
            message: assertionMessage,
            error: (error as Error).message,
            stack: (error as Error).stack
        });

        const res = response || undefined;

        addContext(testContext, {
                title: "Assertion Failure",
                value: {
                    ...errorDetails,
                    apiResponse: res
                }
            });

    }

}