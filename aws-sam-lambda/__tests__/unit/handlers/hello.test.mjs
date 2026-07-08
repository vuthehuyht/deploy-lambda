import { helloHandler } from '../../../src/handlers/hello.mjs';

describe('Test helloHandler', () => {
    it('should return a hello message', async () => {
        const event = {
            httpMethod: 'GET'
        };

        const result = await helloHandler(event);

        const expectedResult = {
            statusCode: 200,
            body: JSON.stringify({ message: 'Go SAM! Your function executed successfully!' })
        };

        expect(result).toEqual(expectedResult);
    });
});
