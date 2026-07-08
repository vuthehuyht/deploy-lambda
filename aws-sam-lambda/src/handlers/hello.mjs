/**
 * A simple example includes a HTTP get method that returns a hello message.
 */
export const helloHandler = async (event) => {
    if (event.httpMethod !== 'GET') {
        throw new Error(`hello only accept GET method, you tried: ${event.httpMethod}`);
    }

    const response = {
        statusCode: 200,
        body: JSON.stringify({ message: 'Go SAM! Your function executed successfully!' })
    };

    return response;
}
