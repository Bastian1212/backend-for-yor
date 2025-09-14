export class AnalyzerException extends Error {
    constructor(message, statusCode = 400) {
        super(message);
        this.name = 'AnalyzerException';
        this.statusCode = statusCode;
    }
}