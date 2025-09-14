import {HttpException} from './httpException.js';

class NotFoundException extends HttpException {
  constructor(message) {
    super(404, message);
  }
}

export default NotFoundException;