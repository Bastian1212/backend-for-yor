import {sequelize} from '../database/database.js';
import {User} from './user.model.js';
import {Course} from './course.model.js';
import {Instructor} from './instructor.model.js';

export {
  sequelize,
  User,
  Course,
  Instructor
};

