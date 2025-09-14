import HttpException from './httpException.js';

export class DailyTipNotFoundException extends HttpException {
  constructor(message = 'Daily tip not found') {
    super(404, message);
    this.name = 'DailyTipNotFoundException';
  }
}

export class DailyTipValidationException extends HttpException {
  constructor(message = 'Invalid daily tip data') {
    super(400, message);
    this.name = 'DailyTipValidationException';
  }
}

export class DailyTipCreationException extends HttpException {
  constructor(message = 'Failed to create daily tip') {
    super(500, message);
    this.name = 'DailyTipCreationException';
  }
}

export class DailyTipUpdateException extends HttpException {
  constructor(message = 'Failed to update daily tip') {
    super(500, message);
    this.name = 'DailyTipUpdateException';
  }
}

export class DailyTipDeletionException extends HttpException {
  constructor(message = 'Failed to delete daily tip') {
    super(500, message);
    this.name = 'DailyTipDeletionException';
  }
}
